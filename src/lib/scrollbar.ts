/** Thumb height and offset for a viewport `view` px tall over a page `total` px tall. */
export const thumbGeometry = (
  view: number,
  total: number,
  scrollTop: number,
  // Smallest thumb, so a long page still leaves something to grab.
  minThumb = 40
) => {
  const height = Math.max(minThumb, (view / total) * view);
  const range = total - view;
  const top = range > 0 ? (scrollTop / range) * (view - height) : 0;
  return { height, top, scrollable: range > 0 };
};

/**
 * Drives `thumb` (a .page-scrollbar element) as the page scrollbar: an ink bar over the page, so it takes no width from the layout.
 * Scrolling itself stays native (keyboard, wheel, touch); the bar only mirrors it and can be dragged.
 * CSS hides the native bar only under html[data-scrollbar], which an inline head script sets before
 * first paint (so the layout never shifts); without JS the native bar stays.
 * Self-contained so SCROLLBAR_SCRIPT can inline it: uses nothing from module scope.
 */
export const mountScrollbar = (
  thumb: HTMLElement,
  geometry: typeof thumbGeometry
) => {
  if (thumb.dataset.mounted !== undefined) {
    return;
  }
  thumb.dataset.mounted = "";
  const root = document.documentElement;

  let ratio = 0;
  const update = () => {
    const view = root.clientHeight;
    const { height, top, scrollable } = geometry(
      view,
      root.scrollHeight,
      root.scrollTop
    );
    thumb.hidden = !scrollable;
    thumb.style.height = `${height}px`;
    thumb.style.transform = `translateY(${top}px)`;
    ratio = (root.scrollHeight - view) / Math.max(1, view - height);
  };

  // Shown while scrolling or dragging, faded out after a second at rest; CSS also shows it on hover.
  let start: { y: number; scroll: number } | null = null;
  let idle: ReturnType<typeof setTimeout> | undefined;
  const wake = () => {
    thumb.dataset.active = "";
    clearTimeout(idle);
    idle = setTimeout(() => {
      if (!start) {
        delete thumb.dataset.active;
      }
    }, 1000);
  };

  // shortcut: no click-on-track paging, only dragging the thumb; add it if anyone misses it.
  thumb.addEventListener("pointerdown", (event) => {
    start = { y: event.clientY, scroll: root.scrollTop };
    thumb.setPointerCapture(event.pointerId);
    event.preventDefault();
  });
  thumb.addEventListener("pointermove", (event) => {
    if (start) {
      root.scrollTop = start.scroll + (event.clientY - start.y) * ratio;
    }
  });
  const stop = () => {
    start = null;
    wake();
  };
  thumb.addEventListener("pointerup", stop);
  thumb.addEventListener("pointercancel", stop);

  // A page swap replaces the bar, so each listener lets go once its bar has left the page.
  const follow = (event: Event) => {
    if (!thumb.isConnected) {
      window.removeEventListener("scroll", follow);
      window.removeEventListener("resize", follow);
      return;
    }
    update();
    if (event.type === "scroll") {
      wake();
    }
  };
  window.addEventListener("scroll", follow, { passive: true });
  window.addEventListener("resize", follow);
  // Lazy images and fonts change the page height without a scroll or resize.
  new ResizeObserver((_, observer) => {
    if (thumb.isConnected) {
      update();
    } else {
      observer.disconnect();
    }
  }).observe(document.body);
  update();
};

/** Inline script placed right after #page-scrollbar, so the bar draws as the page parses, not after hydration. */
export const SCROLLBAR_SCRIPT = `(${mountScrollbar.toString()})(document.getElementById("page-scrollbar"),${thumbGeometry.toString()})`;
