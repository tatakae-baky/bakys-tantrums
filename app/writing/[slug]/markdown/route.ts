import { formatWritingPageMarkdown } from "@/lib/markdown/writing-page-markdown";
import { getPost } from "@/lib/writing";

export async function GET(
  _request: Request,
  { params }: { params: Promise<{ slug: string }> },
) {
  const { slug } = await params;
  const post = await getPost(slug);

  if (!post) {
    return new Response("Post not found.", { status: 404 });
  }

  return new Response(formatWritingPageMarkdown(post), {
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
      "Content-Disposition": `inline; filename="${post.slug}.md"`,
    },
  });
}
