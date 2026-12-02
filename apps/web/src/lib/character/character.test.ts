// @vitest-environment jsdom
import { classGuides, classKeys } from "@codex/guide-data";
import { beforeEach, describe, expect, it, vi } from "vitest";
import { fakeGuide } from "../../testing/fakeGuide.ts";
import { isNumber } from "../storage/index.ts";
import { perCharacter } from "./character.store.ts";
import { characterOf, LEGACY_CHARACTER, perGuide, scopedKey } from "./character.utils.ts";

beforeEach(() => localStorage.clear());

describe("scopedKey", () => {
  it("keeps the original site's keys for the druid", () => {
    expect(LEGACY_CHARACTER).toBe("druid");
    expect(scopedKey("druid", "level")).toBe("level");
    expect(scopedKey("druid", "skill:lw")).toBe("skill:lw");
  });

  it("prefixes every other class with its name", () => {
    expect(scopedKey("warlock", "level")).toBe("warlock:level");
  });
});

describe("characterOf", () => {
  it("accepts the classes the site has and rejects anything else", () => {
    for (const key of classKeys) expect(characterOf(key)).toBe(key);
    expect(() => characterOf("nope")).toThrow();
    expect(() => characterOf(undefined)).toThrow();
  });
});

describe("perCharacter", () => {
  it("saves the druid's value under the original key", () => {
    const level = perCharacter("level", 10, isNumber);
    level("druid").set(42);
    expect(localStorage.getItem("btc:level")).toBe("42");
    expect(level("druid").get()).toBe(42);
  });

  it("returns the same store for the same class", () => {
    const level = perCharacter("level", 10, isNumber);
    expect(level("druid")).toBe(level("druid"));
  });
});

describe("perGuide", () => {
  it("builds once per guide and keeps the result of each guide apart", () => {
    const build = vi.fn((guide: { readonly className: string }) => `${guide.className}!`);
    const memo = perGuide(build);
    const druid = classGuides.druid;
    const fake = fakeGuide();
    expect(memo(druid)).toBe(memo(druid));
    expect(memo(fake)).toBe("Fakeclass!");
    expect(build).toHaveBeenCalledTimes(2);
  });
});
