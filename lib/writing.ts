import "server-only";

import { NEW_POST_WINDOW_DAYS } from "@/config/writing";
import type { WritingPost, WritingPostSummary } from "@/config/types";
import { resolveWritingSticker } from "@/lib/writing-stickers";
import { differenceInCalendarDays, format, isValid, parseISO } from "date-fns";
import matter from "gray-matter";
import { readdir, readFile } from "node:fs/promises";
import path from "node:path";

const WRITING_DIR = path.join(/*turbopackIgnore: true*/ process.cwd(), "content", "writing");
const SLUG_PATTERN = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;
const WORDS_PER_MINUTE = 200;

interface ReadPostsOptions {
  includeDrafts?: boolean;
}

function shouldIncludeDrafts(options?: ReadPostsOptions): boolean {
  if (typeof options?.includeDrafts === "boolean") {
    return options.includeDrafts;
  }
  return process.env.NODE_ENV !== "production";
}

function normalizeDate(value: unknown): string {
  if (value instanceof Date && isValid(value)) {
    return value.toISOString().slice(0, 10);
  }
  if (typeof value === "string") {
    const trimmed = value.trim();
    const parsed = parseISO(trimmed);
    if (isValid(parsed)) {
      return trimmed;
    }
  }
  return "1970-01-01";
}

function normalizeTags(value: unknown): string[] {
  if (!Array.isArray(value)) return [];
  return value
    .filter((item): item is string => typeof item === "string")
    .map((item) => item.trim())
    .filter(Boolean);
}

function resolveIsNew(explicit: unknown, isoDate: string): boolean {
  if (typeof explicit === "boolean") {
    return explicit;
  }
  const parsed = parseISO(isoDate);
  if (!isValid(parsed)) {
    return false;
  }
  const ageDays = differenceInCalendarDays(new Date(), parsed);
  return ageDays >= 0 && ageDays <= NEW_POST_WINDOW_DAYS;
}

function estimateReadingTimeMinutes(markdown: string): number {
  const plain = markdown
    .replace(/```[\s\S]*?```/g, " ")
    .replace(/`[^`]*`/g, " ")
    .replace(/!\[[^\]]*\]\([^)]*\)/g, " ")
    .replace(/\[([^\]]*)\]\([^)]*\)/g, "$1")
    .replace(/[#>*_~\-|]/g, " ")
    .trim();
  const words = plain ? plain.split(/\s+/).length : 0;
  return Math.max(1, Math.ceil(words / WORDS_PER_MINUTE));
}

function parsePostFile(slug: string, raw: string): WritingPost {
  const { data, content } = matter(raw.replace(/^\uFEFF/, ""));
  const title =
    typeof data.title === "string" && data.title.trim()
      ? data.title.trim()
      : slug;
  const description =
    typeof data.description === "string" ? data.description.trim() : "";
  const date = normalizeDate(data.date);
  const tags = normalizeTags(data.tags);
  const stickerDef = resolveWritingSticker(data.sticker, slug, tags);
  const isNew = resolveIsNew(data.new, date);
  const draft = data.draft === true;
  const cover =
    typeof data.cover === "string" && data.cover.trim().startsWith("/")
      ? data.cover.trim()
      : undefined;
  const coverAlt =
    typeof data.coverAlt === "string" && data.coverAlt.trim()
      ? data.coverAlt.trim()
      : undefined;
  const trimmedBody = content.trim();

  return {
    slug,
    title,
    description,
    date,
    tags,
    sticker: stickerDef.id,
    stickerDef,
    isNew,
    draft,
    readingTimeMinutes: estimateReadingTimeMinutes(trimmedBody),
    cover,
    coverAlt,
    content: trimmedBody,
  };
}

function toSummary(post: WritingPost): WritingPostSummary {
  const { content: _content, ...summary } = post;
  void _content;
  return summary;
}

function comparePostsDesc(a: WritingPostSummary, b: WritingPostSummary): number {
  const timeA = Date.parse(a.date);
  const timeB = Date.parse(b.date);
  if (Number.isFinite(timeA) && Number.isFinite(timeB) && timeA !== timeB) {
    return timeB - timeA;
  }
  const dateCmp = b.date.localeCompare(a.date);
  if (dateCmp !== 0) return dateCmp;
  return a.slug.localeCompare(b.slug);
}

async function readAllRawPosts(options?: ReadPostsOptions): Promise<WritingPost[]> {
  let entries: string[];
  try {
    entries = await readdir(WRITING_DIR);
  } catch {
    return [];
  }

  const allowDrafts = shouldIncludeDrafts(options);
  const slugs = entries
    .filter((name) => name.endsWith(".md"))
    .map((name) => name.slice(0, -3))
    .filter((slug) => SLUG_PATTERN.test(slug));

  const posts = await Promise.all(
    slugs.map(async (slug) => {
      const filePath = path.join(/*turbopackIgnore: true*/ WRITING_DIR, `${slug}.md`);
      const raw = await readFile(filePath, "utf8");
      return parsePostFile(slug, raw);
    }),
  );

  return posts
    .filter((post) => allowDrafts || !post.draft)
    .sort(comparePostsDesc);
}

/** Return metadata summaries for all visible posts sorted newest first. */
export async function getAllPosts(
  options?: ReadPostsOptions,
): Promise<WritingPostSummary[]> {
  const posts = await readAllRawPosts(options);
  return posts.map(toSummary);
}

/** Return a single post by slug, or null if missing or hidden by draft status. */
export async function getPost(
  slug: string,
  options?: ReadPostsOptions,
): Promise<WritingPost | null> {
  if (!SLUG_PATTERN.test(slug)) {
    return null;
  }

  const filePath = path.join(/*turbopackIgnore: true*/ WRITING_DIR, `${slug}.md`);
  try {
    const raw = await readFile(filePath, "utf8");
    const post = parsePostFile(slug, raw);
    if (!shouldIncludeDrafts(options) && post.draft) {
      return null;
    }
    return post;
  } catch {
    return null;
  }
}

/** Return the newest `count` visible posts. */
export async function getLatestPosts(
  count: number,
  options?: ReadPostsOptions,
): Promise<WritingPostSummary[]> {
  const posts = await getAllPosts(options);
  return posts.slice(0, Math.max(0, count));
}

/** Return slugs for static route generation. */
export async function getPostSlugs(
  options?: ReadPostsOptions,
): Promise<string[]> {
  const posts = await getAllPosts(options);
  return posts.map((post) => post.slug);
}

/** Aggregate topic counts across posts sorted by frequency then label. */
export function getAllTopics(
  posts: readonly WritingPostSummary[],
): Array<{ tag: string; count: number }> {
  const counts = new Map<string, number>();
  for (const post of posts) {
    for (const tag of post.tags) {
      counts.set(tag, (counts.get(tag) ?? 0) + 1);
    }
  }
  return Array.from(counts.entries())
    .map(([tag, count]) => ({ tag, count }))
    .sort((a, b) => b.count - a.count || a.tag.localeCompare(b.tag));
}

/** Format an ISO `YYYY-MM-DD` post date for UI display. */
export function formatPostDate(date: string): string {
  const parsed = parseISO(date);
  if (!isValid(parsed)) return date;
  return format(parsed, "MMM d, yyyy");
}
