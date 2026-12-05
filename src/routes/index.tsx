import { createFileRoute } from "@tanstack/react-router";
import type { ReactNode } from "react";

import { ExternalLink } from "@/components/external-link";
import { FloatingMark } from "@/components/floating-mark";
import { Mark } from "@/components/mark";
import { MobileIndex } from "@/components/mobile-index";
import { PalettePicker } from "@/components/palette-picker";
import { SiteIndex } from "@/components/site-index";
import { Wall } from "@/components/wall";
import { routeHead, TAGLINE } from "@/lib/share";

const Section = ({
  id,
  title,
  children,
}: {
  id: string;
  title: string;
  children: ReactNode;
}) => (
  <section className="rule-t overflow-x-clip" id={id}>
    <h2 className="font-display px-gutter pt-12 pb-6 text-2xl leading-none font-extrabold tracking-tight uppercase">
      {title}
    </h2>
    {children}
  </section>
);

// The mark's circle, line and triangle, drawn as an arrow; ink follows the link's hover inversion.
const ArrowStamp = () => (
  <svg
    aria-hidden="true"
    className="inline-block h-[0.55em] w-auto align-baseline"
    fill="currentColor"
    viewBox="0 0 140 60"
  >
    <circle cx="16" cy="30" r="13" />
    <line
      stroke="currentColor"
      strokeLinecap="round"
      strokeWidth="5"
      x1="16"
      x2="112"
      y1="30"
      y2="30"
    />
    <path d="M 104,9 L 136,30 L 104,51 Z" strokeLinejoin="round" />
  </svg>
);

const Home = () => (
  <>
    {/* The wall comes first in tab order; this lets keyboard users jump past it. Desktop only:
        phones reach the index through the header's Index button. */}
    <a
      className="bg-foreground text-background font-display sr-only z-50 no-underline focus:not-sr-only focus:fixed focus:top-4 focus:left-(--gutter) focus:px-3 focus:py-2 max-md:hidden"
      href="#index"
    >
      Skip to index
    </a>
    <MobileIndex />
    <FloatingMark />
    <div className="flex flex-col md:flex-row md:items-start">
      <main className="min-w-0 flex-1">
        <header>
          <div className="px-gutter flex items-end justify-between gap-8 pt-8 pb-6">
            <h1
              className="font-display text-masthead leading-masthead tracking-masthead font-black uppercase"
              id="masthead"
            >
              Gross
              <br />
              Poetry
              <br />
              Systems
            </h1>
            <Mark className="hidden size-45 flex-none xl:block" />
          </div>
          <hr className="rule-t m-0 border-0" />
          <div className="text-lede px-gutter flex max-w-prose flex-col gap-8 py-8 leading-snug">
            <p className="m-0">{TAGLINE}</p>
            <p className="m-0">
              A small catalogue of open-source tools for working with agents.
              Tools building tools, each one built and maintained with the
              others.
            </p>
          </div>
        </header>

        <Section id="catalogue" title="Catalogue">
          <Wall />
        </Section>

        <Section id="contact" title="Contact">
          <a
            className="font-display text-contact tracking-contact hover:bg-foreground hover:text-background mx-gutter mb-12 inline-block font-black no-underline"
            href="mailto:office@grosspoetry.systems"
          >
            Write to us <ArrowStamp />
          </a>
        </Section>

        <footer className="rule-t px-gutter flex flex-col items-start gap-1 pt-6 pb-20 text-sm">
          <span>grosspoetry.systems</span>
          <ExternalLink href="https://github.com/grosspoetrysystems">
            github.com/grosspoetrysystems
          </ExternalLink>
          <span>Profoundly unfashionable since 2026</span>
        </footer>
      </main>

      <aside
        className="rule-l sticky top-0 hidden h-screen w-75 flex-col pt-8 outline-none md:flex"
        id="index"
        // Focusable from the skip link only, so Safari moves focus here too.
        tabIndex={-1}
      >
        <SiteIndex />
      </aside>
    </div>
    <div className="left-gutter bg-background fixed bottom-5.25 z-50 rounded-full p-1">
      <PalettePicker />
    </div>
  </>
);

export const Route = createFileRoute("/")({
  head: () => routeHead({ path: "/", image: "/og/index.png" }),
  component: Home,
});
