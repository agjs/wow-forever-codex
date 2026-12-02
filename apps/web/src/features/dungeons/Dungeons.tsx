import { type ClassDungeonGuide, classDungeonGuide, type Dungeon } from "@codex/guide-data";
import { useEffect, useState } from "react";
import { Rich } from "../../components/Rich/index.ts";
import { useGuide, withCharacter } from "../../lib/character/index.ts";
import { formatRange, useLevel } from "../../lib/level/index.ts";
import { useWowheadRefresh } from "../../lib/wowhead/index.ts";
import { byStartLevel, dungeonsForLevel, isNewInForever } from "./dungeons.utils.ts";

const ALL = byStartLevel();

function RichList({ items, className }: { readonly items: readonly string[]; readonly className: string }) {
  return (
    <ul className={className}>
      {items.map((item) => (
        <li key={item}>
          <Rich text={item} />
        </li>
      ))}
    </ul>
  );
}

function DungeonView({
  dungeon,
  view,
  fits,
}: {
  readonly dungeon: Dungeon;
  readonly view: ClassDungeonGuide;
  readonly fits: boolean;
}) {
  const tankBosses = view.bosses.flatMap((boss) => (boss.tank ? [{ name: boss.name, tank: boss.tank }] : []));
  return (
    <article className="dview">
      <header>
        <div>
          <h3>{dungeon.name}</h3>
          <span>
            {dungeon.where} · level {formatRange(dungeon.levels)}
          </span>
        </div>
        {fits && <span className="now-pill">YOUR LEVEL</span>}
      </header>
      {dungeon.foreverNote && (
        <p className="fnote">
          <span className="tag v">Forever</span> <Rich text={dungeon.foreverNote} />
        </p>
      )}
      {dungeon.questNotes.length > 0 && (
        <>
          <h4>Pick up before you go</h4>
          <RichList items={dungeon.questNotes} className="dq" />
        </>
      )}
      {view.route.length > 0 && (
        <>
          <h4>Route</h4>
          <ol className="droute">
            {view.route.map((step) => (
              <li key={step}>
                <Rich text={step} />
              </li>
            ))}
          </ol>
        </>
      )}
      {view.bosses.length > 0 && (
        <>
          <h4>Bosses</h4>
          <div className="dbosses">
            {view.bosses.map((boss, index) => (
              <div key={boss.name} className="boss">
                <div className="bn">
                  <i>{index + 1}</i>
                  <b>{boss.name}</b>
                </div>
                {boss.abilities.length > 0 && (
                  <div className="abl">
                    {boss.abilities.map((ability) => (
                      <span key={ability}>
                        <Rich text={ability} />
                      </span>
                    ))}
                  </div>
                )}
              </div>
            ))}
          </div>
        </>
      )}
      {tankBosses.length > 0 && (
        <>
          <h4>If you are the tank</h4>
          <div className="dbosses">
            {tankBosses.map((boss) => (
              <div key={boss.name} className="boss">
                <div className="bn">
                  <b>{boss.name}</b>
                </div>
                <p>
                  <Rich text={boss.tank} />
                </p>
              </div>
            ))}
          </div>
        </>
      )}
      {view.dangers.length > 0 && (
        <>
          <h4>Watch out</h4>
          <RichList items={view.dangers} className="dtips" />
        </>
      )}
      {dungeon.loot && dungeon.loot.length > 0 && (
        <>
          <h4>Notable loot</h4>
          <RichList items={dungeon.loot} className="dq" />
        </>
      )}
      {dungeon.confidence === "low" && (
        <p className="small muted" style={{ marginTop: 16 }}>
          Early Forever data with few sources, so double-check in game.
        </p>
      )}
    </article>
  );
}

/** Dungeon list (outleveled ones hidden) and the selected dungeon's cheat sheet. Open one with #key. */
function DungeonsPage() {
  const guide = useGuide();
  const [level] = useLevel();
  const [selected, setSelected] = useState<string | undefined>();
  useEffect(() => {
    const fromHash = decodeURIComponent(location.hash.slice(1));
    if (fromHash) setSelected(fromHash);
  }, []);
  useWowheadRefresh();

  const fits = new Set(dungeonsForLevel(level).map((d) => d.key));
  const open = ALL.filter((d) => d.levels.max >= level);
  const dungeon = open.find((d) => d.key === selected) ?? open.find((d) => fits.has(d.key)) ?? open[0] ?? ALL.at(-1);
  if (!dungeon) return null;

  const select = (key: string) => {
    setSelected(key);
    history.replaceState(null, "", `#${key}`);
  };

  return (
    <div className="dgrid" id="dgrid">
      <nav className="dlist" aria-label="Dungeons">
        {ALL.length > open.length && (
          <p className="hidnote">{ALL.length - open.length} dungeons you've outleveled are hidden.</p>
        )}
        {open.map((d) => (
          <button
            key={d.key}
            type="button"
            className={[d.key === dungeon.key ? "on" : "", fits.has(d.key) ? "fit" : ""].filter(Boolean).join(" ")}
            aria-current={d.key === dungeon.key}
            onClick={() => select(d.key)}
          >
            <span>{d.name}</span>
            <em>{formatRange(d.levels)}</em>
            {isNewInForever(d) && <i className="new">NEW</i>}
          </button>
        ))}
      </nav>
      <DungeonView
        dungeon={dungeon}
        view={classDungeonGuide(dungeon, guide.dungeonNotes?.[dungeon.key], guide.role)}
        fits={fits.has(dungeon.key)}
      />
    </div>
  );
}

export const Dungeons = withCharacter(DungeonsPage);
