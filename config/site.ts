import { socialsConfig } from "@/config/socials";
import type {
  AboutGreetings,
  AboutItem,
  FooterConfig,
  PortfolioConfig,
  TrazoColophonConfig,
} from "@/config/types";
import X from "@/public/x-icon";
import { BookmarkCheckIcon } from "@/components/shared/site-icons";
import { FaYoutube } from "react-icons/fa";
import { SiScrimba, SiUdemy } from "react-icons/si";

export const aboutGreetings: AboutGreetings = {
  morning: "Good morning !",
  afternoon: "Good afternoon !",
  evening: "Good evening !",
};

export const aboutItems: AboutItem[] = [
  {
    id: "build",
    lead: "I'm Baky. I wanna build things I wish existed.",
    illustration: "browser",
    body: "I'm an undergraduate senior student at BRAC University. I design things so that they are useful, usable, and delightful.",
  },
  {
    id: "share",
    lead: "I share the decisions, mistakes, and lessons",
    illustration: "notebook",
    body: "along the way, because documenting the process is as important as shipping the product.",
  },
  {
    id: "learn",
    lead: "Right now, I'm learning system design, product thinking, and how to ship better products faster",
    illustration: "plane",
    body: "and becoming a sharper product engineer.",
  },
];

export const footerConfig: FooterConfig = {
  quote: "The soul becomes dyed with the color of its thoughts.",
  attribution: "Marcus Aurelius",
  credit: "Made with <3 and lots of coffee.",
  artwork: {
    src: "/images/footer-garden-strip.webp",
    width: 1264,
    height: 600,
  },
};

export const trazoColophonConfig: TrazoColophonConfig = {
  label: "Explore the Trazo sticker library",
  ctaLabel: "Explore Trazo",
  href: "https://trazo.akoder.xyz/library?utm_source=akoder.xyz&utm_medium=referral&utm_campaign=portfolio_stickers&utm_content=site_colophon",
};

const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL?.trim().replace(/\/+$/, "") ||
  "https://bakys-tantrums.vercel.app";

