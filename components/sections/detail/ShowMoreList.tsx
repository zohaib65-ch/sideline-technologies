"use client";

import { cloneElement, isValidElement, useRef } from "react";

import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { revealAnimation, scrollToTop, useShowMore } from "@/lib/show-more";

/** Shows the first `initial` items, with a button that toggles the rest. */
export default function ShowMoreList({
  items,
  initial,
  label,
  lessLabel,
  className,
}: {
  items: React.ReactNode[];
  initial: number;
  label: string;
  lessLabel: string;
  className?: string;
}) {
  const listRef = useRef<HTMLUListElement>(null);
  const { open, closing, expanded, hasMore, toggle } = useShowMore(items.length, initial, () =>
    scrollToTop(listRef.current)
  );

  const visible = open
    ? items.map((item, i) =>
        i < initial || !isValidElement(item)
          ? item
          : cloneElement(item, revealAnimation(i, initial, items.length, closing))
      )
    : items.slice(0, initial);

  return (
    <>
      <ul ref={listRef} className={cn("scroll-mt-28", className)}>
        {visible}
      </ul>
      {hasMore && (
        <Button
          type="button"
          variant="brand"
          size="pill"
          className="mt-10 py-3 text-base"
          onClick={toggle}
          aria-expanded={expanded}
        >
          {expanded ? lessLabel : label}
        </Button>
      )}
    </>
  );
}
