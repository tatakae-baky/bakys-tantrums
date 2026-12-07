import type { ExperienceItem } from "@/config/types";

export const experienceSectionConfig = {
  title: "Experience",
};

export const experienceConfig: ExperienceItem[] = [
  {
    id: "product-designer-stylin",
    role: "Product Designer",
    company: "Stylin",
    period: "May 2025 – Apr 2026",
    location: "Dhaka, Bangladesh",
    summary: "A fashion discovery and social-shopping platform.",
    highlights: [
      "Contributed to product design and go-to-market strategy for a fashion discovery and social-shopping platform.",
      "Conducted competitor research and prepared product plans and Figma pitch decks.",
    ],
    technologies: ["Figma", "Product strategy", "Market research"],
    order: 1,
    enabled: true,
  },
  {
    id: "senior-writer-noobfeed",
    role: "Senior Writer",
    company: "NoobFeed",
    companyUrl: "https://www.noobfeed.com/user/Monarch",
    period: "March 2025 – October 2026",
    location: "Dhaka, Bangladesh",
    summary: "Achievements and tasks",
    highlights: [
      "Authored in-depth game guides and reviews, helping players navigate complex mechanics and make informed decisions.",
    ],
    order: 2,
    enabled: true,
  },
  {
    id: "headstarter-ai",
    role: "Software Engineering Fellow",
    company: "Headstarter AI",
    companyUrl: "https://www.headstarter.co/",
    period: "Jul 2024 – Nov 2024",
    location: "United States",
    summary:
      "A five-month fellowship shipping AI products end-to-end, from prompt and data design to a deployed UI.",
    highlights: [
      "Developed a customer support AI with Next.js and OpenAI to provide automated responses to common queries",
      "Built an AI flashcard app with a subscription model to facilitate learning and retention",
      "Designed an AI Rate My Professor application using Pinecone and embeddings to provide feedback and ratings",
      "Created a basic pantry tracker app using React, Next.js, and Firebase to manage household inventories",
    ],
    technologies: ["Next.js", "React", "OpenAI", "Pinecone", "Firebase"],
    order: 3,
    enabled: true,
  },
];