export const siteConfig: PortfolioConfig = {
  meta: {
    url: siteUrl,
    title: "Jubair AL Baky",
    titleTemplate: "%s | Jubair AL Baky",
    shortTitle: "Jubair AL Baky",
    description:
      "Jubair builds SaaS products end to end and shares the product decisions, technical tradeoffs, mistakes, and lessons in public.",
    keywords: [
      "SaaS MVP Developer",
      "MVP Development",
      "Founder Support",
      "Next.js",
      "React",
      "TypeScript",
      "Tailwind CSS",
      "Product Development",
      "India",
      "Jubair AL Baky",
      "Jubair Baky",
      "Baky",
      "SaaS",
    ],
    authors: [{ name: "Jubair AL Baky", url: siteUrl }],
    creator: "Jubair AL Baky",
    publisher: "Jubair AL Baky",
    classification: "Portfolio",
    category: "technology",
    locale: "en_US",
    ogImage: {
      url: "/opengraph-image",
      width: 1200,
      height: 630,
      alt: "Jubair AL Baky — Portfolio",
    },
    twitterCreator: "@ALBaky07",
    icon: "/favicon.svg",
    appleIcon: "/apple-touch-icon.png",
    googleVerification: process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION ?? "",
    manifest: {
      name: "Jubair AL Baky",
      short_name: "Baky",
      description: "Baky learns, builds, and shares.",
      start_url: "/",
      display: "standalone",
      background_color: "#fafafa",
      theme_color: "#18181b",
      icons: [
        {
          src: "/favicon.ico",
          sizes: "any",
          type: "image/x-icon",
        },
        {
          src: "/android-chrome-192x192.png",
          sizes: "192x192",
          type: "image/png",
        },
        {
          src: "/android-chrome-512x512.png",
          sizes: "512x512",
          type: "image/png",
        },
      ],
    },
    robots: {
      rules: {
        userAgent: "*",
        allow: "/",
        disallow: ["/api/"],
      },
      sitemap: `${siteUrl}/sitemap.xml`,
    },
    sitemap: [
      { url: siteUrl, changeFrequency: "monthly", priority: 1 },
      {
        url: `${siteUrl}/testimonials`,
        changeFrequency: "monthly",
        priority: 0.6,
      },
      {
        url: `${siteUrl}/sponsor`,
        changeFrequency: "monthly",
        priority: 0.6,
      },
    ],
  },
  personal: {
    fullName: "Jubair AL Baky",
    firstName: "Baky",
    avatar: {
      src: "/images/profile-mascot-sticker.webp",
      alt: "Paper-cut sticker of Jubair's spiky-haired avatar",
      fallback: "JB",
    },
    location: {
      label: "Dhaka, Bangladesh",
      timeZone: "Asia/Dhaka",
    },
    githubUsername: "tatakae-baky",
  },
  sectionOrder: [
    "experience",
    "projects",
    "socials",
    "writing",
    "skills",
    "about",
    "sponsors",
    "insights",
    "github",
    "testimonials",
    "bookshelf",
    "bookmarks",
    "certifications",
  ],
  sectionFlags: {
    socials: true,
    skills: true,
    components: false,
    writing: true,
    about: true,
    testimonials: false,
    projects: true,
    bookmarks: true,
    bookshelf: true,
    certifications: true,
    insights: false,
    sponsors: false,
    experience: true,
    services: false,
    workflow: false,
    github: true,
    contact: false,
  },
  banner: {
    imageSrc: "/images/profile-banner-cutout.webp",
    imageAlt: "Paper cutouts of a keyboard, notebook, paper plane, and coffee cup",
    openSourceUrl: "https://github.com/tatakae-baky",
    openSourceTooltip: "This project is open source!",
    themeToggleLabel: "Toggle theme",
    themeShortcut: "D",
    themeTooltip: "Toggle theme",
    switchAudioSrc: "/switch.mp3",
  },
  about: {
    title: "Hello there !",
    body: aboutItems.map(({ lead, body }) => `${lead} ${body}`).join(" "),
  },
  services: {
    title: "What I build best",
    items: [
      "Founder-led SaaS MVPs with auth, onboarding, payments, dashboards, and admin tools.",
      "Internal tools and back-office workflows that need clear roles, clean data models, and fast delivery.",
      "Next.js products that need one strong feature shipped or a messy flow rebuilt without overengineering.",
    ],
  },
  workflow: {
    title: "How I run a project",
    items: [
      {
        label: "Scope",
        description:
          "We agree on one core workflow, fixed deliverables, and what is explicitly out of scope.",
        icon: "scope",
      },
      {
        label: "Communication",
        description:
          "You get short async updates, working demos, and clear blockers instead of vague progress.",
        icon: "communication",
      },
      {
        label: "Handoff",
        description:
          "I ship clean code, deployment support, and next-step recommendations after the first release.",
        icon: "handoff",
      },
    ],
  },
  contact: {
    title: "Follow the build, not just the launch",
    description:
      "On X, I share product progress, technical decisions, failed ideas, and the lessons that only appear after shipping.",
    pricing: [
      {
        label: "Minimum engagement",
        value: "$700",
        note: "A good fit for smaller scoped builds, feature sprints, or setup work.",
      },
      {
        label: "Typical MVP range",
        value: "$2.5k-$5k",
        note: "Most founder MVP builds land here once scope, integrations, and handoff are clear.",
      },
      {
        label: "How pricing works",
        value: "Final quote depends on scope",
        note: "Complex workflows, billing, roles, and admin tooling push projects higher.",
      },
    ],
    channels: socialsConfig.filter((item) =>
      ["email", "x", "discord"].includes(item.id),
    ),
  },
  bookmarks: {
    title: "Bookmarks",

    items: [
      {
        id: "1",
        url: "https://x.com/thedankoe/status/2014022520513634718",
        title: "The future of work when work is meaningless",
        domain: "x.com",
        icon: X,
      },
      {
        id: "2",
        url: "https://youtu.be/xwbI8VOsDTo?si=bSU7AkTOZJt-esFd",
        title: "Power Of Words | Mohammed Qathani",
        domain: "youtube.com",
        icon: FaYoutube,
      },
      {
        id: "3",
        url: "https://x.com/thedankoe/status/2010751592346030461",
        title: "How To Fix Your Life In 1 Day",

        domain: "x.com",
        icon: X,
      },
      {
        id: "4",
        url: "https://www.youtube.com/watch?v=fq0txiTIiFM&list=PPSV",
        title: "All of Computer Science in 10 Real Projects",
        domain: "youtube.com",
        icon: FaYoutube,
      },
      {
        id: "5",
        url: "https://x.com/digiii/status/2015009789546262984",
        title: "Nothing matters, head for the mountains  ",
        domain: "x.com",
        icon: X,
      },
      {
        id: "6",
        url: "https://x.com/dwarkesh_sp/status/2022357801276690455",
        title: "Dario's Interview ",
        domain: "x.com",
        icon: X,
      },
      {
        id: "7",
        url: "https://youtu.be/aStHTTPxlis?si=VoWpllxMa1Ihphro",
        title: "How Elon Work",
        domain: "youtube.com",
        icon: FaYoutube,
      },
      {
        id: "8",
        url: "https://arxiv.org/abs/1706.03762",
        title: "Attention Is All You Need",
        domain: "arxiv.org",
        icon: BookmarkCheckIcon,
      },
    ],
  },
  certifications: {
    title: "Certificates",
    items: [
      {
        id: "certificate-1",
        url: "https://scrimba.com/cert2JbLs3qgAvqswkTAhvkcuGybHAUCeVnqFX6UCu",
        title: "Advanced React",
        domain: "scrimba.com",
        date: "2025",
        icon: SiScrimba,
      },
      {
        id: "certificate-2",
        url: "https://scrimba.com/cert24zAwPPowMosWd8HhYCnGL9Z82q523zRRNQdE",
        title: "Frontend Developer Path",
        domain: "scrimba.com",
        date: "2025",
        icon: SiScrimba,
      },
      {
        id: "certificate-3",
        url: "https://scrimba.com/cert24zAwPPowMosWd8HhYCnGLB3RA7cBnkhSE1eg",
        title: "Learn HTML and CSS",
        domain: "scrimba.com",
        date: "2025",
        icon: SiScrimba,
      },
      {
        id: "certificate-4",
        url: "https://www.udemy.com/certificate/UC-53f86c00-3cf8-478e-9b5a-7e756f40cb29/",
        title: "Master Git and GitHub",
        domain: "udemy.com",
        date: "2023",
        icon: SiUdemy,
      },
    ],
  },
};
