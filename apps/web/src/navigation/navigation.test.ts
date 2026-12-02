import { type ClassGuide, classGuides } from "@codex/guide-data";
import { describe, expect, it } from "vitest";
import { fakeGuide } from "../testing/fakeGuide.ts";
import { SECTION_DEFS } from "./navigation.constants.ts";
import {
  classPath,
  pageHref,
  pathsFor,
  sectionFor,
  sectionOrHome,
  sectionsFor,
  switcherLinks,
} from "./navigation.utils.ts";

const BASE = "/wow-forever-codex";
const druid = classGuides.druid;
const slugsOf = (guide: ClassGuide) => sectionsFor(guide).map((s) => s.slug);

describe("page addresses", () => {
  it("builds URLs under the site base with a trailing slash", () => {
    expect(pageHref(BASE, "")).toBe("/wow-forever-codex/");
    expect(pageHref(`${BASE}/`, "druid/dungeons", "st")).toBe("/wow-forever-codex/druid/dungeons/#st");
  });

  it("puts every section under its class, and the home page at the class root", () => {
    expect(classPath("druid", "")).toBe("druid");
    expect(classPath("druid", "talents")).toBe("druid/talents");
  });

  it("has unique section slugs", () => {
    const slugs = SECTION_DEFS.map((def) => def.slug);
    expect(new Set(slugs).size).toBe(slugs.length);
  });
});

describe("sections of the druid", () => {
  it("has every page of the guide, in sidebar groups", () => {
    expect(slugsOf(druid)).toEqual([
      "",
      "road",
      "level-60",
      "dungeon-set",
      "dungeons",
      "dungeon-quests",
      "talents",
      "rotation",
      "trainer",
      "gear",
      "professions",
      "camps",
      "pvp",
      "setup",
      "deep-dive",
    ]);
  });

  it("titles the character group after the class", () => {
    expect(sectionFor(druid, "talents")?.group).toBe("Character");
  });

  it("titles the dungeon set page after the set", () => {
    expect(sectionFor(druid, "dungeon-set")?.title).toBe(druid.tierSet?.title);
  });

  it("describes pages with the class and its spec", () => {
    expect(sectionFor(druid, "")?.description).toContain("Druid (Bear tank)");
    expect(sectionFor(druid, "")?.heading).toBe("What to do at your level");
  });
});

describe("sections of a class with fewer pages", () => {
  const fake = fakeGuide({ className: "Fakeclass", specName: "Fake spec" });
  const { endgamePlan: _endgame, tierSet: _tierSet, pvp: _pvp, ...rest } = fake;
  const lean: ClassGuide = rest;

  it("leaves out the pages whose data the class does not have", () => {
    expect(slugsOf(lean)).not.toContain("level-60");
    expect(slugsOf(lean)).not.toContain("dungeon-set");
    expect(slugsOf(lean)).not.toContain("pvp");
    expect(slugsOf(lean)).toContain("talents");
  });

  it("names the character group with the class name, and the descriptions with its spec", () => {
    expect(sectionFor(lean, "talents")?.description).toContain("Fakeclass (Fake spec)");
  });

  it("builds static paths only for classes that have the page", () => {
    expect(pathsFor("pvp", [druid, lean])).toEqual([{ params: { character: "druid" } }]);
    expect(pathsFor("talents", [druid, lean])).toHaveLength(2);
  });

  it("links to the home page when the class lacks a section", () => {
    expect(sectionOrHome(BASE, lean, "pvp")).toBe("/wow-forever-codex/druid/");
    expect(sectionOrHome(BASE, druid, "pvp")).toBe("/wow-forever-codex/druid/pvp/");
  });
});

describe("class switcher", () => {
  it("links to the same section for every class and marks the current one", () => {
    const links = switcherLinks(BASE, druid, "talents", [druid]);
    expect(links).toEqual([
      {
        key: "druid",
        className: "Druid",
        icon: "classicon_druid",
        href: "/wow-forever-codex/druid/talents/",
        current: true,
      },
    ]);
  });
});

describe("deep dive", () => {
  it("is offered to every class that has deep-dive data", () => {
    const entry = SECTION_DEFS.find((def) => def.slug === "deep-dive");
    expect(entry?.classes).toBeUndefined();
    expect(sectionFor(classGuides.druid, "deep-dive")).toBeDefined();
    expect(sectionFor(classGuides.warlock, "deep-dive")).toBeDefined();
  });
});
