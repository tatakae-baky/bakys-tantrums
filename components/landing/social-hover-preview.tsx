"use client";

import { AnimatePresence, motion } from "motion/react";
import { useEffect } from "react";
import { SocialProfileCard } from "@/components/landing/social-profile-card";
import type { SocialLink } from "@/config/types";
import { cn } from "@/lib/utils";

const CARD_WIDTH = 340;
const CARD_HEIGHT = 320;
const GAP = 12;
const EDGE = 16;

export type ActiveSocialPreview = {
  social: SocialLink;
  x: number;
  /** Viewport offset for `top` when the card sits below the cell, or `bottom` when it flips above. */
  y: number;
  above: boolean;
};

/**
 * Places the card centered under the hovered cell and flips it above when the
 * lower half of the viewport is too tight. Above placements anchor the card's
 * bottom edge so the gap stays constant regardless of the card's height.
 * Coordinates are viewport-relative because the card renders in a fixed layer.
 */
export function getSocialPreviewPosition(rect: DOMRect) {
  const viewportWidth = window.innerWidth;
  const viewportHeight = window.innerHeight;
  const width = Math.min(CARD_WIDTH, viewportWidth - EDGE * 2);
  const height = Math.min(CARD_HEIGHT, viewportHeight - EDGE * 2);

  const x = Math.min(
    Math.max(
      EDGE,
      rect.left + rect.width / 2 - width / 2,
    ),
    Math.max(EDGE, viewportWidth - width - EDGE),
  );

  const below = rect.bottom + GAP;
  if (below + height <= viewportHeight - EDGE) {
    return {
      x,
      y: Math.max(EDGE, below),
      above: false,
    };
  }

  const bottom = Math.min(
    Math.max(EDGE, viewportHeight - rect.top + GAP),
    Math.max(EDGE, viewportHeight - EDGE - height),
  );

  return { x, y: bottom, above: true };
}

export function SocialHoverPreview({
  active,
  enabled,
  onDismiss,
}: {
  active: ActiveSocialPreview | null;
  enabled: boolean;
  onDismiss: () => void;
}) {
  useEffect(() => {
    if (!active) return;

    const dismiss = () => onDismiss();
    window.addEventListener("scroll", dismiss, { passive: true });
    window.addEventListener("resize", dismiss);
    return () => {
      window.removeEventListener("scroll", dismiss);
      window.removeEventListener("resize", dismiss);
    };
  }, [active, onDismiss]);

  const show = enabled && Boolean(active);

  return (
    <AnimatePresence>
      {show && active ? (
        <motion.div
          key={active.social.id}
          aria-hidden="true"
          initial={{ opacity: 0, scale: 0.94 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.97 }}
          transition={{ duration: 0.18, ease: [0.22, 1, 0.36, 1] }}
          style={
            active.above
              ? { left: active.x, bottom: active.y }
              : { left: active.x, top: active.y }
          }
          className={cn(
            "pointer-events-none fixed z-50 w-[340px] max-w-[calc(100vw-2rem)]",
            active.above ? "origin-bottom-left" : "origin-top-left",
          )}
        >
          <SocialProfileCard social={active.social} />
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}
