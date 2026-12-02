import { ImageResponse } from "next/og";

import { siteConfig } from "@/config/site";
import { getOgFonts, OG_CONTENT_TYPE, OG_SIZE, OgCard } from "@/lib/og/card";
import { formatPostDate, getPost, getPostSlugs } from "@/lib/writing";

export const runtime = "nodejs";
export const alt = "An article from the writing archive";
export const size = OG_SIZE;
export const contentType = OG_CONTENT_TYPE;

export async function generateStaticParams() {
  const slugs = await getPostSlugs({ includeDrafts: false });
  return slugs.map((slug) => ({ slug }));
}

export default async function Image({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = await getPost(slug, { includeDrafts: false });
  const domain = new URL(siteConfig.meta.url).host;

  const title = post?.title ?? "Post not found";
  const description =
    post?.description ??
    `Read published notes and essays at ${domain}/writing.`;
  const counter = post
    ? `${formatPostDate(post.date)} · ${post.readingTimeMinutes} min read`
    : undefined;

  return new ImageResponse(
    (
      <OgCard
        eyebrow="Writing"
        title={title}
        description={description}
        footer={`${domain}/writing/${slug}`}
        counter={counter}
      />
    ),
    { ...OG_SIZE, fonts: getOgFonts() },
  );
}
