"use client";

import {
  Contrast,
  BookmarkCheckIcon,
  FolderOpen,
  // HeartHandshake,
  Home,
  Link,
  // MessageSquareQuote,
  Monitor,
  Moon,
  Sun,
  SwatchBook,
} from "@/components/shared/site-icons";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { useTheme } from "next-themes";
import { useMemo, useState } from "react";

import { WritingSticker } from "@/components/writing/writing-sticker";
import {
  CommandPalette,
  type CommandPaletteGroup,
  type CommandPaletteItem,
  type CommandPalettePage,
} from "@/components/ui/command-palette";
import { bookshelfConfig } from "@/config/books";
import projectFavicons from "@/config/project-favicons.generated.json";
import { projectsConfig } from "@/config/projects";
import { siteConfig } from "@/config/site";
import type { Project, WritingPostSummary } from "@/config/types";
import { playCopySound } from "@/lib/copy-sound";
import { cn } from "@/lib/utils";

const faviconByProject = new Map(Object.entries(projectFavicons));

function ProjectIcon({
  src,
  tone,
}: {
  src?: string;
  tone?: Project["faviconTone"];
}) {
  const [failed, setFailed] = useState(false);

  if (!src || failed) {
    return <FolderOpen aria-hidden className="size-4" />;
  }

  return (
    <Image
      src={src}
      alt=""
      width={16}
      height={16}
      className={cn(
        "size-4 rounded-sm object-contain",
        tone === "dark" && "dark:invert",
        tone === "light" && "invert dark:invert-0",
      )}
      unoptimized
      onError={() => setFailed(true)}
    />
  );
}

/**
 * The site-wide command palette, mounted once in the header. Every route is a
 * couple of keystrokes away — top-level pages, each showcase component, each
 * case study — plus theme controls and quick actions.
 */
export function SiteCommandPalette({
  open,
  onOpenChange,
  writingPosts = [],
}: {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  writingPosts?: WritingPostSummary[];
}) {
  const router = useRouter();
  const { setTheme } = useTheme();

  const groups = useMemo<CommandPaletteGroup[]>(() => {
    const go = (href: string) => () => router.push(href);

    const writingItems: CommandPaletteItem[] = writingPosts.map((post) => ({
      id: `writing-${post.slug}`,
      label: post.title,
      icon: <WritingSticker sticker={post.stickerDef} size={16} className="size-4" />,
      badge: post.isNew ? "New" : undefined,
      keywords: ["writing", "blog", "post", post.slug, ...post.tags],
      onSelect: go(`/writing/${post.slug}`),
    }));

    const projectItems: CommandPaletteItem[] = projectsConfig.map((project) => ({
      id: `project-${project.id}`,
      label: project.title,
      icon: (
        <ProjectIcon
          src={faviconByProject.get(project.id)}
          tone={project.faviconTone}
        />
      ),
      keywords: ["project", "case study", project.category, project.id],
      onSelect: go(`/project/${project.id}`),
    }));

    return [
      {
        label: "Navigate",
        items: [
          {
            id: "go-home",
            label: "Home",
            icon: <Home className="size-4" />,
            keywords: ["landing", "start", "top"],
            onSelect: go("/"),
          },
          {
            id: "go-writing",
            label: "All writing",
            icon: <SwatchBook className="size-4" />,
            keywords: ["blog", "posts", "essays", "notes", "articles"],
            onSelect: go("/writing"),
          },
          /*
          {
            id: "go-testimonials",
            label: "All testimonials",
            icon: <MessageSquareQuote className="size-4" />,
            keywords: ["community", "kind words", "feedback", "quotes"],
            onSelect: go("/testimonials"),
          },
          */
          {
            id: "go-bookshelf",
            label: bookshelfConfig.title,
            icon: <BookmarkCheckIcon className="size-4" />,
            keywords: ["books", "reading", "library", "shelf"],
            onSelect: go(bookshelfConfig.href),
          },
          /*
          {
            id: "go-sponsor",
            label: "Sponsor",
            icon: <HeartHandshake className="size-4" />,
            keywords: ["orbit", "seat", "support", "back the work", "donate"],
            onSelect: go("/sponsor"),
          },
          */
        ],
      },
      ...(writingItems.length > 0
        ? [{ label: "Writing", items: writingItems }]
        : []),
      { label: "Projects", items: projectItems },
      {
        label: "Actions",
        items: [
          {
            id: "copy-url",
            label: "Copy site URL",
            icon: <Link className="size-4" />,
            keywords: ["link", "share", "address", "copy"],
            onSelect: () => {
              navigator.clipboard
                ?.writeText(siteConfig.meta.url)
                .then(() => playCopySound())
                .catch(() => {});
            },
          },
          {
            id: "change-theme",
            label: "Change theme…",
            icon: <Contrast className="size-4" />,
            keywords: ["dark", "light", "system", "appearance", "mode"],
            page: "theme",
          },
        ],
      },
    ];
  }, [router, writingPosts]);

  const pages = useMemo<CommandPalettePage[]>(
    () => [
      {
        id: "theme",
        label: "Theme",
        placeholder: "Search themes…",
        items: [
          {
            id: "theme-light",
            label: "Light",
            icon: <Sun className="size-4" />,
            onSelect: () => setTheme("light"),
          },
          {
            id: "theme-dark",
            label: "Dark",
            icon: <Moon className="size-4" />,
            onSelect: () => setTheme("dark"),
          },
          {
            id: "theme-system",
            label: "System",
            icon: <Monitor className="size-4" />,
            onSelect: () => setTheme("system"),
          },
        ],
      },
    ],
    [setTheme],
  );

  return (
    <CommandPalette
      groups={groups}
      pages={pages}
      open={open}
      onOpenChange={onOpenChange}
      recents
      hotkey={false}
    />
  );
}
