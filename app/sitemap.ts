import { projectsConfig } from "@/config/projects";
import { siteConfig } from "@/config/site";
import { getAllPosts } from "@/lib/writing";
import type { MetadataRoute } from "next";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const baseEntries = siteConfig.meta.sitemap.map((item) => ({
    ...item,
  }));

  const posts = await getAllPosts({ includeDrafts: false });
  const writingEntries: MetadataRoute.Sitemap = [
    {
      url: `${siteConfig.meta.url}/writing`,
      changeFrequency: "weekly",
      priority: 0.8,
    },
    ...posts.map((post) => ({
      url: `${siteConfig.meta.url}/writing/${post.slug}`,
      lastModified: new Date(`${post.date}T00:00:00Z`),
      changeFrequency: "monthly" as const,
      priority: 0.7,
    })),
  ];

  const projectEntries: MetadataRoute.Sitemap = projectsConfig
    .filter((p) => p.enabled !== false)
    .map((p) => ({
      url: `${siteConfig.meta.url}/project/${p.id}`,
      lastModified: new Date(`${p.year}-01-01T00:00:00Z`),
      changeFrequency: "monthly" as const,
      priority: 0.7,
    }));

  return [...baseEntries, ...writingEntries, ...projectEntries];
}
