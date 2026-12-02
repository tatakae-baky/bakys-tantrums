import { ImageResponse } from "next/og";

import { openGraphConfig } from "@/config/opengraph";
import { getOgFonts, OG_CONTENT_TYPE, OG_SIZE, OgCard } from "@/lib/og/card";
import { getAllPosts } from "@/lib/writing";

export const runtime = "nodejs";
export const alt = openGraphConfig.routes.writing.description;
export const size = OG_SIZE;
export const contentType = OG_CONTENT_TYPE;

export default async function Image() {
  const posts = await getAllPosts({ includeDrafts: false });
  const label = posts.length === 1 ? "post" : "posts";

  return new ImageResponse(
    (
      <OgCard
        {...openGraphConfig.routes.writing}
        counter={`${posts.length} ${label}`}
      />
    ),
    { ...OG_SIZE, fonts: getOgFonts() },
  );
}
