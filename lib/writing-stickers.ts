import "server-only";

import {
  findSticker,
  spiralNotebookDef,
  trazoCatalog,
  type StickerDef,
} from "trazo-stickers/svg";

/** Pool excludes licensed franchise characters so blog artwork stays original. */
const WRITING_STICKER_POOL: readonly StickerDef[] = trazoCatalog.filter(
  (sticker) => sticker.category !== "characters",
);

/** Maps legacy portfolio-sticker keys onto matching Trazo library stickers. */
const LEGACY_STICKER_ALIASES: Record<string, string> = {
  prompt: "spiral-notebook",
  sparkles: "sparkle-four",
  models: "six-star",
  terminal: "lightning-bolt",
  stack: "book-stack",
  globe: "earth",
  folder: "open-book",
};

function toKebabCase(value: string): string {
  return value
    .replace(/([a-z0-9])([A-Z])/g, "$1-$2")
    .replace(/[\s_]+/g, "-")
    .toLowerCase();
}

function hashSlug(slug: string): number {
  let hash = 2166136261;
  for (let i = 0; i < slug.length; i++) {
    hash ^= slug.charCodeAt(i);
    hash = Math.imul(hash, 16777619);
  }
  return hash >>> 0;
}

function pickStickerFromPool(
  slug: string,
  tags: readonly string[],
): StickerDef {
  const normalizedTags = tags
    .map((tag) => tag.trim().toLowerCase())
    .filter(Boolean);

  if (normalizedTags.length > 0) {
    const tagMatches = WRITING_STICKER_POOL.filter((sticker) =>
      sticker.tags.some((stickerTag) =>
        normalizedTags.some(
          (tag) => stickerTag.includes(tag) || tag.includes(stickerTag),
        ),
      ),
    );
    if (tagMatches.length > 0) {
      return tagMatches[hashSlug(slug) % tagMatches.length]!;
    }
  }

  return (
    WRITING_STICKER_POOL[hashSlug(slug) % WRITING_STICKER_POOL.length] ??
    spiralNotebookDef
  );
}

/**
 * Resolves a post's frontmatter `sticker` against the full Trazo library
 * (`trazo-stickers`). Accepts any sticker id (`"spiral-notebook"`), PascalCase
 * component name (`"SpiralNotebook"`), display name, or legacy alias. When
 * omitted or `"auto"`, picks a deterministic Trazo sticker from the post's tags
 * and slug.
 */
export function resolveWritingSticker(
  requested: unknown,
  slug: string,
  tags: readonly string[] = [],
): StickerDef {
  if (typeof requested === "string") {
    const trimmed = requested.trim();
    if (trimmed && trimmed.toLowerCase() !== "auto") {
      const normalized = toKebabCase(trimmed);
      const aliasTarget = LEGACY_STICKER_ALIASES[normalized] ?? normalized;

      const byId = findSticker(aliasTarget) ?? findSticker(trimmed);
      if (byId) return byId;

      const lower = trimmed.toLowerCase();
      const byName = trazoCatalog.find(
        (sticker) =>
          sticker.componentName.toLowerCase() === lower ||
          sticker.name.toLowerCase() === lower,
      );
      if (byName) return byName;
    }
  }

  return pickStickerFromPool(slug, tags);
}
