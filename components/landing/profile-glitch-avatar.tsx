"use client";

import { heroConfig } from "@/config/hero";
import { useReducedMotion } from "motion/react";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import styles from "./profile-glitch-avatar.module.css";

// Keep in sync with the animation duration in the CSS module.
const GLITCH_MS = 420;

export function ProfileGlitchAvatar() {
  const reduceMotion = useReducedMotion();
  const frameRef = useRef<HTMLSpanElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const [glitching, setGlitching] = useState(false);
  const [inView, setInView] = useState(true);
  const [tabVisible, setTabVisible] = useState(true);

  const [firstImage, secondImage] = heroConfig.avatar.images;

  useEffect(() => {
    const frame = frameRef.current;
    if (!frame || typeof IntersectionObserver === "undefined") return;

    const observer = new IntersectionObserver(
      ([entry]) => setInView(entry.isIntersecting),
      { rootMargin: "80px" },
    );

    observer.observe(frame);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const syncVisibility = () => {
      setTabVisible(document.visibilityState === "visible");
    };

    syncVisibility();
    document.addEventListener("visibilitychange", syncVisibility);
    return () =>
      document.removeEventListener("visibilitychange", syncVisibility);
  }, []);

  useEffect(() => {
    if (reduceMotion || !inView || !tabVisible) return;

    let swapTimer: number | undefined;
    const interval = window.setInterval(() => {
      setGlitching(true);
      swapTimer = window.setTimeout(() => {
        setActiveIndex((index) => (index === 0 ? 1 : 0));
        setGlitching(false);
      }, GLITCH_MS);
    }, heroConfig.avatar.intervalMs);

    return () => {
      window.clearInterval(interval);
      if (swapTimer !== undefined) window.clearTimeout(swapTimer);
      setGlitching(false);
    };
  }, [reduceMotion, inView, tabVisible]);

  return (
    <span
      ref={frameRef}
      role="img"
      aria-label={heroConfig.avatar.alt}
      className={styles.avatar}
      data-glitching={glitching ? "true" : "false"}
    >
      <Image
        src={firstImage}
        alt=""
        aria-hidden="true"
        width={96}
        height={96}
        loading="eager"
        draggable={false}
        className={`${styles.frame} ${
          activeIndex === 0 ? styles.base : styles.incoming
        }`}
      />
      <Image
        src={secondImage}
        alt=""
        aria-hidden="true"
        width={96}
        height={96}
        loading="eager"
        draggable={false}
        className={`${styles.frame} ${styles.luffy} ${
          activeIndex === 0 ? styles.incoming : styles.base
        }`}
      />
      <span className={styles.scanlines} aria-hidden="true" />
    </span>
  );
}
