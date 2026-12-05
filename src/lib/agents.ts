import { PENDING, PRODUCTS } from "@/lib/catalogue";
import { DESCRIPTION, NAME, SITE } from "@/lib/share";

export const llmsTxt = () =>
  [
    `# ${NAME}`,
    "",
    `> ${DESCRIPTION}`,
    "",
    "A small catalogue of open-source tools for working with agents. Each project publishes its own documentation; follow its llms.txt for the full corpus.",
    "",
    "## Catalogue",
    "",
    ...PRODUCTS.map((p) => {
      const refs = [
        p.llms && `llms.txt: ${p.llms}`,
        p.graph && `graph.json: ${p.graph}`,
        ...p.links.map((l) => `${l.label}: ${l.href}`),
        `install: \`${p.install}\``,
      ].filter(Boolean);
      return `- [${p.name}](${SITE}/${p.id}/): ${p.summary} (${p.number}, ${p.kind}, ${p.version}, ${p.license}; ${refs.join("; ")})`;
    }),
    "",
    "## In the works",
    "",
    ...PENDING.map((p) => {
      const refs = [
        p.docs && `docs: ${p.docs}`,
        p.source && `source: ${p.source}`,
      ].filter(Boolean);
      return `- [${p.name}](${SITE}/${p.id}/): ${p.summary} (${p.kind}${refs.length > 0 ? `; ${refs.join("; ")}` : ""})`;
    }),
    "",
    "## Contact",
    "",
    "- office@grosspoetry.systems",
    "- https://github.com/grosspoetrysystems",
    "",
    "## Machine-readable",
    "",
    `- Catalogue as JSON: ${SITE}/catalogue.json`,
    `- OpenAPI description: ${SITE}/openapi.json`,
    `- Writing: ${SITE}/writing/`,
    `- Writing (RSS): ${SITE}/writing/rss.xml`,
    `- Writing as a Markdown corpus: ${SITE}/corpus/corpus-llms.txt (manifest: ${SITE}/corpus/graph.json, archive: ${SITE}/corpus/corpus.zip)`,
    "",
  ].join("\n");

export const catalogueJson = () => ({
  name: NAME,
  url: SITE,
  products: PRODUCTS.map((p) => ({
    id: p.id,
    url: `${SITE}/${p.id}/`,
    number: p.number,
    name: p.name,
    kind: p.kind,
    summary: p.summary,
    version: p.version,
    license: p.license,
    install: p.install,
    links: Object.fromEntries(p.links.map((l) => [l.label, l.href])),
    llms: p.llms ?? null,
    graph: p.graph ?? null,
  })),
  pending: PENDING.map((p) => ({
    id: p.id,
    url: `${SITE}/${p.id}/`,
    name: p.name,
    kind: p.kind,
    summary: p.summary,
    docs: p.docs ?? null,
    source: p.source ?? null,
  })),
});

/** schema.org description of the studio and its catalogue. The publisher is the organisation, never a person. */
export const jsonLd = (dateModified: string) => {
  const org = {
    "@type": "Organization",
    "@id": `${SITE}/#org`,
    name: NAME,
    url: SITE,
    email: "office@grosspoetry.systems",
    sameAs: ["https://github.com/grosspoetrysystems"],
  };
  return {
    "@context": "https://schema.org",
    "@graph": [
      org,
      {
        "@type": "WebSite",
        "@id": `${SITE}/#site`,
        url: SITE,
        name: NAME,
        description: DESCRIPTION,
        image: `${SITE}/og/index.png`,
        publisher: { "@id": org["@id"] },
        dateModified,
      },
      {
        "@type": "ItemList",
        name: "Catalogue",
        itemListElement: PRODUCTS.map((p, i) => ({
          "@type": "ListItem",
          position: i + 1,
          item: {
            "@type": "SoftwareSourceCode",
            name: p.name,
            identifier: p.number,
            description: p.summary,
            codeRepository: p.links.find((l) => l.label === "source")?.href,
            url: `${SITE}/${p.id}/`,
            license: `https://spdx.org/licenses/${p.license}.html`,
            version: p.version.replace(/^v/u, ""),
            author: { "@id": org["@id"] },
          },
        })),
      },
    ],
  };
};
