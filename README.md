# Forever Codex

A WoW: Forever guide for Horde characters, one class at a time, from level 10 to 60: where to quest, what to train,
which talent to take, every dungeon, the Horde dungeon quests for 50–60, gear, enchants, professions, Camps & Crates
and PvP. Pick your class at the top of the site; the addon picks it from the character you log in on.

Classes so far: Druid (Feral bear tank) and Warlock (Affliction, leveling).

- **Website:** https://agjs.github.io/wow-forever-codex/
- **In-game addon:** type `/codex`. Install or update it on Windows by pasting this into PowerShell:

  ```powershell
  irm https://agjs.github.io/wow-forever-codex/update.ps1 | iex
  ```

  Or download [ForeverCodex.zip](https://agjs.github.io/wow-forever-codex/ForeverCodex.zip) and unzip it into
  `World of Warcraft\_forever_\Interface\AddOns`.

## Development

```bash
nvm use && pnpm i
pnpm dev       # website at http://localhost:4321/wow-forever-codex/
pnpm verify    # typecheck, Biome, Vitest, addon tests (needs luajit)
pnpm build     # addon zip + static site in apps/web/dist
```

Pushing to `main` runs the same checks in GitHub Actions and publishes the site to GitHub Pages.

The website (Astro + React islands) and the addon (Lua) are both built from one typed data package,
`packages/guide-data`. See [AGENTS.md](./AGENTS.md) for the layout and code standards.

Fan-made reference. Not affiliated with Blizzard.
