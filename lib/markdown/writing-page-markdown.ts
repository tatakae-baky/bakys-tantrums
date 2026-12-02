import type { WritingPost } from "@/config/types";

export function formatWritingPageMarkdown(post: WritingPost): string {
  const metaParts = [
    post.date,
    `${post.readingTimeMinutes} min read`,
    post.tags.length > 0 ? post.tags.join(", ") : null,
  ].filter(Boolean);

  const lines = [
    `# ${post.title}`,
    "",
    post.description ? `${post.description}` : null,
    metaParts.length > 0 ? `*${metaParts.join(" · ")}*` : null,
    "",
    post.content.trim(),
  ].filter((line): line is string => line !== null);

  return `${lines.join("\n").replace(/\n{3,}/g, "\n\n").trim()}\n`;
}
