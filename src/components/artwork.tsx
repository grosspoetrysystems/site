import type { CSSProperties } from "react";
import { useEffect, useId, useMemo, useRef, useSyncExternalStore } from "react";

import { artworkFor, HEIGHT, WIDTH } from "@/lib/art";

// One salt per page load: the server has none, so it draws each project's stable picture.
const SALT = String(Math.random());
// Nothing to subscribe to: the salt never changes after load.
const noSubscribe = () => () => {
  // Nothing to unsubscribe.
};
// Reduced motion shows the picture at once, so a reseed would visibly swap it.
const clientSalt = () =>
  matchMedia("(prefers-reduced-motion: reduce)").matches ? "stable" : SALT;
const serverSalt = () => "";

const TONE = { ground: "var(--gps-color-ground)", ink: "var(--gps-color-ink)" };

/** Generated picture for a project; transparent so the page ground shows. Decorative. */
export const Artwork = ({ id }: { id: string }) => {
  const stampId = `stamp-${useId().replaceAll(":", "")}`;
  const ref = useRef<SVGSVGElement>(null);
  // Each visit reseeds the picture after hydration, while its stamps are still hidden.
  const salt = useSyncExternalStore(noSubscribe, clientSalt, serverSalt);
  const seed = salt === "" || salt === "stable" ? id : `${id}:${salt}`;
  const art = useMemo(() => artworkFor(seed), [seed]);

  // Stamps land one by one along the path the first time the picture reaches the middle of the screen.
  useEffect(() => {
    const svg = ref.current;
    // Wait for the reseed, or the stamps would start drawing the server's picture.
    if (!svg || salt === "") {
      return;
    }
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry?.isIntersecting) {
          svg.dataset.drawn = "";
          observer.disconnect();
        }
      },
      // Top half of the viewport: a picture starts when its top reaches the middle, and one
      // skipped past in a fast scroll still lands in the band, so none stays blank.
      { rootMargin: "0px 0px -50% 0px" }
    );
    observer.observe(svg);
    return () => observer.disconnect();
  }, [salt]);

  return (
    <svg
      aria-hidden="true"
      className="art-draw block w-full"
      ref={ref}
      viewBox={`0 0 ${WIDTH} ${HEIGHT}`}
    >
      <defs>
        <g id={stampId} transform={`rotate(${art.rotate})`}>
          {art.stamp.map((part, i) => (
            <path
              d={part.d}
              fill={part.line === undefined ? TONE[part.tone] : "none"}
              key={i}
              stroke={part.line === undefined ? undefined : TONE[part.tone]}
              strokeDasharray={part.dash}
              strokeWidth={part.line}
              transform={part.scale ? `scale(${part.scale})` : undefined}
            />
          ))}
        </g>
      </defs>
      {art.stamps.map((s, i) => (
        <use
          href={`#${stampId}`}
          key={i}
          style={{ "--t": (i / art.stamps.length).toFixed(3) } as CSSProperties}
          transform={`translate(${s.x.toFixed(2)} ${s.y.toFixed(2)}) scale(${s.size.toFixed(2)})`}
        />
      ))}
    </svg>
  );
};
