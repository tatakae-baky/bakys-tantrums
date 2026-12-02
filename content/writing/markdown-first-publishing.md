---
title: "Markdown-first publishing in Next.js"
description: "How local Markdown files, gray-matter, and server-rendered syntax highlighting power this writing archive."
date: "2026-11-26"
tags: ["Architecture", "Next.js", "Markdown"]
sticker: "spiral-notebook"
draft: false
---

Every post in this archive lives as a plain Markdown file under `content/writing/`. No external CMS, no database round trips, and no build-time sync scripts.

## Why local Markdown

Keeping essays beside the application code makes writing fit the same workflow as shipping features:

1. Create a `.md` file in `content/writing/` with frontmatter metadata.
2. Preview drafts locally while `draft: true` keeps them out of production builds.
3. Commit and push to deploy.

## Code highlighting

Fenced code blocks are rendered on the server with Shiki and `rehype-pretty-code`, using theme-aware tokens so light and dark mode stay crisp without shipping extra client JavaScript.

```ts
export interface WritingFrontmatter {
  title: string;
  description: string;
  date: string;
  tags: string[];
  sticker?: "prompt" | "sparkles" | "models" | "terminal" | "stack" | "globe" | "folder";
  draft?: boolean;
}
```

## Tables and metadata

| Field | Required | Purpose |
| --- | --- | --- |
| `title` | Yes | Headline rendered in cards, post headers, and OG cards |
| `description` | Yes | Summary shown in previews, meta tags, and `llms.txt` |
| `date` | Yes | ISO date (`YYYY-MM-DD`) used for reverse-chronological sorting |
| `tags` | No | Topic labels used for filtering and post metadata |
| `sticker` | No | Any sticker id or name from `trazo.akoder.xyz/library` (auto-selected when omitted) |
| `new` | No | Optional boolean override for the `New` badge (auto-enabled for 14 days after `date`) |
| `draft` | No | Set `true` to hide the post in production |
