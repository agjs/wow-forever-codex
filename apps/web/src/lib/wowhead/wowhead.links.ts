/** Every name a class guide links to Wowhead, built once per guide from @codex/guide-data. */
import { type ClassGuide, campLinks, professionLinks, type WowheadLinks } from "@codex/guide-data";
import { perGuide } from "../character/index.ts";
import { createLinker } from "./linkify.ts";

const ALWAYS_LINKED_TALENTS = new Set(["Lacerate", "Primal Bite"]);

/** Every name the guide links, and where to. Earlier sources win when two use the same name. */
export const linksFor = perGuide((guide: ClassGuide): WowheadLinks => {
  const links: Record<string, string> = { ...guide.extraLinks };
  for (const [name, spell] of Object.entries(guide.spells)) links[name] = `spell=${spell.spellId}`;
  for (const node of Object.values(guide.talentTree).flat())
    if (node.maxRank === 1 || ALWAYS_LINKED_TALENTS.has(node.name) || guide.talents[node.key])
      links[node.name] ??= `spell=${node.spellId}`;
  for (const extra of [professionLinks, guide.pvpLinks ?? {}, campLinks])
    for (const [name, path] of Object.entries(extra)) links[name] ??= path;
  for (const checkpoint of guide.checkpoints)
    for (const item of checkpoint.items)
      if (item.itemId && item.confidence !== "classic" && !/set$/i.test(item.name))
        links[item.name] = `item=${item.itemId}`;
  return links;
});

/** The linker that turns a class's guide text into Wowhead links. */
export const linkerFor = perGuide((guide: ClassGuide) => createLinker(linksFor(guide)));
