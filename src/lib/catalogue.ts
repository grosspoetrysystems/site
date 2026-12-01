/** A photo from the wall, shown as a halftone and assigned to one project. Placement is a percentage of the column. */
export interface Picture {
  /** File in public/wall, without extension. */
  slug: string;
  /** Its Wikimedia Commons file name. */
  title: string;
  /** Commons file page: author and licence (all CC0 or public domain). */
  source: string;
  width: number;
  height: number;
  span: number;
  offset: number;
}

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
  picture: Picture;
  summary: string;
  version: string;
}

export interface PendingProduct {
  /** Its Poolboy docs site, once that lands ahead of a release. Linked beside source; only released products get a page. */
  docs?: string;
  id: string;
  kind: string;
  name: string;
  picture: Picture;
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
    kind: "Docs",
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
    picture: {
      slug: "mirror-basin",
      title: "20180920Spiegelbassin Schwetzingen12.jpg",
      source:
        "https://commons.wikimedia.org/wiki/File:20180920Spiegelbassin_Schwetzingen12.jpg",
      width: 1200,
      height: 900,
      span: 62,
      offset: 6,
    },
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
    picture: {
      slug: "hedge-doorway",
      title:
        "Marblehead Massachusetts house with hedge doorway on peninsula.JPG",
      source:
        "https://commons.wikimedia.org/wiki/File:Marblehead_Massachusetts_house_with_hedge_doorway_on_peninsula.JPG",
      width: 1200,
      height: 695,
      span: 78,
      offset: 0,
    },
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
    picture: {
      slug: "narrow-lane",
      title: "Schmale Gasse im Wohngebiet.jpg",
      source:
        "https://commons.wikimedia.org/wiki/File:Schmale_Gasse_im_Wohngebiet.jpg",
      width: 1200,
      height: 1546,
      span: 52,
      offset: 40,
    },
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
    picture: {
      slug: "cloud-shrubs",
      title: "Topiary London02.JPG",
      source: "https://commons.wikimedia.org/wiki/File:Topiary_London02.JPG",
      width: 1200,
      height: 796,
      span: 70,
      offset: 8,
    },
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
    picture: {
      slug: "hollow-hedge",
      title: "Thuja220118.jpg",
      source: "https://commons.wikimedia.org/wiki/File:Thuja220118.jpg",
      width: 1200,
      height: 1432,
      span: 58,
      offset: 34,
    },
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
    picture: {
      slug: "hedge-waves",
      title: "Tasmazia and Lower Crackpot.jpg",
      source:
        "https://commons.wikimedia.org/wiki/File:Tasmazia_and_Lower_Crackpot.jpg",
      width: 1200,
      height: 900,
      span: 56,
      offset: 4,
    },
  },
  {
    id: "dummy",
    kind: "Secrets",
    name: "Dummy",
    summary:
      "Your .env holds pointers instead of secrets. Plaintext exists only at the point of use, inside a governed execution sandbox.",
    picture: {
      slug: "hedge-dog",
      title: "كلاب في التجمع الأول 22.jpg",
      source:
        "https://commons.wikimedia.org/wiki/File:%D9%83%D9%84%D8%A7%D8%A8_%D9%81%D9%8A_%D8%A7%D9%84%D8%AA%D8%AC%D9%85%D8%B9_%D8%A7%D9%84%D8%A3%D9%88%D9%84_22.jpg",
      width: 1200,
      height: 720,
      span: 64,
      offset: 30,
    },
  },
  {
    id: "steel-cars",
    kind: "Harness",
    name: "Steel Cars",
    summary: "A composable single-agent runtime. Unpainted on purpose.",
    picture: {
      slug: "box-cubes",
      title: "GOCZAŁKOWICE ZDRÓJ, AB. 073.JPG",
      source:
        "https://commons.wikimedia.org/wiki/File:GOCZA%C5%81KOWICE_ZDR%C3%93J,_AB._073.JPG",
      width: 1067,
      height: 800,
      span: 70,
      offset: 24,
    },
  },
];
