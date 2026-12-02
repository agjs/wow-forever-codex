import { describe, expect, it } from "vitest";
import { professions } from "./professions.data.ts";

describe("secondary profession data", () => {
  it.each([
    ["cooking", professions.cooking.ranks],
    ["fishing", professions.fishing.ranks],
  ])("%s ranks raise the cap in order up to 300", (_, ranks) => {
    const caps = ranks.map((r) => r.cap);
    expect([...caps].sort((a, b) => a - b)).toEqual(caps);
    expect(caps.at(-1)).toBe(300);
  });
});
