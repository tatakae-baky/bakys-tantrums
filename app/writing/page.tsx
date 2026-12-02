import type { Metadata } from "next";

import { Footer } from "@/components/landing/footer";
import { SideNote } from "@/components/shared/side-note";
import { WritingBrowser } from "@/components/writing/writing-browser";
import { WritingShell } from "@/components/writing/writing-shell";
import { openGraphConfig } from "@/config/opengraph";
import { sectionNotes } from "@/config/section-notes";
import { siteConfig } from "@/config/site";
import { writingPageConfig } from "@/config/writing";
import { formatPostDate, getAllPosts, getAllTopics } from "@/lib/writing";

export const metadata: Metadata = {
  title: openGraphConfig.routes.writing.title,
  description: openGraphConfig.routes.writing.description,
  alternates: {
    canonical: "/writing",
  },
  openGraph: {
    title: `${openGraphConfig.routes.writing.title} | ${siteConfig.meta.shortTitle}`,
    description: openGraphConfig.routes.writing.description,
    url: "/writing",
  },
  twitter: {
    card: "summary_large_image",
    title: `${openGraphConfig.routes.writing.title} | ${siteConfig.meta.shortTitle}`,
    description: openGraphConfig.routes.writing.description,
  },
};

export default async function WritingPage() {
  const posts = await getAllPosts();
  const topics = getAllTopics(posts);
  const note = sectionNotes.writing;
  const catalogPosts = posts.map((post) => ({
    ...post,
    formattedDate: formatPostDate(post.date),
  }));

  return (
    <>
      <WritingShell>
        <section className="border-t border-dashed pt-14">
          <div>
            <p className="px-6 py-2 text-xs">{writingPageConfig.eyebrow}</p>
          </div>
          <h1 className="section-heading">{writingPageConfig.headline}</h1>

          <WritingBrowser
            posts={catalogPosts}
            topics={topics}
            sideNote={
              note ? <SideNote side={note.side}>{note.text}</SideNote> : undefined
            }
          />
        </section>
      </WritingShell>
      <Footer />
    </>
  );
}
