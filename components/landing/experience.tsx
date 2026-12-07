import {
  experienceConfig,
  experienceSectionConfig,
} from "@/config/experience";
import type { ExperienceItem } from "@/config/types";
import { ArrowUpRight } from "@/components/shared/site-icons";
import { Hashtag } from "trazo-stickers";

const enabledExperience = experienceConfig
  .filter((item) => item.enabled !== false)
  .sort((a, b) => a.order - b.order);

function ExperienceEntry({ item }: { item: ExperienceItem }) {
  const marker = (
    <Hashtag
      size={32}
      className="-my-1 size-8 shrink-0"
      focusable="false"
    />
  );

  const content = (
    <div className="flex min-w-0 flex-1 flex-wrap items-center gap-x-2 gap-y-1.5">
      <span className="shrink-0 text-sm font-medium text-foreground transition-colors group-hover:text-primary group-focus-visible:text-primary">
        {item.role}
      </span>
      <span className="relative isolate -rotate-1 shrink-0 px-2 py-0.5 font-serif text-base italic leading-none text-foreground">
        <span
          aria-hidden="true"
          className="absolute inset-0 -z-10 bg-muted/70"
          style={{
            clipPath: "polygon(1% 3%, 94% 0%, 100% 12%, 98% 96%, 5% 100%, 0% 88%)",
          }}
        />
        {item.period}
      </span>
      <span className="ml-auto min-w-0 text-right text-sm text-muted-foreground">
        {item.company}
        {item.location ? (
          <>
            <span aria-hidden="true"> · </span>
            {item.location}
          </>
        ) : null}
      </span>
      {item.companyUrl ? (
        <span
          aria-hidden="true"
          className="inline-flex shrink-0 text-muted-foreground/30 transition-all duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-primary group-focus-visible:-translate-y-0.5 group-focus-visible:translate-x-0.5 group-focus-visible:text-primary"
        >
          <ArrowUpRight className="size-4" />
        </span>
      ) : null}
    </div>
  );

  const className =
    "group micro-transition ml-2 flex min-h-11 items-start gap-2 rounded-sm px-3 py-2 hover:bg-muted/40 focus-visible:bg-muted/40 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-foreground/20";

  return (
    <li>
      {item.companyUrl ? (
        <a
          href={item.companyUrl}
          target="_blank"
          rel="noopener noreferrer"
          className={className}
        >
          {marker}
          {content}
        </a>
      ) : (
        <article className={className}>
          {marker}
          {content}
        </article>
      )}
      <div className="ml-2 px-3 pb-2 pt-1">
        <p className="text-sm leading-relaxed text-muted-foreground">
          {item.summary}
        </p>

        {item.highlights?.length ? (
          <ul className="mt-2 space-y-1">
            {item.highlights.map((highlight) => (
              <li
                key={highlight}
                className="flex gap-2.5 text-[13px] leading-relaxed text-muted-foreground"
              >
                <span
                  aria-hidden="true"
                  className="mt-[7px] size-1 shrink-0 rounded-full bg-muted-foreground/40"
                />
                <span>{highlight}</span>
              </li>
            ))}
          </ul>
        ) : null}

        {item.technologies?.length ? (
          <ul className="mt-3 flex flex-wrap gap-1.5">
            {item.technologies.map((technology) => (
              <li
                key={technology}
                className="rounded-full border border-dashed px-2 py-0.5 font-mono text-[10px] tracking-wide text-muted-foreground"
              >
                {technology}
              </li>
            ))}
          </ul>
        ) : null}
      </div>
    </li>
  );
}

export function Experience() {
  if (!enabledExperience.length) {
    return null;
  }

  return (
    <section className="no-js-visible border-t border-dashed pt-6">
      <h2 className="section-heading mb-3">{experienceSectionConfig.title}</h2>

      <ul className="flex flex-col gap-1 px-4 sm:px-6">
        {enabledExperience.map((item) => (
          <ExperienceEntry key={item.id} item={item} />
        ))}
      </ul>
    </section>
  );
}
