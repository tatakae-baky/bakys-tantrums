import type { Project } from "@/config/types";

export const projectsSectionConfig = {
  title: "Projects",
  liveButtonLabel: "Live site",
  sourceButtonLabel: "Source code",
};

export const projectsConfig: Project[] = [
  {
    id: "stylin",
    title: "Stylin",
    tagline: "Designed Fashion discovery and social shopping platform",
    description:
      "A curated fashion discovery and social shopping app where people explore looks by style and budget.",
    content:
      "Stylin pairs a mobile shopping feed with Sailor Store, an admin dashboard for products, collections and variants. The design covers outfit discovery, saving looks and the storefront tooling behind them, from product grids to order and customer screens. Designed end to end in Figma.",
    image: "/stylin.jpg",
    imageAlt: "Stylin app and Sailor Store dashboard",
    imageTone: "light",
    liveUrl: "https://tinyurl.com/designstylin",
    liveLabel: "Figma design",
    tags: ["Figma", "UI/UX", "E-commerce", "Mobile"],
    year: 2026,
    status: "shipped",
    category: "Product design",
    order: 1,
    enabled: true,
  },
  {
    id: "recommendation-system",
    title: "Pin-teresting",
    tagline: "Fashion recommendation model and feed",
    description:
      "An H&M product feed ranked by collaborative taste, global popularity and recent demand, with the reasoning behind every pick.",
    content:
      "The home feed blends 40% ALS collaborative filtering with 40% global popularity and 20% recent popularity, then explains the mix on every card. Shoppers can filter by garment group, colour and section, open a product's similar-user context, or read the model evidence behind a recommendation. Built as a React demo around an exported recommender model.",
    image: "/recommendation-system.png",
    imageAlt: "Pin-teresting fashion recommendation feed",
    imageTone: "light",
    liveUrl: "https://recommendation-system-kappa.vercel.app/",
    tags: ["Recommender systems", "ALS", "React", "Data"],
    year: 2026,
    status: "shipped",
    category: "Machine learning",
    order: 2,
    enabled: true,
  },
  {
    id: "soil-sage",
    title: "Soil Sage",
    tagline: "AI soil and crop diagnosis for farms",
    description:
      "A full-stack farming platform with role-based workflows and Gemini-powered soil and crop image diagnosis.",
    content:
      "Farmers, landowners, admins, and field staff each get their own workflow for consultations, rental requests, and soil profiles. Soil and crop photos run through Gemini for a diagnosis, with the records stored in MongoDB behind an Express API.",
    image: "/soil-sage.jpg",
    imageAlt: "Soil Sage farm map with water erosion risk overlays",
    imageTone: "light",
    githubUrl: "https://github.com/tatakae-baky/Soil-Sage",
    tags: ["React", "Express", "MongoDB", "Gemini API", "CSE570"],
    year: 2026,
    status: "shipped",
    category: "Full-stack AI",
    order: 3,
    enabled: true,
  },
  {
    id: "shodai-ghor",
    title: "Shodai Ghor",
    tagline: "Share surplus food, waste less",
    description:
      "A food-sharing platform where households track pantry stock, donate extras and cook from what they already have.",
    content:
      "Cheffy, its Gemini-powered chef, reads the pantry and suggests recipes, including swaps when an ingredient is missing. The community hub lists donations in real time so surplus food finds a neighbour instead of the bin.",
    achievement: "Hackathon Top 7 finalist, HackCSB 2024",
    image: "/shodai-ghor.png",
    imageAlt: "Shodai Ghor landing page",
    imageTone: "light",
    liveUrl: "https://devpost.com/software/shodai-ghor",
    liveLabel: "Devpost",
    tags: ["React", "Tailwind CSS", "Firebase", "Gemini", "Hackathon"],
    year: 2024,
    status: "shipped",
    category: "Social impact",
    order: 4,
    enabled: true,
  },
];
