import { existsSync } from "node:fs";

import { describe, expect, it } from "vitest";

import { PENDING, PRODUCTS } from "./catalogue";
import { WALL } from "./wall";

describe("wall", () => {
  const used = WALL.slice(0, PRODUCTS.length + PENDING.length);

  it("has a picture for every project", () => {
    expect(used).toHaveLength(PRODUCTS.length + PENDING.length);
  });

  it("ships the files for every picture in use", () => {
    const missing = used.flatMap(({ id }) =>
      [`${id}.webp`, `${id}-dots.svg`].filter(
        (f) => !existsSync(`pages/public/wall/${f}`)
      )
    );
    // Copy them from the hedge-halftones workspace (site-wall/).
    expect(missing).toStrictEqual([]);
  });

  it("has unique ids", () => {
    expect(new Set(WALL.map((p) => p.id)).size).toBe(WALL.length);
  });
});
