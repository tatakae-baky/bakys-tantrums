/**
 * Generators for the `llms.txt` index and the `llms-full.txt` single-file dump.
 *
 * Derived from `config/` and `content/writing/`, so content never has to be
 * kept in sync by hand. Everything is server-only.
 */

import { experienceConfig } from "@/config/experience";
import { projectsConfig } from "@/config/projects";
import { skillsConfig, skillsSectionConfig } from "@/config/skills";
import { siteConfig } from "@/config/site";
import { socialsConfig } from "@/config/socials";
import type { Project, WritingPostSummary } from "@/config/types";
import { getAllPosts, getPost } from "@/lib/writing";

const siteUrl = siteConfig.meta.url;

/** House rule: no em dashes anywhere in generated copy. */
function dedash(input: string): string {
  return input.replace(/\u2014/g, "-").replace(/\u2013/g, "-");
}

/** Collapse to a single line for use inside a link list. */
function oneLine(input: string): string {
  return dedash(input).replace(/\s+/g, " ").trim();
}

function projectUrl(project: Project): string {
  return `${siteUrl}/project/${project.id}`;
}

function writingUrl(post: WritingPostSummary): string {
  return `${siteUrl}/writing/${post.slug}`;
}

function enabledProjects(): Project[] {
  return [...projectsConfig]
    .filter((p) => p.enabled !== false)
    .sort((a, b) => a.order - b.order);
}

function stackLines(): string[] {
  return skillsSectionConfig.categories.map((category) => {
    const names = [...skillsConfig]
      .filter((s) => s.enabled !== false && s.category === category.id)
      .sort((a, b) => a.order - b.order)
      .map((s) => s.name);
    return names.length > 0
      ? `- ${category.label}: ${names.join(", ")}`
      : `- ${category.label}: none listed`;
  });
}

function contactLines(): string[] {
  return [...socialsConfig]
    .filter((s) => s.enabled !== false)
    .sort((a, b) => a.order - b.order)
    .map((s) => {
      const target = s.href ?? s.copyValue ?? s.handle;
      return target
        ? `- ${s.platform}: ${s.handle} (${target})`
        : `- ${s.platform}: ${s.handle}`;
    });
}

function projectIndexLines(): string[] {
  return enabledProjects().map(
    (p) => `- [${oneLine(p.title)}](${projectUrl(p)}): ${oneLine(p.description)}`,
  );
}

function writingIndexLines(posts: WritingPostSummary[]): string[] {
  if (posts.length === 0) {
    return ["- No posts published yet."];
  }
  return posts.map(
    (post) =>
      `- [${oneLine(post.title)}](${writingUrl(post)}) (${post.date}): ${oneLine(post.description)}`,
  );
}

/**
 * `llms.txt`: a short, link-dense index. Follows the llmstxt.org shape, an H1,
 * a blockquote summary, then `##` sections of `- [name](url): description`.
 */
export async function buildLlmsTxt(): Promise<string> {
  const { meta, personal, about } = siteConfig;
  const posts = await getAllPosts({ includeDrafts: false });

  const sections: string[] = [
    `# ${personal.fullName}`,
    "",
    `> ${oneLine(meta.description)}`,
    "",
    "## About",
    "",
    oneLine(about.body),
    "",
    "## Projects",
    "",
    ...projectIndexLines(),
    "",
    "## Writing",
    "",
    `- [Writing index](${siteUrl}/writing)`,
    ...writingIndexLines(posts),
    "",
    "## Stack",
    "",
    ...stackLines(),
    "",
    "## Experience",
    "",
    ...experienceConfig
      .filter((e) => e.enabled !== false)
      .sort((a, b) => a.order - b.order)
      .map(
        (e) =>
          `- ${oneLine(e.role)}, ${oneLine(e.company)} (${oneLine(e.period)}): ${oneLine(e.summary)}`,
      ),
    "",
    "## Contact",
    "",
    ...contactLines(),
    "",
    "## Optional",
    "",
    `- [Full plain-text version of this site](${siteUrl}/llms-full.txt): about, every project case study, and every published post in one file`,
    `- [Sitemap](${siteUrl}/sitemap.xml)`,
    `- [Source code](${siteConfig.banner.openSourceUrl}): this site is open source`,
  ];

  return `${sections.join("\n")}\n`;
}

/**
 * `llms-full.txt`: the whole site inlined. No links to follow, no truncation,
 * so a model can answer from this file alone.
 */
export async function buildLlmsFullTxt(): Promise<string> {
  const { meta, personal, about, services, workflow, contact } = siteConfig;
  const posts = await getAllPosts({ includeDrafts: false });

  const sections: string[] = [
    `# ${personal.fullName}`,
    "",
    `> ${oneLine(meta.description)}`,
    "",
    "## About",
    "",
    dedash(about.body),
    "",
    "## Stack",
    "",
    ...stackLines(),
    "",
    "## Experience",
    "",
  ];

  for (const item of experienceConfig
    .filter((e) => e.enabled !== false)
    .sort((a, b) => a.order - b.order)) {
    sections.push(
      `### ${oneLine(item.role)}, ${oneLine(item.company)} (${oneLine(item.period)})`,
      "",
      dedash(item.summary),
      "",
      ...(item.highlights ?? []).map((h) => `- ${dedash(h)}`),
      "",
    );
  }

  sections.push("## Projects", "");

  for (const project of enabledProjects()) {
    const links = [
      project.liveUrl ? `- Live: ${project.liveUrl}` : null,
      project.githubUrl ? `- Source: ${project.githubUrl}` : null,
      `- Case study: ${projectUrl(project)}`,
    ].filter((l): l is string => l !== null);

    sections.push(
      `### ${oneLine(project.title)}`,
      "",
      `${oneLine(project.description)}`,
      "",
      `Year: ${project.year} | Status: ${project.status} | Category: ${project.category} | Tags: ${project.tags.join(", ")}`,
      "",
      ...links,
      "",
      dedash(project.content ?? ""),
      "",
    );
  }

  sections.push("## Writing", "");

  if (posts.length === 0) {
    sections.push("_No posts published yet._", "");
  } else {
    for (const summary of posts) {
      const full = await getPost(summary.slug, { includeDrafts: false });
      if (!full) continue;

      sections.push(
        `### ${oneLine(full.title)}`,
        "",
        `URL: ${writingUrl(full)} | Date: ${full.date} | Reading time: ${full.readingTimeMinutes} min read${full.tags.length > 0 ? ` | Tags: ${full.tags.join(", ")}` : ""}`,
        "",
        dedash(full.description),
        "",
        dedash(full.content),
        "",
      );
    }
  }

  sections.push("## Services", "");
  for (const item of services.items) {
    sections.push(`- ${dedash(item)}`);
  }

  sections.push("", "## How a project runs", "");
  for (const item of workflow.items) {
    sections.push(`- ${oneLine(item.label)}: ${dedash(item.description)}`);
  }

  sections.push("", "## Engagement", "");
  for (const tier of contact.pricing) {
    sections.push(`- ${oneLine(tier.label)}: ${oneLine(tier.value)}. ${dedash(tier.note)}`);
  }

  sections.push("", "## Contact", "", ...contactLines(), "");

  return `${sections.join("\n").replace(/\n{3,}/g, "\n\n").trimEnd()}\n`;
}

export const llmsRoutes = {
  index: `${siteUrl}/llms.txt`,
  full: `${siteUrl}/llms-full.txt`,
} as const;
