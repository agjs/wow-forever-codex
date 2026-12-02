## AI Assistant Instructions

You are an expert TypeScript and Lua developer working on **Forever Codex**: a WoW: Forever guide for Horde
characters, one guide per class (the first was a Feral Druid bear tank), published as a website
(https://agjs.github.io/wow-forever-codex/) and as an in-game addon. Both are built from one typed data package.

## Quick reference

| Topic        | Guidance                                                                                     |
| ------------ | -------------------------------------------------------------------------------------------- |
| Runtime      | Node **26.4** (`.nvmrc`), pnpm **10** workspaces                                             |
| Install      | `nvm use && pnpm i`                                                                          |
| Dev          | `pnpm dev` (website)                                                                         |
| Verify       | `pnpm verify` (typecheck, Biome, Vitest, Lua tests). Run before every push                   |
| Typecheck    | `pnpm typecheck` (TypeScript **7**, `tsc -b` over project references)                        |
| Lint/format  | `pnpm check` / `pnpm format` (Biome; ESLint's TypeScript parser doesn't support TS 7)         |
| Addon        | `pnpm build:addon`, `pnpm test:addon`. Details: [apps/addon/AGENTS.md](./apps/addon/AGENTS.md) |
| Deploy       | Push to `main`; GitHub Actions builds the site and publishes it to GitHub Pages               |

## Repository layout

```
apps/
  web/            Astro 7 site, React 19 islands, Tailwind 4: one static page per class and section (SEO)
  addon/          ForeverCodex WoW addon (Lua 5.1) + its LuaJIT test runner and WoW mock
packages/
  guide-data/     ALL guide content as typed data, one folder per domain
tools/
  build-addon/    guide-data -> addon Lua data files, release zip, addon-version.txt, update.ps1
  updater/        update.ps1: Windows updater (installs and keeps the addon current)
```

## Guide data (`packages/guide-data`)

The single source of truth. The website and the addon must never hold their own copy of guide content.

```
src/<domain>/            # one folder per domain: talents, combat, trainer, gear, dungeons, leveling, ...
├── <domain>.types.ts    # interfaces for it
├── <domain>.data.ts     # the content, ONLY when it is the same for every character (dungeons, route, camps, ...)
├── <domain>.test.ts     # integrity rules for that shared content (route has no gaps, ...)
└── index.ts             # public exports
src/classes/
├── classes.types.ts     # ClassKey and ClassGuide: everything the codex says about one class
├── classes.data.ts      # classGuides, classKeys, DEFAULT_CLASS
├── classes.test.ts      # integrity rules run for EVERY class (talent trees valid, rotation spells exist, ...)
└── <class>/             # one folder per class: <domain>.data.ts files and an index.ts that builds its ClassGuide
src/common/              # shared types: LevelRange, Source, TitledText, QuestRef, Reagent, Origin
```

**General or class-specific?** Content that reads the same for every character is exported on its own (dungeons,
dungeon quests, the shared leveling route, camps, Cooking, Fishing, the shared part of Gold). Everything else belongs
to a class guide. Shared text names no class, race, role or ability: where a shared item has a class part (tank advice,
the druid's dungeon notes, a route step's class notes, a food for one role), the class part lives in its class guide.
Every class has a `role` ("tank", "damage" or "healer"), and advice for one role is shown only to that role. To add a
class: add its key to `ClassKey`, create `src/classes/<class>/`, and list it in `classes.data.ts`. Parts a new class
does not have yet (level 60 plan, dungeon set, PvP, second spec) are optional; the site and the addon hide them.

**Rules**

- Every fact must be checked against Wowhead's WoW: Forever database or an in-game source. No "unverified"
  filler: leave a fact out rather than hedge it.
- Add an integrity test when a rule can be checked mechanically.
- Field names are descriptive camelCase (`requiredLevel`, not `req`). Level ranges are `LevelRange`, never strings.
- Shared text is checked for class words (druid ability names, "bear", class-only races and zones) by the dungeon,
  leveling and profession tests. A new shared sentence that names one of them fails the build.

## Website (`apps/web`)

- One Astro page per class and section in `src/pages/[character]`, all inside `src/layouts/GuideLayout.astro`.
  Sections are listed once in `src/navigation/navigation.constants.ts` (sidebar, titles, SEO descriptions, and which
  classes have them). The class picker in the header links to the same section for another class.
- Components never import class data directly: they read the current class's guide from the character context
  (`lib/character`), so the same component serves every class.
- Advice for one role (tank notes on dungeon bosses, foods for a role) is filtered by `guide.role`: use
  `classDungeonGuide` (guide-data) for dungeon text, and filter by role in the component for the rest.
- Anything that depends on the player's level is a React island (`client:load`). Islands render on the server at
  level 10 so every page's full content is in the HTML for search engines, then switch to the saved level.
- Browser state goes through `lib/storage` and is saved per character. The druid keeps the original site's `btc:`
  keys (so saved levels, ticks and quest statuses carry over); other classes use `btc:<class>:<key>`.
- The Deep dive page shows only the blocks its class has in `ClassGuide.deepDive` (bear math is the Feral druid's; the Warlock has the mechanics and rotation).
- Guide text renders through `<Rich>`, which links spell, item, NPC and quest names to Wowhead (`lib/wowhead`).
- `src/styles/guide.css` is the site's design (ported from the first version). Tailwind utilities are available, its
  base reset is not loaded.

## Code standards

1. **Type safety:** strict TS (`noUncheckedIndexedAccess`, `exactOptionalPropertyTypes`); no `any`, no casts.
2. **Modules:** a folder per feature or component with `.types.ts`, `.utils.ts` (pure, tested), `.hooks.ts`
   (React state), `.constants.ts` and an `index.ts` for public exports only.
3. **Imports:** explicit `.ts` extensions (Node runs TypeScript directly); `import type` for types.
4. **Dependencies:** exact versions only: `pnpm add -E <pkg>@<version>`. Check that a release is compatible
   with TS 7, Vite 8 and Node 26 before adding it.
5. **Tests:** Vitest, co-located as `*.test.ts(x)`. Test behavior, not implementation details.
6. **UI copy:** sentence case, plain full sentences, explain every name (what it is, where, when). Link items,
   NPCs, quests and spells to Wowhead. Hide content the player has already passed.
