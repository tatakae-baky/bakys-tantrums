import { GitHubActivity } from "@/components/landing/github-activity";
import { githubSectionConfig } from "@/config/github";
import { siteConfig } from "@/config/site";
import { fetchGithubData } from "@/lib/github/github";
import { buildActivityCalendar } from "@/lib/github/github-activity";

export async function GitHubSection() {
  const years = await fetchGithubData(siteConfig.personal.githubUsername);
  const currentYear = years[0]?.year;

  const calendars = years
    .filter(({ year }) => !githubSectionConfig.hiddenYears.includes(year))
    .flatMap(({ year, contributions }) => {
      const calendar = buildActivityCalendar(
        contributions,
        githubSectionConfig.minWeeks,
        year === currentYear,
      );
      return calendar ? [{ year, calendar }] : [];
    });

  if (calendars.length === 0) {
    return null;
  }

  return (
    <div className="border-t border-dashed p-2">
      <GitHubActivity calendars={calendars} />
    </div>
  );
}
