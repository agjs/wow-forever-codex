import { type ClassGuide, type ClassKey, classGuides, classKeys } from "@codex/guide-data";
import { classIcon } from "../lib/wowhead/wowhead.utils.ts";
import { SECTION_DEFS, type SectionGroup, type SectionText } from "./navigation.constants.ts";

export interface Section extends SectionText {
  readonly slug: string;
  readonly group: SectionGroup;
}

/** Joins the site base ("/wow-forever-codex") and a page path into a URL with a trailing slash. */
export function pageHref(base: string, path: string, hash?: string): string {
  const root = base.endsWith("/") ? base : `${base}/`;
  return `${root}${path ? `${path}/` : ""}${hash ? `#${hash}` : ""}`;
}

/** The address of a section under a class: "druid/talents", or "druid" for the class's home page. */
export const classPath = (character: ClassKey, slug: string): string => [character, slug].filter(Boolean).join("/");

/** The sections a class has, in sidebar order. */
export function sectionsFor(guide: ClassGuide): Section[] {
  return SECTION_DEFS.flatMap((def) => {
    if (def.classes && !def.classes.includes(guide.key)) return [];
    const text = def.text(guide);
    return text ? [{ slug: def.slug, group: def.group, ...text }] : [];
  });
}

export const sectionFor = (guide: ClassGuide, slug: string): Section | undefined =>
  sectionsFor(guide).find((section) => section.slug === slug);

/** Link to a section of a class, or to the class's home page when the class does not have the section. */
export function sectionOrHome(base: string, guide: ClassGuide, slug: string, hash?: string): string {
  return sectionFor(guide, slug)
    ? pageHref(base, classPath(guide.key, slug), hash)
    : pageHref(base, classPath(guide.key, ""));
}

/** One entry of the class switcher in the header. */
export interface SwitcherLink {
  readonly key: ClassKey;
  readonly className: string;
  readonly icon: string;
  readonly href: string;
  readonly current: boolean;
}

/** The class switcher: the same section for each class, or that class's home when it lacks the section. */
export function switcherLinks(
  base: string,
  current: ClassGuide,
  slug: string,
  guides: readonly ClassGuide[] = allGuides(),
): SwitcherLink[] {
  return guides.map((guide) => ({
    key: guide.key,
    className: guide.className,
    icon: classIcon(guide.className),
    href: guide.key === current.key ? pageHref(base, classPath(guide.key, slug)) : sectionOrHome(base, guide, slug),
    current: guide.key === current.key,
  }));
}

/** Every class guide, in the order the class picker shows them. */
export const allGuides = (): ClassGuide[] => classKeys.map((key) => classGuides[key]);

/** Static paths for a page that exists for some classes: one per class that has the section. */
export const pathsFor = (slug: string, guides: readonly ClassGuide[] = allGuides()) =>
  guides.filter((guide) => sectionFor(guide, slug)).map((guide) => ({ params: { character: guide.key } }));
