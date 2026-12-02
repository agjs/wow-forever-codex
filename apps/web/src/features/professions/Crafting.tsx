import type { CraftingProfession, CraftStep } from "@codex/guide-data";
import { Fold } from "../../components/Fold/index.ts";
import { Rich } from "../../components/Rich/index.ts";
import { SourceList } from "../../components/SourceList/index.ts";
import { PlainList } from "../../components/TextLists/index.ts";
import { WowLink } from "../../components/WowLink/index.ts";
import { useCharacterStored, useGuide } from "../../lib/character/index.ts";
import { ItemName, Materials, SkillInput, StepList, TrainerRanks } from "./ProfessionParts.tsx";
import { skillStore } from "./professions.store.ts";
import {
  expandSubcrafts,
  materialsFor,
  producedBySteps,
  splitSteps,
  subcraftsUsed,
  totalMaterials,
  yieldOf,
} from "./professions.utils.ts";

function CraftStepBody({ step, profession }: { readonly step: CraftStep; readonly profession: CraftingProfession }) {
  const lines = materialsFor(step);
  return (
    <>
      <b>
        <WowLink path={`spell=${step.spellId}`} className="wh">
          {step.craft}
        </WowLink>{" "}
        × about {step.count}
      </b>
      <span className="muted">
        Each one needs{" "}
        {step.reagents.map((r, index) => (
          <span key={r.name}>
            {index > 0 && ", "}
            {r.quantity}{" "}
            <WowLink path={`item=${r.itemId}`} className="wh">
              {r.name}
            </WowLink>
          </span>
        ))}
        . In total:
      </span>
      <Materials lines={totalMaterials(lines)} />
      {subcraftsUsed(lines, profession.subcrafts).map((sub) => (
        <span key={sub.name} className="muted">
          {yieldOf(sub) > 1 ? `Make ${yieldOf(sub)} ` : "Make each "}
          <WowLink path={`spell=${sub.spellId}`} className="wh">
            {sub.name}
          </WowLink>{" "}
          from{" "}
          {sub.reagents.map((r, index) => (
            <span key={r.name}>
              {index > 0 && " and "}
              {r.quantity}{" "}
              <WowLink path={`item=${r.itemId}`} className="wh">
                {r.name}
              </WowLink>
            </span>
          ))}
          . {sub.note}
        </span>
      ))}
      {step.recipeFrom && (
        <span>
          Recipe: <Rich text={step.recipeFrom} />
        </span>
      )}
      {step.note && (
        <span className="muted">
          <Rich text={step.note} />
        </span>
      )}
    </>
  );
}

/** One crafting profession: the skill you enter, the materials for the rest of the way, and each craft step. */
export function Crafting({ profession }: { readonly profession: CraftingProfession }) {
  const guide = useGuide();
  const [skill, setSkill] = useCharacterStored(skillStore(profession.name));
  const { left } = splitSteps(profession.steps, skill);
  const gapsLeft = (profession.gaps ?? []).filter((gap) => skill < gap.to);
  const rawTotals = totalMaterials(
    expandSubcrafts(left.flatMap(materialsFor), profession.subcrafts, producedBySteps(left, profession.subcrafts)),
  );
  return (
    <>
      <div className="ptop">
        <p className="lead">
          Enter your skill. You'll see what to craft next and what to collect for the rest of the way to 300.
        </p>
        <SkillInput skill={skill} onChange={setSkill} />
      </div>
      <TrainerRanks ranks={profession.ranks} skill={skill} />
      {left.length > 0 && (
        <div className="card">
          <div className="label">Collect this for the rest of the route</div>
          <Materials lines={rawTotals} />
          <p className="small muted" style={{ margin: "8px 0 0" }}>
            Raw materials, with intermediate crafts already counted for the ones you'll make. Craft counts are
            estimates.
          </p>
        </div>
      )}
      <h3>What to craft</h3>
      <StepList
        steps={profession.steps}
        skill={skill}
        render={(step) => <CraftStepBody step={step} profession={profession} />}
      />
      {gapsLeft.length > 0 && (
        <div className="card">
          <div className="label">Skill ranges with no verified recipe yet</div>
          <ul className="kv">
            {gapsLeft.map((gap) => (
              <li key={gap.from}>
                <b>
                  Skill {gap.from}–{gap.to}
                </b>
                <span>
                  No verified recipe for this range. <Rich text={gap.note} />
                </span>
              </li>
            ))}
          </ul>
        </div>
      )}
      {profession.usefulCrafts.length > 0 && (
        <div className="card">
          <div className="label">Crafts worth making for your {guide.className.toLowerCase()}</div>
          <ul className="kv">
            {profession.usefulCrafts.map((craft) => (
              <li key={craft.name}>
                <b>
                  {craft.itemId || craft.spellId === undefined ? (
                    <ItemName name={craft.name} itemId={craft.itemId} origin={craft.origin} />
                  ) : (
                    <WowLink path={`spell=${craft.spellId}`} className="wh">
                      {craft.name}
                    </WowLink>
                  )}
                </b>
                Skill {craft.skill}. <Rich text={craft.why} />
              </li>
            ))}
          </ul>
        </div>
      )}
      <Fold title="What's different in WoW: Forever">
        <PlainList items={profession.changes} />
      </Fold>
      <Fold title={`Making gold with ${profession.name}`}>
        <PlainList items={profession.gold} />
      </Fold>
      <SourceList sources={profession.sources} />
    </>
  );
}
