/** Number of days after `date` during which a post is marked New automatically. */
export const NEW_POST_WINDOW_DAYS = 14;

/** Home page teaser for the /writing index. */
export const writingSectionConfig = {
  title: "Writing",
  previewCount: 4,
  seeMoreLabel: "See all",
  postSingular: "post",
  postPlural: "posts",
} as const;

/** Copy and layout strings for /writing and /writing/[slug]. */
export const writingPageConfig = {
  eyebrow: "Writing",
  headline: "Notes on AI, products, Design and shipping.",
  intro:
    "Essays and engineering notes covering wide range of topics such as  AI systems, system design, product decisions, and interface craft.",
  topicsHeading: "Topics",
  noTopicsLabel: "Topics appear here once posts are tagged.",
  allTopicsLabel: "All",
  emptyTitle: "No posts published yet.",
  emptyDescription:
    "Add a Markdown file under content/writing/ with draft set to false to publish your first post.",
  newBadgeLabel: "New",
  draftBadgeLabel: "Draft",
  readingTimeSuffix: "min read",
  backLabel: "Writing",
  moreHeading: "More writing",
  allWritingLabel: "All writing",
} as const;
