import Link from "next/link";

import { ArrowUpRightCircle } from "@/components/shared/site-icons";
import { WritingPostCard } from "@/components/writing/writing-catalog";
import { writingSectionConfig } from "@/config/writing";
import { formatPostDate, getAllPosts } from "@/lib/writing";

export async function WritingHighlights() {
  const posts = await getAllPosts();
  const preview = posts.slice(0, writingSectionConfig.previewCount);

  if (preview.length === 0) return null;

  const countLabel =
    posts.length === 1
      ? writingSectionConfig.postSingular
      : writingSectionConfig.postPlural;

  return (
    <section className="border-t border-dashed">
      <h2 className="section-heading">{writingSectionConfig.title}</h2>

      <div className="grid grid-cols-1 sm:grid-cols-2">
        {preview.map((post) => (
          <WritingPostCard
            key={post.slug}
            post={{ ...post, formattedDate: formatPostDate(post.date) }}
          />
        ))}
      </div>

      <div className="flex items-center justify-center border-y py-4">
        <Link
          href="/writing"
          className="flex items-center gap-2 font-sans text-xs text-muted-foreground transition-colors hover:text-foreground"
        >
          {`${writingSectionConfig.seeMoreLabel} ${posts.length} ${countLabel}`}
          <ArrowUpRightCircle className="size-3.5" />
        </Link>
      </div>
    </section>
  );
}
