import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { MarkdownAsync } from "react-markdown";
import rehypePrettyCode from "rehype-pretty-code";
import remarkGfm from "remark-gfm";

import { HomeSectionRail } from "@/components/landing/home-section-rail";
import type { RailItem } from "@/components/section-rail";
import { PaperFrame } from "@/components/shared/paper-frame";
import { ArrowUpRightCircle } from "@/components/shared/site-icons";
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@/components/ui/breadcrumb";
import { CopyPostMenu } from "@/components/writing/copy-post-menu";
import { WritingCatalog } from "@/components/writing/writing-catalog";
import { WritingSticker } from "@/components/writing/writing-sticker";
import { siteConfig } from "@/config/site";
import { writingPageConfig } from "@/config/writing";
import { markdownComponents } from "@/lib/markdown/markdown-components";
import { formatWritingPageMarkdown } from "@/lib/markdown/writing-page-markdown";
import { formatPostDate, getAllPosts, getPost, getPostSlugs } from "@/lib/writing";

export async function generateStaticParams() {
  const slugs = await getPostSlugs();
  return slugs.map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const post = await getPost(slug);

  if (!post) {
    return { title: "Post not found" };
  }

  const url = `${siteConfig.meta.url}/writing/${post.slug}`;
  return {
    title: post.title,
    description: post.description,
    keywords: [...siteConfig.meta.keywords, ...post.tags],
    alternates: { canonical: url },
    openGraph: {
      type: "article",
      url,
      title: `${post.title} | ${siteConfig.meta.shortTitle}`,
      description: post.description,
      publishedTime: post.date,
      tags: post.tags,
      siteName: siteConfig.meta.shortTitle,
    },
    twitter: {
      card: "summary_large_image",
      title: post.title,
      description: post.description,
    },
  };
}

export default async function WritingPostPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const [post, allPosts] = await Promise.all([getPost(slug), getAllPosts()]);

  if (!post) {
    notFound();
  }

  const renderedBody = await MarkdownAsync({
    remarkPlugins: [remarkGfm],
    components: markdownComponents,
    rehypePlugins: [
      [
        rehypePrettyCode,
        {
          theme: {
            light: "github-light",
            dark: "github-dark-dimmed",
          },
          keepBackground: false,
          defaultLang: { block: "tsx" },
        },
      ],
    ],
    children: post.content,
  });

  const railItems: RailItem[] = allPosts.map((item) => ({
    id: item.slug,
    label: item.title,
    href: `/writing/${item.slug}`,
    card: {
      title: item.title,
      description: item.description,
      icon: (
        <span className="relative inline-flex">
          <WritingSticker sticker={item.stickerDef} size={16} className="size-4" />
          {item.isNew && (
            <span
              className="absolute -top-1.5 -right-1.5 size-2 rounded-full bg-sky-500 ring-2 ring-background"
              aria-label="New post"
            />
          )}
        </span>
      ),
    },
  }));

  const otherPosts = allPosts
    .filter((item) => item.slug !== post.slug)
    .slice(0, 4)
    .map((item) => ({
      ...item,
      formattedDate: formatPostDate(item.date),
    }));

  const formattedDate = formatPostDate(post.date);
  const markdown = formatWritingPageMarkdown(post);
  const markdownUrl = `${siteConfig.meta.url}/writing/${post.slug}/markdown`;

  return (
    <>
      {railItems.length > 1 && (
        <HomeSectionRail items={railItems} activeId={post.slug} />
      )}
      <main
        id={`writing-${post.slug}`}
        className="relative flex min-h-dvh flex-col gap-y-4 overflow-x-clip border-x border-b-2 bg-background pt-14 pb-12"
      >
        <div className="px-6 pt-4">
          <Breadcrumb>
            <BreadcrumbList className="text-xs">
              <BreadcrumbItem>
                <BreadcrumbLink asChild>
                  <Link href="/writing">{writingPageConfig.backLabel}</Link>
                </BreadcrumbLink>
              </BreadcrumbItem>
              <BreadcrumbSeparator />
              <BreadcrumbItem>
                <BreadcrumbPage className="inline-flex items-center gap-1.5">
                  <WritingSticker
                    sticker={post.stickerDef}
                    size={16}
                    className="size-4 shrink-0"
                  />
                  {post.title}
                </BreadcrumbPage>
              </BreadcrumbItem>
            </BreadcrumbList>
          </Breadcrumb>
        </div>

        <div className="section-heading border-t-0 flex flex-wrap items-center justify-between gap-2">
          <h1>{post.title}</h1>
          <CopyPostMenu
            slug={post.slug}
            title={post.title}
            markdownUrl={markdownUrl}
            markdown={markdown}
          />
        </div>

        <div className="flex flex-col gap-3 px-6 pt-2">
          <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1.5 font-mono text-xs text-muted-foreground">
            <time dateTime={post.date}>{formattedDate}</time>
            <span aria-hidden="true">·</span>
            <span>
              {post.readingTimeMinutes} {writingPageConfig.readingTimeSuffix}
            </span>
            {post.isNew && (
              <>
                <span aria-hidden="true">·</span>
                <span className="rounded-full bg-primary px-1.5 py-0.5 text-[10px] leading-3 font-medium text-primary-foreground">
                  {writingPageConfig.newBadgeLabel}
                </span>
              </>
            )}
            {post.draft && (
              <>
                <span aria-hidden="true">·</span>
                <span className="rounded-full bg-muted px-2 py-0.5 text-[10px] font-medium text-foreground">
                  {writingPageConfig.draftBadgeLabel}
                </span>
              </>
            )}
            {post.tags.length > 0 && (
              <>
                <span aria-hidden="true">·</span>
                <ul className="flex flex-wrap items-center gap-1.5" aria-label="Topics">
                  {post.tags.map((tag) => (
                    <li
                      key={tag}
                      className="rounded-sm bg-muted/60 px-1.5 py-0.5 text-[11px] text-foreground"
                    >
                      {tag}
                    </li>
                  ))}
                </ul>
              </>
            )}
          </div>

          {post.description && (
            <p className="text-base leading-relaxed text-muted-foreground">
              {post.description}
            </p>
          )}
        </div>

        {post.cover && (
          <div className="px-6 pt-2">
            <PaperFrame className="aspect-video w-full">
              <Image
                src={post.cover}
                alt={post.coverAlt ?? post.title}
                fill
                sizes="(min-width: 768px) 720px, 100vw"
                className="object-cover"
                priority
              />
            </PaperFrame>
          </div>
        )}

        <article className="prose max-w-none px-6 py-6 [&_a]:text-primary [&_code]:text-foreground [&_table]:w-full">
          {renderedBody}
        </article>

        {otherPosts.length > 0 && (
          <section className="border-t border-dashed pt-4">
            <div className="flex items-center justify-between px-6 pb-3">
              <h2 className="text-sm font-medium tracking-tight text-foreground">
                {writingPageConfig.moreHeading}
              </h2>
              <Link
                href="/writing"
                className="inline-flex items-center gap-1.5 text-xs text-muted-foreground transition-colors hover:text-foreground"
              >
                {writingPageConfig.allWritingLabel}
                <ArrowUpRightCircle className="size-3.5" />
              </Link>
            </div>
            <WritingCatalog posts={otherPosts} />
          </section>
        )}
      </main>
    </>
  );
}
