import { classGuides } from "@codex/guide-data";
import { describe, expect, it } from "vitest";
import { fakeGuide } from "../../testing/fakeGuide.ts";
import { createLinker, linkify } from "./linkify.ts";
import { linkerFor, linksFor } from "./wowhead.links.ts";

const linker = createLinker({ "Bear Form": "spell=5487", "Dire Bear Form": "spell=9634", Maul: "spell=9881" });

describe("linkify", () => {
  it("links the longest matching name", () => {
    expect(linkify("Shift to Dire Bear Form.", linker)).toEqual([
      { text: "Shift to " },
      { text: "Dire Bear Form", path: "spell=9634" },
      { text: "." },
    ]);
  });

  it("links only the first mention and only whole words", () => {
    const parts = linkify("Maul, then Maul again. Mauler is not a spell.", linker);
    expect(parts.filter((p) => p.path)).toEqual([{ text: "Maul", path: "spell=9881" }]);
    expect(parts.map((p) => p.text).join("")).toBe("Maul, then Maul again. Mauler is not a spell.");
  });

  it("returns the text unchanged when nothing matches", () => {
    expect(linkify("Nothing here", linker)).toEqual([{ text: "Nothing here" }]);
  });
});

describe("guide links", () => {
  const druid = classGuides.druid;

  it("cover rotation spells, talents and extra items of the guide", () => {
    const links = linksFor(druid);
    expect(links.Maul).toBe("spell=9881");
    expect(links["Primal Bite"]).toMatch(/^spell=/);
    expect(links["Wolfshead Helm"]).toBe("item=8345");
  });

  it("are built once per guide", () => {
    expect(linksFor(druid)).toBe(linksFor(druid));
    expect(linkerFor(druid)).toBe(linkerFor(druid));
  });

  it("are not shared between guides", () => {
    const fake = fakeGuide({ spells: {}, extraLinks: { Zap: "spell=1" } });
    expect(linksFor(fake).Maul).toBeUndefined();
    expect(linksFor(fake).Zap).toBe("spell=1");
    expect(linkerFor(fake)).not.toBe(linkerFor(druid));
  });
});
