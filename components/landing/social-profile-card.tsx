import Image from "next/image";
import { FaDiscord, FaGithub, FaLinkedinIn, FaReddit, FaXTwitter } from "react-icons/fa6";
import {
  ArrowUpRight,
  Link as LinkIcon,
  MapPin,
  Send,
} from "@/components/shared/site-icons";
import type {
  SocialLink,
  SocialPreview,
  SocialPreviewKind,
} from "@/config/types";
import { cn } from "@/lib/utils";
import Gmail from "@/public/stacks/gmail";

const AVATAR_SRC = "/profile.avif";

function Avatar({ className }: { className?: string }) {
  return (
    <Image
      src={AVATAR_SRC}
      alt=""
      width={96}
      height={96}
      className={cn(
        "size-14 shrink-0 rounded-full bg-white object-cover",
        className,
      )}
    />
  );
}

function CardShell({
  kind,
  className,
  children,
}: {
  kind: SocialPreviewKind;
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <div
      data-social-card={kind}
      className={cn(
        "overflow-hidden border border-[var(--sp-border)] bg-[var(--sp-bg)] text-[var(--sp-text)] shadow-2xl",
        className,
      )}
    >
      {children}
    </div>
  );
}

function Meta({ preview }: { preview: SocialPreview }) {
  if (!preview.location && !preview.website) return null;

  return (
    <div className="mt-3 flex flex-wrap items-center gap-x-3 gap-y-1 text-[11px] text-[var(--sp-muted)]">
      {preview.location ? (
        <span className="inline-flex min-w-0 items-center gap-1">
          <MapPin className="size-3.5 shrink-0" />
          <span className="truncate">{preview.location}</span>
        </span>
      ) : null}
      {preview.website ? (
        <span className="inline-flex min-w-0 items-center gap-1">
          <LinkIcon className="size-3.5 shrink-0" />
          <span className="truncate">{preview.website.label}</span>
        </span>
      ) : null}
    </div>
  );
}

function Stats({ stats }: { stats: SocialPreview["stats"] }) {
  if (!stats?.length) return null;

  return (
    <div className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-1 border-t border-[var(--sp-border)] pt-3 text-[12px] text-[var(--sp-muted)]">
      {stats.map((stat) => (
        <span key={stat.label}>
          <strong className="font-semibold text-[var(--sp-text)]">
            {stat.value}
          </strong>{" "}
          {stat.label}
        </span>
      ))}
    </div>
  );
}

function ProfileFooter({ label }: { label: string }) {
  return (
    <div className="mt-3 flex items-center justify-between border-t border-[var(--sp-border)] pt-3 text-[11px] text-[var(--sp-muted)]">
      <span>{label}</span>
      <ArrowUpRight className="size-3.5" />
    </div>
  );
}

function GitHubCard({
  social,
  preview,
}: {
  social: SocialLink;
  preview: SocialPreview;
}) {
  return (
    <CardShell kind="github" className="rounded-lg">
      <div className="relative h-[76px] overflow-hidden bg-[var(--sp-panel)]">
        <div
          aria-hidden="true"
          className="absolute inset-0 opacity-25"
          style={{
            backgroundImage:
              "radial-gradient(var(--sp-positive) 1px, transparent 1.2px)",
            backgroundSize: "10px 10px",
            maskImage: "linear-gradient(to bottom, black, transparent)",
            WebkitMaskImage: "linear-gradient(to bottom, black, transparent)",
          }}
        />
        <FaGithub
          aria-hidden="true"
          className="absolute -right-3 -top-4 size-24 text-[var(--sp-muted)] opacity-10"
        />
      </div>

      <div className="relative px-4 pb-4">
        <div className="-mt-7 flex items-end justify-between gap-3">
          <Avatar className="size-14 border-2 border-[var(--sp-bg)]" />
          <span className="mb-1 rounded-md border border-[var(--sp-border)] px-1.5 py-0.5 text-[10px] font-medium text-[var(--sp-muted)]">
            GitHub
          </span>
        </div>

        <h3 className="mt-2 text-[15px] font-semibold leading-5">
          {preview.name}
        </h3>
        <p className="text-[12px] text-[var(--sp-muted)]">{social.handle}</p>
        <p className="mt-2 line-clamp-3 text-[13px] leading-[1.45]">
          {preview.bio}
        </p>

        <Meta preview={preview} />
        <Stats stats={preview.stats} />
      </div>
    </CardShell>
  );
}

