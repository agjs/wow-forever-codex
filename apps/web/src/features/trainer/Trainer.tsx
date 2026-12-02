import type { ClassQuest, TrainerSpell } from "@codex/guide-data";
import { HiddenNote } from "../../components/HiddenNote/index.ts";
import { Rich } from "../../components/Rich/index.ts";
import { SourceList } from "../../components/SourceList/index.ts";
import { WowLink } from "../../components/WowLink/index.ts";
import { useGuide, withCharacter } from "../../lib/character/index.ts";
import { formatMoney } from "../../lib/format/index.ts";
import { useLevel } from "../../lib/level/index.ts";
import { useWowheadRefresh } from "../../lib/wowhead/index.ts";
import { TrainerSpellName } from "./TrainerSpellName.tsx";
import { categoryLabel, costOfNeeded, isOptional, spellInfo, spellsAt, trainerLevels } from "./trainer.utils.ts";

function SpellRow({ spell }: { readonly spell: TrainerSpell }) {
  const guide = useGuide();
  const { category, text } = spellInfo(guide, spell);
  return (
    <li className={`tr-${category}`}>
      <div className="tr-n">
        <TrainerSpellName spell={spell} />
        {category !== "skip" && <span className={`tag tc-${category}`}>{categoryLabel(guide, category)}</span>}
        {spell.fromQuest && <span className="tag q">Quest</span>}
      </div>
      {spell.rank <= 1 && <span className="tr-d">{text}</span>}
      <span className="tr-c">{spell.fromQuest ? "class quest" : formatMoney(spell.cost)}</span>
    </li>
  );
}

function QuestName({ quest }: { readonly quest: ClassQuest }) {
  return quest.questId ? <WowLink path={`quest=${quest.questId}`}>{quest.name}</WowLink> : quest.name;
}

function ClassQuests({ level }: { readonly level: number }) {
  const guide = useGuide();
  const passed = guide.classQuests.quests.filter((q) => q.level < level && q.required);
  const upcoming = guide.classQuests.quests.filter((q) => q.level >= level);
  return (
    <div>
      <h3>{guide.className} class quests</h3>
      {passed.length > 0 && (
        <p className="hidnote">
          Already behind you, make sure you did: {passed.map((q) => `${q.name.split(" (")[0]} (${q.level})`).join(", ")}
          .
        </p>
      )}
      {upcoming.length ? (
        <ul className="notes">
          {upcoming.map((q) => (
            <li key={q.name}>
              <b>
                Level {q.level} · <QuestName quest={q} />
              </b>
              <span>
                <Rich text={q.reward} /> Starts: <Rich text={q.start} />
              </span>
              {q.steps.length > 1 && (
                <details className="qsteps-d">
                  <summary>Steps</summary>
                  <ol>
                    {q.steps.map((step) => (
                      <li key={step}>
                        <Rich text={step} />
                      </li>
                    ))}
                  </ol>
                </details>
              )}
              {q.note && (
                <span className="small muted" style={{ display: "block", marginTop: 4 }}>
                  <Rich text={q.note} />
                </span>
              )}
            </li>
          ))}
        </ul>
      ) : (
        <p className="muted">No class quests left.</p>
      )}
    </div>
  );
}

/** Demon grimoires: the abilities a demon learns from a grimoire read while it is summoned. */
function DemonAbilities() {
  const guide = useGuide();
  const demons = guide.demonAbilities;
  if (!demons) return null;
  return (
    <div>
      <h3>Demon abilities</h3>
      <p>{demons.intro}</p>
      <ul className="notes">
        {demons.grimoires.map((grimoire) => (
          <li key={grimoire.itemId}>
            <b>
              <WowLink path={`item=${grimoire.itemId}`}>{grimoire.name}</WowLink>
            </b>
            <span>
              {grimoire.demon}: {grimoire.ability}
              {grimoire.rank !== null ? ` (rank ${grimoire.rank})` : ""}. Requires level {grimoire.requiredLevel}.
              {grimoire.vendor
                ? ` Buy it from ${grimoire.vendor.name} in ${grimoire.vendor.where} for ${grimoire.vendor.price}.`
                : ""}
            </span>
          </li>
        ))}
      </ul>
      <SourceList sources={demons.sources} />
    </div>
  );
}

/** The trainer page: class quests, then the spells the trainer teaches at each level from yours on. */
function TrainerPage() {
  const guide = useGuide();
  const [level] = useLevel();
  useWowheadRefresh();
  const levels = trainerLevels(guide).filter((l) => l >= level);
  const total = trainerLevels(guide).length;

  return (
    <>
      <p className="lead">{guide.pageCopy.trainerLead}</p>
      <ClassQuests level={level} />
      <DemonAbilities />
      <h3>New spells by level</h3>
      <div className="trainer-list">
        <HiddenNote count={total - levels.length} what="trainer levels are" />
        {levels.map((l) => {
          const spells = spellsAt(l, guide.trainerSpells);
          const needed = spells.filter((s) => !isOptional(guide, s));
          const optional = spells.filter((s) => isOptional(guide, s));
          return (
            <div key={l} className={`tr-lv${l === level ? " now" : ""}`} id={`tr-${l}`}>
              <div className="tr-h">
                <b>Level {l}</b>
                <span>
                  {formatMoney(costOfNeeded(guide, spells))} for the ones you need
                  {l === level && (
                    <>
                      {" · "}
                      <em>your level</em>
                    </>
                  )}
                </span>
              </div>
              {needed.length > 0 && (
                <>
                  <div className="tr-sub">Learn these ({needed.length})</div>
                  <ul className="trl">
                    {needed.map((s) => (
                      <SpellRow key={`${s.name}-${s.rank}`} spell={s} />
                    ))}
                  </ul>
                </>
              )}
              {optional.length > 0 && (
                <>
                  <div className="tr-sub">Optional caster spells ({optional.length})</div>
                  <ul className="trl">
                    {optional.map((s) => (
                      <SpellRow key={`${s.name}-${s.rank}`} spell={s} />
                    ))}
                  </ul>
                </>
              )}
            </div>
          );
        })}
      </div>
    </>
  );
}

export const Trainer = withCharacter(TrainerPage);
