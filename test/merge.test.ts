import { describe, it, expect } from "vitest";
import { merge } from "../src/merge";

describe("merge", () => {
  it("merges three sorted arrays into ascending order", () => {
    expect(merge([0, 3, 5], [1, 4, 6], [7, 2, 0])).toEqual([
      0, 0, 1, 2, 3, 4, 5, 6, 7,
    ]);
  });

  it("handles empty arrays", () => {
    expect(merge([], [], [])).toEqual([]);
    expect(merge([0, 2, 4], [], [])).toEqual([0, 2, 4]);
    expect(merge([], [1, 3], [])).toEqual([1, 3]);
    expect(merge([], [], [5, 2, 0])).toEqual([0, 2, 5]);
  });

  it("handles different lengths", () => {
    expect(merge([1], [2, 3, 4, 5], [10, 8, 6])).toEqual([
      1, 2, 3, 4, 5, 6, 8, 10,
    ]);
  });

  it("handles duplicate numbers", () => {
    expect(merge([1, 2, 2], [2, 3], [3, 2, 1])).toEqual([
      1, 1, 2, 2, 2, 2, 3, 3,
    ]);
  });

  it("does not mutate input arrays", () => {
    const c1 = [0, 3];
    const c2 = [1, 4];
    const c3 = [5, 2];
    merge(c1, c2, c3);
    expect(c1).toEqual([0, 3]);
    expect(c2).toEqual([1, 4]);
    expect(c3).toEqual([5, 2]);
  });
});
