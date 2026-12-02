import type { PriorityListKey } from "@codex/guide-data";
import { useState } from "react";
import { Icon } from "../../components/Icon/index.ts";
import { Rich } from "../../components/Rich/index.ts";
import { Segmented } from "../../components/Segmented/index.ts";
import { Steps } from "../../components/TextLists/index.ts";
import { WowLink } from "../../components/WowLink/index.ts";
import { useGuide, withCharacter } from "../../lib/character/index.ts";
import { isUnlocked, levelsTaking, useLevel } from "../../lib/level/index.ts";
import { useWowheadRefresh } from "../../lib/wowhead/index.ts";
import { tankRanksAt } from "../talents/index.ts";

/** The level a button unlocks at, for "unlocks at level N". */
const unlockLevel = (talentOrder: readonly string[], talent: string | undefined, level: number | undefined) =>
  talent ? levelsTaking(talentOrder, talent)[0] : level;

/** The button priority for a class at the visitor's level: one list per situation, with its notes. */
function RotationPage() {
  const guide = useGuide();
  const [level] = useLevel();
  const [chosen, setList] = useState<PriorityListKey | undefined>();
  useWowheadRefresh();
  const ranks = tankRanksAt(guide, level);
  const info = guide.priorityListInfo.find((i) => i.key === chosen) ?? guide.priorityListInfo[0];
  const list = info?.key ?? "";
  const steps = guide.priorityLists[list] ?? [];

  return (
    <>
      <p className="lead">
        Press the first button that applies, then start again from the top. Set for <b>level {level}</b>.
      </p>
      <Segmented
        label="Situation"
        options={guide.priorityListInfo.map((i) => [i.key, i.label] as const)}
        value={list}
        onChange={setList}
      />
      {info?.notes && (
        <div className="card catnote">
          {info.notes.map((paragraph) => (
            <p key={paragraph}>
              <Rich text={paragraph} />
            </p>
          ))}
        </div>
      )}
      <ol className="prio">
        {steps.map((step) => {
          const unlocked = isUnlocked(step.unlock, level, ranks);
          if (!unlocked && step.unlock.onlyBefore) return null;
          const spell = guide.spells[step.spell];
          const at = unlockLevel(guide.talentOrder, step.unlock.talent, step.unlock.level);
          return (
            <li key={`${step.spell}-${step.text}`} className={unlocked ? "" : "locked"}>
              {spell && (
                <WowLink path={`spell=${spell.spellId}`}>
                  <Icon name={spell.icon} className="ico lg" alt={step.spell} />
                </WowLink>
              )}
              <div>
                <b>{step.spell}</b>
                <span>
                  <Rich text={step.text} />
                  {!unlocked && at !== undefined && ` · unlocks at level ${at}`}
                </span>
              </div>
            </li>
          );
        })}
      </ol>
      <div className="cards2">
        <div className="card">
          <h3>Before the pull</h3>
          <Steps items={guide.rotation.prePull} />
        </div>
        <div className="card">
          <h3>Emergency buttons</h3>
          {guide.emergencyButtons.map((button) => {
            const ready = level >= button.level;
            const spell = guide.spells[button.spell];
            return (
              <div key={button.spell} className="def" style={ready ? undefined : { opacity: 0.4 }}>
                {spell && <Icon name={spell.icon} />}
                <div>
                  <b>
                    {button.spell}
                    {!ready && <span className="small muted"> · level {button.level}</span>}
                  </b>
                  <span>
                    <Rich text={button.text} />
                  </span>
                </div>
              </div>
            );
          })}
        </div>
      </div>
      {guide.rotation.forms.length > 0 && (
        <div className="card">
          <h3>{guide.rotation.formsTitle}</h3>
          <div className="forms">
            {guide.rotation.forms.map((form) => (
              <div key={form.action} className="form">
                <b>{form.action}</b>
                <span>
                  <Rich text={form.when} />
                </span>
              </div>
            ))}
          </div>
        </div>
      )}
    </>
  );
}

export const Rotation = withCharacter(RotationPage);
