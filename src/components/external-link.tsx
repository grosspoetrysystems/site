import type { ReactNode } from "react";

const LINK =
  "border-current border-b no-underline hover:bg-foreground hover:text-background";

export const ExternalLink = ({
  href,
  className = LINK,
  children,
}: {
  href: string;
  className?: string;
  children: ReactNode;
}) => (
  <a
    className={className}
    href={href}
    rel="noopener noreferrer"
    target="_blank"
  >
    {children}
    {/* U+FE0E forces text presentation; iOS otherwise draws the arrow as an emoji */}
    <span aria-hidden="true">{" \u2197\uFE0E"}</span>
    <span className="sr-only"> (opens in a new tab)</span>
  </a>
);
