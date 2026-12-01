import type { CSSProperties, ReactNode } from "react";

import { ExternalLink } from "@/components/external-link";
import { InstallCommand } from "@/components/install-command";
import { PENDING, PRODUCTS } from "@/lib/catalogue";
import type { Picture } from "@/lib/wall";
import { WALL } from "@/lib/wall";

// Where each pin sits, as a percentage of the column; repeats after the last.
const LAYOUT = [
  { span: 62, offset: 6 },
  { span: 78, offset: 0 },
  { span: 52, offset: 40 },
  { span: 70, offset: 8 },
  { span: 58, offset: 34 },
  { span: 56, offset: 4 },
  { span: 64, offset: 30 },
  { span: 70, offset: 24 },
] as const;

// A halftone in the palette's colours; the photo itself shows on hover.
const Photo = ({ picture, badge }: { picture: Picture; badge: string }) => (
  <div
    className="wall-halftone"
    style={
      {
        "--dots": `url("/wall/${picture.id}-dots.svg")`,
        "--ratio": `${picture.width} / ${picture.height}`,
      } as CSSProperties
    }
  >
    <img
      alt=""
      className="wall-photo"
      decoding="async"
      height={picture.height}
      loading="lazy"
      src={`/wall/${picture.id}.webp`}
      width={picture.width}
    />
    <span className="bg-foreground text-background absolute right-0 bottom-0 px-2.5 py-1.5 font-mono text-xs">
      {badge}
    </span>
  </div>
);

const Pin = ({
  id,
  badge,
  name,
  index,
  summary,
  href,
  children,
}: {
  id: string;
  badge: string;
  name: string;
  /** Position on the wall: picks the picture and the layout. */
  index: number;
  summary: string;
  href?: string;
  children: ReactNode;
}) => {
  // wall.test.ts keeps WALL longer than the catalogue.
  const picture = WALL[index] as Picture;
  const layout = LAYOUT[index % LAYOUT.length] as (typeof LAYOUT)[number];
  const external = href !== undefined && !href.startsWith("/");
  return (
    <article
      className="wall-pin group"
      id={id}
      style={
        {
          "--span": `${layout.span}%`,
          "--offset": `${layout.offset}%`,
        } as CSSProperties
      }
    >
      {/* The photo repeats the heading's link for pointer users; keyboard and screen readers get the heading. */}
      {href ? (
        <a
          aria-hidden="true"
          className="no-underline"
          href={href}
          rel={external ? "noopener noreferrer" : undefined}
          tabIndex={-1}
          target={external ? "_blank" : undefined}
        >
          <Photo badge={badge} picture={picture} />
        </a>
      ) : (
        <div aria-hidden="true">
          <Photo badge={badge} picture={picture} />
        </div>
      )}
      <div className="rule-b pt-4 pb-5">
        <h3 className="font-display text-2xl leading-none font-extrabold tracking-tight uppercase">
          <span className="sr-only">{badge}: </span>
          {href && external ? (
            <ExternalLink className="no-underline" href={href}>
              {name}
            </ExternalLink>
          ) : null}
          {href && !external ? (
            <a className="no-underline" href={href}>
              {name}
            </a>
          ) : null}
          {href ? null : name}
        </h3>
        <p className="mt-2 mb-4">{summary}</p>
        {children}
      </div>
    </article>
  );
};

export const Wall = () => (
  <div className="px-gutter pb-12">
    {PRODUCTS.map((p, i) => (
      <Pin
        badge={p.number}
        id={p.id}
        key={p.id}
        name={p.name}
        index={i}
        href={`/${p.id}/`}
        summary={p.summary}
      >
        <InstallCommand command={p.install} />
        <div className="label mt-3">
          {p.kind} · {p.version} · {p.license}
          {p.links.map((l) => (
            <span key={l.href}>
              {" · "}
              <ExternalLink href={l.href}>{l.label}</ExternalLink>
            </span>
          ))}
        </div>
      </Pin>
    ))}
    {PENDING.map((p, i) => (
      <Pin
        badge="Pending"
        href={`/${p.id}/`}
        id={p.id}
        key={p.id}
        name={p.name}
        index={PRODUCTS.length + i}
        summary={p.summary}
      >
        <div className="label">
          {p.kind}
          {p.docs ? (
            <>
              {" · "}
              <ExternalLink href={p.docs}>docs</ExternalLink>
            </>
          ) : null}
          {p.source ? (
            <>
              {" · "}
              <ExternalLink href={p.source}>source</ExternalLink>
            </>
          ) : null}
        </div>
      </Pin>
    ))}
  </div>
);