function XCard({
  social,
  preview,
}: {
  social: SocialLink;
  preview: SocialPreview;
}) {
  return (
    <CardShell kind="x" className="rounded-2xl">
      <div className="relative h-[92px] overflow-hidden bg-[var(--sp-panel)]">
        <div
          aria-hidden="true"
          className="absolute inset-0"
          style={{
            backgroundImage:
              "radial-gradient(circle at 78% 18%, var(--sp-accent-soft), transparent 58%)",
          }}
        />
        <FaXTwitter
          aria-hidden="true"
          className="absolute -right-2 -top-3 size-24 text-[var(--sp-text)] opacity-[0.07]"
        />
      </div>

      <div className="relative px-4 pb-4">
        <div className="-mt-8 flex items-end justify-between gap-3">
          <Avatar className="size-16 border-4 border-[var(--sp-bg)]" />
          <span className="mb-1 text-[10px] font-semibold tracking-[0.18em] text-[var(--sp-muted)]">
            X
          </span>
        </div>

        <h3 className="mt-2 text-[15px] font-semibold leading-5">
          {preview.name}
        </h3>
        <p className="text-[12px] text-[var(--sp-muted)]">{social.handle}</p>
        <p className="mt-2 line-clamp-3 text-[13px] leading-[1.45]">
          {preview.bio}
        </p>

        <Meta preview={preview} />
        <ProfileFooter label={preview.website?.label ?? "x.com"} />
      </div>
    </CardShell>
  );
}

function LinkedInCard({
  social,
  preview,
}: {
  social: SocialLink;
  preview: SocialPreview;
}) {
  return (
    <CardShell kind="linkedin" className="rounded-lg">
      <div className="relative h-[84px] overflow-hidden">
        <div
          aria-hidden="true"
          className="absolute inset-0"
          style={{
            backgroundImage:
              "linear-gradient(135deg, var(--sp-accent), var(--sp-accent-deep))",
          }}
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 opacity-20"
          style={{
            backgroundImage:
              "radial-gradient(var(--sp-on-accent) 1px, transparent 1.2px)",
            backgroundSize: "12px 12px",
            maskImage: "linear-gradient(115deg, black, transparent 68%)",
            WebkitMaskImage: "linear-gradient(115deg, black, transparent 68%)",
          }}
        />
        <FaLinkedinIn
          aria-hidden="true"
          className="absolute -right-3 -top-4 size-24 text-[var(--sp-on-accent)] opacity-[0.14]"
        />
      </div>

      <div className="relative px-4 pb-4">
        <div className="-mt-8 flex items-end justify-between gap-3">
          <Avatar className="size-16 border-4 border-[var(--sp-bg)]" />
          <span className="mb-1 inline-flex size-6 items-center justify-center rounded bg-[var(--sp-accent)] text-[11px] font-bold leading-none text-[var(--sp-on-accent)]">
            in
          </span>
        </div>

        <h3 className="mt-2 text-[15px] font-semibold leading-5">
          {preview.name}
        </h3>
        <p className="text-[12px] text-[var(--sp-muted)]">{social.handle}</p>
        <p className="mt-2 line-clamp-3 text-[13px] leading-[1.45]">
          {preview.bio}
        </p>

        <Meta preview={preview} />
        <ProfileFooter label={preview.website?.label ?? "linkedin.com"} />
      </div>
    </CardShell>
  );
}

function DiscordCard({
  social,
  preview,
}: {
  social: SocialLink;
  preview: SocialPreview;
}) {
  return (
    <CardShell kind="discord" className="rounded-lg">
      <div
        className="relative h-16 overflow-hidden"
        style={{
          backgroundImage:
            "linear-gradient(135deg, var(--sp-accent), var(--sp-accent-deep))",
        }}
      >
        <FaDiscord
          aria-hidden="true"
          className="absolute -right-3 -top-4 size-24 text-[var(--sp-on-accent)] opacity-[0.15]"
        />
      </div>

      <div className="relative px-4 pb-4">
        <div className="-mt-6 flex items-end gap-3">
          <div className="relative">
            <Avatar className="size-14 border-4 border-[var(--sp-bg)]" />
            <span className="absolute bottom-0.5 right-0.5 size-3.5 rounded-full border-2 border-[var(--sp-bg)] bg-[var(--sp-positive)]" />
          </div>
          <div className="min-w-0 pb-1">
            <h3 className="truncate text-[15px] font-semibold leading-5">
              {preview.name}
            </h3>
            <p className="truncate text-[12px] text-[var(--sp-muted)]">
              {social.handle}
            </p>
          </div>
        </div>

        <div className="mt-3 border-t border-[var(--sp-border)] pt-3">
          <p className="text-[11px] font-semibold">About me</p>
          <p className="mt-1 line-clamp-3 text-[13px] leading-[1.45]">
            {preview.bio}
          </p>
        </div>

        <div className="mt-3 flex items-center justify-between rounded bg-[var(--sp-panel)] px-2.5 py-2 text-[11px] text-[var(--sp-muted)]">
          <span>{preview.note ?? "Copy username"}</span>
          <kbd className="inline-flex h-5 min-w-5 items-center justify-center rounded border border-[var(--sp-border)] bg-[var(--sp-bg)] px-1 text-[10px] font-medium text-[var(--sp-text)]">
            {social.shortcutKey ?? "C"}
          </kbd>
        </div>
      </div>
    </CardShell>
  );
}

