import { cleanup, renderHook } from "@testing-library/react";
import { afterEach, expect, it } from "vitest";

import { useWindowGeometry } from "./useWindowGeometry";

afterEach(cleanup);

it("fits a shrinking desktop and restores the saved window when space returns", () => {
  const desktop = { width: 1024, height: 768 };
  const { result, rerender } = renderHook(
    (bounds) =>
      useWindowGeometry({
        width: 520,
        height: 500,
        minimized: false,
        maximized: false,
        bounds,
      }),
    { initialProps: desktop },
  );
  const original = result.current.geometry;
  rerender({ width: 360, height: 480 });
  expect(result.current.geometry).toEqual({
    x: 8,
    y: 8,
    width: 344,
    height: 424,
  });
  rerender(desktop);
  expect(result.current.geometry).toEqual(original);
});
