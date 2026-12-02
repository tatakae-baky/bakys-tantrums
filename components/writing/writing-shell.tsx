import type { ReactNode } from "react";

/**
 * Inner column for the /writing route.
 *
 * Same shell the other routes use: the root layout draws the frame and the
 * gutters, this supplies the centered scrolling column.
 */
export function WritingShell({ children }: { children: ReactNode }) {
  return (
    <main
      id="writing"
      className="relative flex min-h-dvh w-full flex-col gap-y-4 overflow-x-clip border-x bg-background pt-[env(safe-area-inset-top)] xl:overflow-x-visible"
    >
      {children}
    </main>
  );
}
