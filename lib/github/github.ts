import "server-only";

const GITHUB_GRAPHQL_API = "https://api.github.com/graphql";

const QUERY = `
  query($username: String!, $after: String, $includeCalendar: Boolean!, $from: DateTime!, $to: DateTime!) {
    user(login: $username) {
      createdAt
      contributionsCollection(from: $from, to: $to) {
        contributionCalendar @include(if: $includeCalendar) {
          weeks {
            contributionDays {
              contributionCount
              date
            }
          }
        }
        repositoryContributions(first: 100, after: $after) {
          nodes {
            occurredAt
            isRestricted
            repository {
              name
              nameWithOwner
              stargazerCount
              visibility
              isFork
            }
          }
          pageInfo {
            hasNextPage
            endCursor
          }
        }
      }
    }
  }
`;

export type NewRepository = {
  name: string;
  stars: number;
};

export type Contribution = {
  date: string;
  count: number;
  newRepositories?: NewRepository[];
};

export type GitHubYearContributions = {
  year: number;
  contributions: Contribution[];
};

type RepositoryContribution = {
  occurredAt: string;
  isRestricted: boolean;
  repository: {
    name: string;
    nameWithOwner: string;
    stargazerCount: number;
    visibility: string;
    isFork: boolean;
  };
};

type ContributionsCollection = {
  contributionCalendar?: {
    weeks: {
      contributionDays: {
        date: string;
        contributionCount: number;
      }[];
    }[];
  };
  repositoryContributions?: {
    nodes: (RepositoryContribution | null)[] | null;
    pageInfo: { hasNextPage: boolean; endCursor: string | null };
  } | null;
};

type GitHubUser = {
  createdAt: string;
  contributionsCollection?: ContributionsCollection;
};

type GitHubGraphQLResponse = {
  errors?: unknown[];
  data?: {
    user?: GitHubUser | null;
  };
};

async function fetchContributionsPage(
  username: string,
  token: string,
  after: string | null,
  from: string,
  to: string,
) {
  try {
    const response = await fetch(GITHUB_GRAPHQL_API, {
      method: "POST",
      headers: {
        Authorization: `Bearer ${token}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        query: QUERY,
        // The year range is stable, and the current year stops at today so the
        // remaining days render as upcoming instead of zero-count history.
        variables: { username, after, includeCalendar: after === null, from, to },
      }),
      cache: "force-cache",
      // Match analytics freshness instead of regenerating the homepage each minute.
      next: { revalidate: 900 },
      signal: AbortSignal.timeout(5000),
    });

    if (!response.ok) {
      console.error("GitHub API request failed:", response.status);
      return null;
    }

    const json: GitHubGraphQLResponse = await response.json();

    if (json.errors?.length) {
      console.error("GitHub API returned GraphQL errors.");
    }

    return json.data?.user ?? null;
  } catch (error) {
    console.error("GitHub API request failed.", error);
    return null;
  }
}

function yearRange(year: number, currentYear: number, today: string) {
  return {
    from: `${year}-01-01T00:00:00Z`,
    to:
      year === currentYear
        ? `${today}T23:59:59Z`
        : `${year}-12-31T23:59:59Z`,
  };
}

async function collectYearContributions(
  username: string,
  token: string,
  from: string,
  to: string,
  user: GitHubUser,
): Promise<Contribution[]> {
  const weeks = user.contributionsCollection?.contributionCalendar?.weeks;
  if (!weeks?.length) return [];

  const repositoriesByDate = new Map<string, Map<string, NewRepository>>();
  const cursors = new Set<string>();
  let repositories = user.contributionsCollection?.repositoryContributions;

  while (repositories) {
    for (const contribution of repositories.nodes ?? []) {
      const repository = contribution?.repository;
      if (
        contribution?.isRestricted !== false ||
        repository?.visibility !== "PUBLIC" ||
        repository.isFork !== false ||
        !repository.name ||
        !Number.isSafeInteger(repository.stargazerCount) ||
        repository.stargazerCount < 0
      ) {
        continue;
      }

      const timestamp = Date.parse(contribution.occurredAt);
      if (!Number.isFinite(timestamp)) {
        console.error("GitHub returned an invalid repository contribution date.");
        continue;
      }

      const date = new Date(timestamp).toISOString().slice(0, 10);
      const entry: NewRepository = {
        name: repository.name,
        stars: repository.stargazerCount,
      };
      const repos = repositoriesByDate.get(date);
      if (repos) {
        repos.set(repository.nameWithOwner, entry);
      } else {
        repositoriesByDate.set(
          date,
          new Map([[repository.nameWithOwner, entry]]),
        );
      }
    }

    const { hasNextPage, endCursor } = repositories.pageInfo;
    if (!hasNextPage) break;
    if (!endCursor || cursors.has(endCursor)) {
      console.error("GitHub returned an invalid repository contribution cursor.");
      break;
    }
    cursors.add(endCursor);
    const nextUser = await fetchContributionsPage(
      username,
      token,
      endCursor,
      from,
      to,
    );
    repositories = nextUser?.contributionsCollection?.repositoryContributions;
  }

  return weeks.flatMap((week) =>
    week.contributionDays.map((day) => {
      const repos = repositoriesByDate.get(day.date);
      return {
        date: day.date,
        count: day.contributionCount,
        ...(repos && {
          newRepositories: [...repos.values()].sort((a, b) =>
            a.name.localeCompare(b.name),
          ),
        }),
      };
    }),
  );
}

export async function fetchGithubData(
  username: string,
): Promise<GitHubYearContributions[]> {
  const token = process.env.GITHUB_TOKEN;
  if (!token) {
    throw new Error("GITHUB_TOKEN is missing");
  }

  const now = new Date();
  const currentYear = now.getUTCFullYear();
  const today = now.toISOString().slice(0, 10);
  const currentRange = yearRange(currentYear, currentYear, today);

  const currentUser = await fetchContributionsPage(
    username,
    token,
    null,
    currentRange.from,
    currentRange.to,
  );
  if (!currentUser) return [];

  const createdAt = Date.parse(currentUser.createdAt);
  if (!Number.isFinite(createdAt)) return [];

  // Keep the filter to a decade so a malformed account date cannot fan out.
  const firstYear = Math.max(
    new Date(createdAt).getUTCFullYear(),
    currentYear - 9,
  );
  if (firstYear > currentYear) return [];

  const pastYears = Array.from(
    { length: currentYear - firstYear },
    (_, index) => currentYear - 1 - index,
  );

  const [currentContributionsRaw, pastContributions] = await Promise.all([
    collectYearContributions(
      username,
      token,
      currentRange.from,
      currentRange.to,
      currentUser,
    ),
    Promise.all(
      pastYears.map(async (year) => {
        const range = yearRange(year, currentYear, today);
        const user = await fetchContributionsPage(
          username,
          token,
          null,
          range.from,
          range.to,
        );
        if (!user) return null;

        const contributions = await collectYearContributions(
          username,
          token,
          range.from,
          range.to,
          user,
        );
        return contributions.length ? { year, contributions } : null;
      }),
    ),
  ]);

  const years: GitHubYearContributions[] = [];
  const currentContributions = currentContributionsRaw.filter(
    (contribution) => contribution.date <= today,
  );
  if (currentContributions.length) {
    years.push({ year: currentYear, contributions: currentContributions });
  }
  for (const entry of pastContributions) {
    if (entry) years.push(entry);
  }

  return years;
}
