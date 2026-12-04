import { describe, expect, it } from "vitest";

import { SCROLLBAR_SCRIPT, thumbGeometry } from "./scrollbar";

describe(thumbGeometry, () => {
  it("sizes the thumb to the visible share and runs it from top to bottom", () => {
    expect(thumbGeometry(1000, 4000, 0)).toStrictEqual({
      height: 250,
      top: 0,
      scrollable: true,
    });
    expect(thumbGeometry(1000, 4000, 3000).top).toBe(750);
  });

  it("keeps a grabbable thumb on very long pages", () => {
    const { height, top } = thumbGeometry(1000, 1_000_000, 999_000);
    expect(height).toBe(40);
    expect(top).toBe(960);
  });

  it("hides when the page fits", () => {
    expect(thumbGeometry(1000, 1000, 0)).toStrictEqual({
      height: 1000,
      top: 0,
      scrollable: false,
    });
  });
});

// eslint-disable-next-line func-style -- a constructor stub for `new ResizeObserver()`.
function ResizeObserver() {
  return { observe: () => null };
}

describe("the inlined bar script", () => {
  it("runs standalone, with nothing from module scope", () => {
    const thumb = {
      dataset: {} as Record<string, string>,
      hidden: true,
      isConnected: true,
      style: { height: "", transform: "" },
      addEventListener: () => null,
    };
    const document = {
      documentElement: { clientHeight: 1000, scrollHeight: 4000, scrollTop: 0 },
      getElementById: () => thumb,
      body: {},
    };
    const window = { addEventListener: () => null };
    // eslint-disable-next-line no-new-func -- the point is to run the string as the page will.
    new Function("document", "window", "ResizeObserver", SCROLLBAR_SCRIPT)(
      document,
      window,
      ResizeObserver
    );
    expect(thumb.style.height).toBe("250px");
    expect(thumb.hidden).toBeFalsy();
  });
});
