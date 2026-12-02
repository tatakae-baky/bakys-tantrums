import Link from "next/link";

import { WritingSticker } from "@/components/writing/writing-sticker";
import { writingPageConfig } from "@/config/writing";
import type { WritingPostSummary } from "@/config/types";
import { cn } from "@/lib/utils";

export type WritingCatalogItem = WritingPostSummary & {
  formattedDate: string;
};

export function WritingPostCard({
  post,
  className,
}: {
  post: WritingCatalogItem;
  className?: string;
}) {
  return (
    <Link
      href={`/writing/${post.slug}`}
      className={cn(
        "group group/writing-card relative flex items-stretch",
        className,
      )}
    >
      <div className="relative z-10 flex h-full w-full items-start gap-4 px-4 py-5 transition-colors hover:bg-muted/10">
        <WritingSticker
          sticker={post.stickerDef}
          size={36}
          className="micro-transition mt-0.5 size-9 shrink-0 motion-safe:pointer-fine:group-hover/writing-card:[transform:translateY(-2px)_rotate(6deg)]"
        />
        <div className="flex min-w-0 grow flex-col">
          <div className="flex items-center gap-1.5">
            <h3 className="truncate text-sm font-medium tracking-tight text-foreground">
              {post.title}
            </h3>
            {post.isNew && (
              <span className="shrink-0 rounded-full bg-primary px-1.5 py-0.5 font-mono text-[9px] leading-3 font-medium text-primary-foreground">
                {writingPageConfig.newBadgeLabel}
              </span>
            )}
            {post.draft && (
              <span className="shrink-0 rounded-full bg-muted px-1.5 py-0.5 font-mono text-[9px] leading-3 font-medium text-muted-foreground">
                {writingPageConfig.draftBadgeLabel}
              </span>
            )}
          </div>
          {post.description && (
            <p className="mt-1 line-clamp-2 text-xs leading-relaxed text-muted-foreground">
              {post.description}
            </p>
          )}
          <div className="mt-2 flex flex-wrap items-center gap-x-2 gap-y-1 font-mono text-[11px] text-muted-foreground">
            <time dateTime={post.date}>{post.formattedDate}</time>
            <span aria-hidden="true">·</span>
            <span>
              {post.readingTimeMinutes} {writingPageConfig.readingTimeSuffix}
            </span>
            {post.tags.length > 0 && (
              <>
                <span aria-hidden="true">·</span>
                <span className="truncate">{post.tags.slice(0, 3).join(", ")}</span>
              </>
            )}
          </div>
        </div>
      </div>
      <div className="pointer-events-none absolute inset-0 ring-1 ring-inset ring-muted-foreground/5" />
      <div className="blueprint-bg pointer-events-none absolute inset-0 opacity-50 transition-opacity group-hover:opacity-100" />
    </Link>
  );
}

export function WritingCatalog({
  posts,
  emptyTitle = writingPageConfig.emptyTitle,
  emptyDescription = writingPageConfig.emptyDescription,
}: {
  posts: WritingCatalogItem[];
  emptyTitle?: string;
  emptyDescription?: string;
}) {
  if (posts.length === 0) {
    return (
      <div className="border-b px-6 py-12 text-center">
        <p className="text-sm font-medium text-foreground">{emptyTitle}</p>
        <p className="mt-1 text-xs leading-relaxed text-muted-foreground">
          {emptyDescription}
        </p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2">
      {posts.map((post) => (
        <WritingPostCard
          key={post.slug}
          post={post}
          className="border-b sm:border-b-0"
        />
      ))}
    </div>
  );
}
