import type { SiteNavigationItem } from "@/config/types";

export const navigationConfig = {
  label: "Site navigation",
  menu: "Menu",
  close: "Close navigation",
  search: "Open command palette",
  backToTop: "Back to top",
  githubLabel: "View source on GitHub (opens in a new tab)",
  resumeLabel: "View resume (opens in a new tab)",
  resumeUrl:
    "https://drive.google.com/file/d/1fv0sgzbj8wF5jIj6JYqseaGL7ckQfe-n/view?usp=sharing",
};

export const navigationItems: SiteNavigationItem[] = [
  { id: "home", label: "Home", href: "/", icon: "home", order: 0 },
  { id: "writing", label: "Writing", href: "/writing", icon: "writing", order: 1 },
  // Hidden from the navbar:
  // { id: "testimonials", label: "Testimonials", href: "/testimonials", icon: "testimonial", order: 2 },
  // { id: "sponsor", label: "Sponsor", href: "/sponsor", icon: "sparkles", order: 3 },
];
