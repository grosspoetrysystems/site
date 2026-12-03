import { describe, expect, it } from "vitest";

import { artworkFor, FAMILIES, samplePath, STYLES } from "./art";

describe("art", () => {
  it("is the same for the same id", () => {
    expect(artworkFor("poolboy")).toStrictEqual(artworkFor("poolboy"));
  });

  it("differs between ids", () => {
    expect(artworkFor("poolboy")).not.toStrictEqual(artworkFor("oompf"));
  });

  it("builds clean stamp paths for every family", () => {
    const seen = new Set<string>();
    for (let i = 0; i < 200; i += 1) {
      const art = artworkFor(`project-${i}`);
      seen.add(art.family);
      expect(art.stamp.map((p) => p.d).join("")).not.toMatch(/NaN|undefined/u);
    }
    expect(seen.size).toBe(FAMILIES.length);
  });

  it("spaces samples equally along every style", () => {
    for (const style of STYLES) {
      const pts = samplePath(42, style, 0.45, 100);
      const gaps = pts
        .slice(1)
        .map((p, i) =>
          Math.hypot(
            p.x - (pts[i] as { x: number }).x,
            p.y - (pts[i] as { y: number }).y
          )
        );
      // Chords shorten on tight curves, so allow slack; a bunched sampler would be far off.
      expect(Math.max(...gaps)).toBeLessThan(Math.min(...gaps) * 6 + 1);
    }
  });
});
