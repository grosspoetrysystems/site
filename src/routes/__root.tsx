/// <reference types="vite/client" />
import {
  createRootRoute,
  HeadContent,
  Outlet,
  Scripts,
} from "@tanstack/react-router";
import type { ReactNode } from "react";

import { MarkSprite } from "@/components/mark";
import { jsonLd } from "@/lib/agents";
import {
  DEFAULT_PALETTE,
  GROUNDS,
  PALETTE_STORAGE_KEY,
  PALETTES,
} from "@/lib/palette";
import { SCROLLBAR_SCRIPT } from "@/lib/scrollbar";

import appCss from "@/styles.css?url";

// Prerendered at build, so this is the date the deployed page was last generated.
const BUILT = new Date().toISOString().slice(0, 10);

// Before first paint: hide the native scrollbar for the drawn one (src/lib/scrollbar.ts), and apply a
// saved palette so returning visitors don't see a flash of cobalt. The script adds theme-color itself:
// left to the router's head, hydration would add a second, cobalt one beside the restored palette's.
const RESTORE_PALETTE = `document.documentElement.dataset.scrollbar="";var g=${JSON.stringify(GROUNDS)},p=${JSON.stringify(DEFAULT_PALETTE)};try{var s=localStorage.getItem(${JSON.stringify(PALETTE_STORAGE_KEY)});if(${JSON.stringify(PALETTES)}.indexOf(s)>-1){p=s;document.documentElement.dataset.palette=s}}catch(e){}var m=document.createElement("meta");m.name="theme-color";m.content=g[p];document.head.append(m)`;

const RootDocument = ({ children }: { children: ReactNode }) => (
  // The head script sets data-palette and data-scrollbar before React hydrates.
  <html lang="en" suppressHydrationWarning>
    <head>
      <HeadContent />
    </head>
    <body>
      <MarkSprite />
      {children}
      {/* The inline script draws the bar as the page parses, before hydration; React leaves both alone. */}
      <div
        aria-hidden="true"
        className="page-scrollbar"
        hidden
        id="page-scrollbar"
        suppressHydrationWarning
      />
      <script
        // Server and client builds stringify the function differently; the server copy already ran.
        suppressHydrationWarning
        // eslint-disable-next-line react/no-danger -- our own constant, not user input.
        dangerouslySetInnerHTML={{ __html: SCROLLBAR_SCRIPT }}
      />
      <Scripts />
    </body>
  </html>
);

export const Route = createRootRoute({
  head: () => ({
    meta: [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1" },
    ],
    links: [
      { rel: "icon", href: "/favicon.svg", type: "image/svg+xml" },
      { rel: "stylesheet", href: appCss },
    ],
    scripts: [
      { children: RESTORE_PALETTE },
      { type: "application/ld+json", children: JSON.stringify(jsonLd(BUILT)) },
    ],
  }),
  component: () => <Outlet />,
  shellComponent: RootDocument,
});
