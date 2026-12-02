const LAYOUT_SCROLL_SELECTORS = [
  'nb-layout-column',
  '.scrollable-container',
  'nb-layout .layout-container',
  '.main-container .scrollable',
];

function findLayoutScroller(from?: HTMLElement | null): HTMLElement | null {
  if (typeof document === 'undefined') {
    return null;
  }

  if (from) {
    let node: HTMLElement | null = from;
    while (node) {
      const style = window.getComputedStyle(node);
      const overflowY = style.overflowY;
      if (
        (overflowY === 'auto' || overflowY === 'scroll' || overflowY === 'overlay') &&
        node.scrollHeight > node.clientHeight + 1
      ) {
        return node;
      }
      node = node.parentElement;
    }
  }

  for (const selector of LAYOUT_SCROLL_SELECTORS) {
    const el = document.querySelector(selector) as HTMLElement | null;
    if (el && el.scrollHeight > el.clientHeight + 1) {
      return el;
    }
  }

  return null;
}

/**
 * Reset the main content scroll position without yanking the fixed header.
 *
 * `Element.scrollIntoView()` walks ancestor scrollers (including the window)
 * and makes the fixed Nebular header appear to "auto-scroll" on every menu change.
 */
export function scrollLayoutToTop(): void {
  if (typeof document === 'undefined') {
    return;
  }

  for (const selector of LAYOUT_SCROLL_SELECTORS) {
    const el = document.querySelector(selector) as HTMLElement | null;
    if (el && typeof el.scrollTop === 'number' && el.scrollTop !== 0) {
      el.scrollTop = 0;
    }
  }

  if (typeof window !== 'undefined' && (window.scrollY || window.pageYOffset)) {
    window.scrollTo(0, 0);
  }

  if (document.scrollingElement && document.scrollingElement.scrollTop) {
    document.scrollingElement.scrollTop = 0;
  }
}

/** Scroll layout so `el` sits near the vertical center of the main scroller. */
export function scrollLayoutToElement(el: HTMLElement, behavior: ScrollBehavior = 'smooth'): void {
  if (!el || typeof document === 'undefined') {
    return;
  }

  const scroller = findLayoutScroller(el);
  if (!scroller) {
    el.scrollIntoView({ block: 'center', inline: 'nearest', behavior });
    return;
  }

  const scrollerRect = scroller.getBoundingClientRect();
  const elRect = el.getBoundingClientRect();
  const delta =
    elRect.top - scrollerRect.top - scrollerRect.height / 2 + elRect.height / 2;
  const top = Math.max(0, scroller.scrollTop + delta);

  if (typeof scroller.scrollTo === 'function') {
    scroller.scrollTo({ top, behavior });
  } else {
    scroller.scrollTop = top;
  }
}
