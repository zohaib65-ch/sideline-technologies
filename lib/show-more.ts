"use client";

import { useEffect, useRef, useState, type CSSProperties } from "react";

const ENTER_CLASS =
  "motion-safe:animate-in motion-safe:fade-in motion-safe:slide-in-from-bottom-4 motion-safe:fill-mode-both motion-safe:duration-500";
const EXIT_CLASS =
  "motion-safe:animate-out motion-safe:fade-out motion-safe:slide-out-to-bottom-4 motion-safe:fill-mode-both motion-safe:duration-300";
const ENTER_STAGGER_MS = 120;
const EXIT_STAGGER_MS = 80;
const EXIT_DURATION_MS = 300;

/**
 * Open/close state for a "show more" list. When closing, it waits for the
 * exit animation of the extra items before hiding them, and calls `onClose`
 * as the close starts (e.g. to scroll back to the list).
 */
export function useShowMore(total: number, initial: number, onClose?: () => void) {
  const [open, setOpen] = useState(false);
  const [closing, setClosing] = useState(false);
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);
  const extra = Math.max(total - initial, 0);

  useEffect(() => () => clearTimeout(timer.current), []);

  function toggle() {
    clearTimeout(timer.current);
    if (!open) {
      setClosing(false);
      setOpen(true);
      return;
    }
    onClose?.();
    if (prefersReducedMotion()) {
      setOpen(false);
      return;
    }
    setClosing(true);
    timer.current = setTimeout(
      () => {
        setOpen(false);
        setClosing(false);
      },
      EXIT_DURATION_MS + (extra - 1) * EXIT_STAGGER_MS
    );
  }

  return { open, closing, expanded: open && !closing, hasMore: extra > 0, toggle };
}

/**
 * Animation class and delay for the extra item at `index`: they fade in one
 * after another, and fade out in reverse order.
 */
export function revealAnimation(
  index: number,
  initial: number,
  total: number,
  closing: boolean
): { className: string; style: CSSProperties } {
  return closing
    ? {
        className: EXIT_CLASS,
        style: { animationDelay: `${(total - 1 - index) * EXIT_STAGGER_MS}ms` },
      }
    : {
        className: ENTER_CLASS,
        style: { animationDelay: `${(index - initial) * ENTER_STAGGER_MS}ms` },
      };
}

export function prefersReducedMotion(): boolean {
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

/** Scroll `element` into view at the top of the screen, gently unless motion is reduced. */
export function scrollToTop(element: HTMLElement | null) {
  element?.scrollIntoView({
    behavior: prefersReducedMotion() ? "auto" : "smooth",
    block: "start",
  });
}