function RedditCard({
  social,
  preview,
}: {
  social: SocialLink;
  preview: SocialPreview;
}) {
  return (
    <CardShell kind="reddit" className="rounded-xl">
      <div className="relative h-[68px] overflow-hidden bg-[var(--sp-panel)]">
        <div
          aria-hidden="true"
          className="absolute inset-0"
          style={{
            backgroundImage:
              "radial-gradient(circle at 20% 0%, var(--sp-accent-soft), transparent 65%)",
          }}
        />
        <FaReddit
          aria-hidden="true"
          className="absolute -right-3 -top-4 size-24 text-[var(--sp-accent)] opacity-[0.16]"
        />
      </div>

      <div className="relative px-4 pb-4">
        <div className="-mt-7 flex items-end justify-between gap-3">
          <Avatar className="size-14 border-4 border-[var(--sp-bg)]" />
          <span className="mb-1 text-[10px] font-semibold text-[var(--sp-accent)]">
            Redditor
          </span>
        </div>

        <h3 className="mt-2 text-[15px] font-semibold leading-5">
          {preview.name}
        </h3>
        <p className="text-[12px] text-[var(--sp-muted)]">{social.handle}</p>
        <p className="mt-2 line-clamp-3 text-[13px] leading-[1.45]">
          {preview.bio}
        </p>

        <ProfileFooter label="View profile" />
      </div>
    </CardShell>
  );
}

function EmailCard({
  social,
  preview,
}: {
  social: SocialLink;
  preview: SocialPreview;
}) {
  return (
    <CardShell kind="email" className="rounded-xl">
      <div className="flex items-center gap-2 border-b border-[var(--sp-border)] bg-[var(--sp-panel)] px-3 py-2">
        <span className="text-[var(--sp-brand)]">
          <Gmail size="16" />
        </span>
        <span className="text-[12px] font-medium">New message</span>
        <span className="ml-auto text-[10px] text-[var(--sp-muted)]">
          Gmail
        </span>
      </div>

      <div className="relative px-4 py-3">
        <div className="flex items-center gap-2 border-b border-[var(--sp-border)] py-2 text-[12px]">
          <span className="w-12 shrink-0 text-[var(--sp-muted)]">To</span>
          <span className="truncate">{social.handle}</span>
        </div>
        <div className="flex items-center gap-2 border-b border-[var(--sp-border)] py-2 text-[12px]">
          <span className="w-12 shrink-0 text-[var(--sp-muted)]">Subject</span>
          <span className="truncate">Let&apos;s build something</span>
        </div>

        <p className="mt-3 line-clamp-3 text-[12px] leading-[1.5]">
          {preview.bio}
        </p>

        <div className="mt-4 flex items-center justify-between gap-3">
          <span className="text-[10px] text-[var(--sp-muted)]">
            {preview.note ?? "Opens your mail app."}
          </span>
          <span className="inline-flex items-center gap-1.5 text-[11px] font-medium text-[var(--sp-accent)]">
            Send email <Send className="size-3" />
          </span>
        </div>
      </div>
    </CardShell>
  );
}

export function SocialProfileCard({ social }: { social: SocialLink }) {
  const preview = social.preview;
  if (!preview) return null;

  switch (preview.kind) {
    case "github":
      return <GitHubCard social={social} preview={preview} />;
    case "x":
      return <XCard social={social} preview={preview} />;
    case "linkedin":
      return <LinkedInCard social={social} preview={preview} />;
    case "discord":
      return <DiscordCard social={social} preview={preview} />;
    case "reddit":
      return <RedditCard social={social} preview={preview} />;
    case "email":
      return <EmailCard social={social} preview={preview} />;
    default:
      return null;
  }
}
