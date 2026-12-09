"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";

/** "[...]" placeholder text still waiting for client content (TODOs). */
const PLACEHOLDER = /\[[^\][]{2,}\]/g;
const MARK_CLASS = "placeholder-mark";
const SKIP = new Set(["SCRIPT", "STYLE", "NOSCRIPT", "TEXTAREA", "INPUT", "CODE", "PRE"]);

/** Wraps every "[...]" in the text nodes under `root` in a highlight span. */
function markPlaceholders(root: Node) {
  const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, {
    acceptNode(node) {
      const parent = node.parentElement;
      if (
        !parent ||
        SKIP.has(parent.tagName) ||
        parent.closest(`.${MARK_CLASS}, [data-placeholder]`)
      )
        return NodeFilter.FILTER_REJECT;
      PLACEHOLDER.lastIndex = 0;
      return PLACEHOLDER.test(node.nodeValue ?? "")
        ? NodeFilter.FILTER_ACCEPT
        : NodeFilter.FILTER_SKIP;
    },
  });

  const nodes: Text[] = [];
  while (walker.nextNode()) nodes.push(walker.currentNode as Text);

  for (const node of nodes) {
    const text = node.nodeValue ?? "";
    const fragment = document.createDocumentFragment();
    let last = 0;
    for (const match of text.matchAll(PLACEHOLDER)) {
      const start = match.index ?? 0;
      if (start > last) fragment.append(text.slice(last, start));
      const mark = document.createElement("span");
      mark.className = MARK_CLASS;
      mark.textContent = match[0];
      fragment.append(mark);
      last = start + match[0].length;
    }
    if (last < text.length) fragment.append(text.slice(last));
    node.replaceWith(fragment);
  }
}

/**
 * Highlights every "[...]" placeholder on the page in light yellow, so no
 * missing client content (TODO) is overlooked. Runs after hydration and again
 * whenever content is added (navigation, "show more" lists).
 */
export default function PlaceholderMarks() {
  const pathname = usePathname();

  useEffect(() => {
    markPlaceholders(document.body);
    const observer = new MutationObserver((mutations) => {
      for (const mutation of mutations)
        mutation.addedNodes.forEach((node) => {
          if (node.nodeType === Node.ELEMENT_NODE || node.nodeType === Node.TEXT_NODE)
            markPlaceholders(node.parentNode ?? node);
        });
    });
    observer.observe(document.body, { childList: true, subtree: true, characterData: true });
    return () => observer.disconnect();
  }, [pathname]);

  return null;
}
