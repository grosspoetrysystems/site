export interface Product {
  id: string;
  /** The project's own Poolboy corpus manifest, when it publishes one. */
  graph?: string;
  install: string;
  kind: string;
  license: string;
  links: readonly { label: string; href: string }[];
  llms?: string;
  name: string;
  number: string;
  summary: string;
  version: string;
}

export interface PendingProduct {
  /** Its Poolboy docs site, once that lands ahead of a release. Linked beside source; only released products get a page. */
  docs?: string;
  id: string;
  kind: string;
  name: string;
  source?: string;
  summary: string;
}

const repo = (name: string) => `https://github.com/grosspoetrysystems/${name}`;
/** Where Poolboy publishes a project's docs by default (GitHub Pages). */
export const pages = (name: string) =>
  `https://grosspoetrysystems.github.io/${name}/`;

// Released and public. Versions and install commands match the published npm packages.
export const PRODUCTS: readonly Product[] = [
  {
    id: "poolboy",
    number: "GPS-0001",
    kind: "Documentation",
    name: "Poolboy",
    summary:
      "Maintain software documentation as portable Markdown, then compile it into a static corpus agents can query.",
    install: "npm install --global @grosspoetrysystems/poolboy",
    version: "v0.5.0",
    license: "GPL-3.0-only",
    links: [
      { label: "docs", href: "https://poolboy.sh/docs/" },
      { label: "source", href: repo("poolboy") },
    ],
    llms: "https://poolboy.sh/docs/llms.txt",
    graph: "https://poolboy.sh/docs/graph.json",
  },
  {
    id: "helicopter",
    number: "GPS-0002",
    kind: "Governance",
    name: "Helicopter",
    summary:
      "Intake for human, AI-assisted, and agent-authored contributions: PR contracts, trusted-base checks, a turn queue, and a human who merges.",
    install: "npx skills add grosspoetrysystems/helicopter",
    version: "v0.2.0",
    license: "MIT",
    links: [
      { label: "docs", href: pages("helicopter") },
      { label: "source", href: repo("helicopter") },
    ],
    llms: `${pages("helicopter")}llms.txt`,
    graph: `${pages("helicopter")}graph.json`,
  },
  {
    id: "vernacular",
    number: "GPS-0003",
    kind: "Workspace",
    name: "Vernacular",
    summary:
      "A private working space beside every repository, so durable agent work never pollutes a commit.",
    install: "npm install --global @grosspoetrysystems/vernacular",
    version: "v0.3.0",
    license: "MIT",
    links: [{ label: "source", href: repo("vernacular") }],
  },
  {
    id: "oompf",
    number: "GPS-0004",
    kind: "Profiles",
    name: "OOMPF",
    summary:
      "Share, inspect, and install reproducible OMP agent profiles. Your YAML stays in your Gist.",
    install: "npm install --global @grosspoetrysystems/oompf",
    version: "v0.4.1",
    license: "MIT",
    links: [
      { label: "docs", href: "https://oompf.run/docs" },
      { label: "source", href: repo("oompf") },
    ],
    llms: "https://oompf.run/llms.txt",
  },
  {
    id: "crooked-pattern",
    number: "GPS-0005",
    kind: "Readiness",
    name: "Crooked Pattern",
    summary:
      "A deterministic, evidence-backed score for how ready a repository or website is for agents.",
    install:
      "npx @grosspoetrysystems/crooked-pattern scan --url https://your-site.com",
    version: "v0.1.2",
    license: "MIT",
    links: [
      { label: "docs", href: pages("crooked-pattern") },
      { label: "source", href: repo("crooked-pattern") },
    ],
    llms: `${pages("crooked-pattern")}llms.txt`,
    graph: `${pages("crooked-pattern")}graph.json`,
  },
];

export const PENDING: readonly PendingProduct[] = [
  {
    id: "sea-noise",
    kind: "Memory",
    name: "Sea Noise",
    summary:
      "A personal cognition layer on a Markdown vault. Local-first, with an audience of one.",
    source: repo("sea-noise"),
  },
  {
    id: "dummy",
    kind: "Secrets",
    name: "Dummy",
    summary:
      "Your .env holds pointers instead of secrets. Plaintext exists only at the point of use, inside a governed execution sandbox.",
  },
  {
    id: "steel-cars",
    kind: "Harness",
    name: "Steel Cars",
    summary: "A composable single-agent runtime. Unpainted on purpose.",
  },
];
