"use client";

import { useMemo, useState, type ReactNode } from "react";

import {
  WritingCatalog,
  type WritingCatalogItem,
} from "@/components/writing/writing-catalog";
import { writingPageConfig } from "@/config/writing";
import { cn } from "@/lib/utils";

interface TopicCount {
  tag: string;
  count: number;
}

export function WritingBrowser({
  posts,
  topics,
  sideNote,
}: {
  posts: WritingCatalogItem[];
  topics: TopicCount[];
  sideNote?: ReactNode;
}) {
  const [selectedTopic, setSelectedTopic] = useState<string | null>(null);

  const visiblePosts = useMemo(() => {
    if (!selectedTopic) return posts;
    return posts.filter((post) => post.tags.includes(selectedTopic));
  }, [posts, selectedTopic]);

  return (
    <>
      <div className="grid gap-6 border-b px-6 py-5">
        <p className="max-w-xl text-sm leading-relaxed text-muted-foreground">
          {writingPageConfig.intro}
        </p>
        <div className="flex flex-col gap-2">
          <span className="font-mono text-[11px] text-muted-foreground">
            {writingPageConfig.topicsHeading}
          </span>
          {topics.length > 0 ? (
            <div
              role="group"
              aria-label={writingPageConfig.topicsHeading}
              className="flex flex-wrap gap-1.5"
            >
              <button
                type="button"
                aria-pressed={selectedTopic === null}
                onClick={() => setSelectedTopic(null)}
                className={cn(
                  "rounded-sm px-2 py-1 font-mono text-[11px] transition-colors ring-1 ring-inset",
                  selectedTopic === null
                    ? "bg-foreground text-background ring-foreground"
                    : "bg-muted/40 text-muted-foreground ring-border hover:text-foreground",
                )}
              >
                {writingPageConfig.allTopicsLabel} ({posts.length})
              </button>
              {topics.map(({ tag, count }) => {
                const active = selectedTopic === tag;
                return (
                  <button
                    key={tag}
                    type="button"
                    aria-pressed={active}
                    onClick={() => setSelectedTopic(active ? null : tag)}
                    className={cn(
                      "rounded-sm px-2 py-1 font-mono text-[11px] transition-colors ring-1 ring-inset",
                      active
                        ? "bg-foreground text-background ring-foreground"
                        : "bg-muted/40 text-muted-foreground ring-border hover:text-foreground",
                    )}
                  >
                    {tag} ({count})
                  </button>
                );
              })}
            </div>
          ) : (
            <p className="text-xs text-muted-foreground">
              {writingPageConfig.noTopicsLabel}
            </p>
          )}
        </div>
      </div>

      <div aria-hidden="true" className="blueprint-bg h-5" />

      <section className="relative border-t">
        {sideNote}
        <h2 className="sr-only">Published posts</h2>
        <WritingCatalog posts={visiblePosts} />
      </section>
    </>
  );
}
