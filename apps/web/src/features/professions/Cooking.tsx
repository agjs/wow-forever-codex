import { professions, ROLE_NAMES } from "@codex/guide-data";
import { Fold } from "../../components/Fold/index.ts";
import { Rich } from "../../components/Rich/index.ts";
import { SourceList } from "../../components/SourceList/index.ts";
import { PlainList } from "../../components/TextLists/index.ts";
import { useCharacterStored, useGuide } from "../../lib/character/index.ts";
import { levelTextIncludes } from "../../lib/level/index.ts";
import { ItemName, SkillInput, StepList, TrainerRanks } from "./ProfessionParts.tsx";
import { skillStore } from "./professions.store.ts";

const cooking = professions.cooking;

/** Cooking, shared by every class: what to cook next, the best food for your role and the Well Fed buff. */
export function Cooking({ level }: { readonly level: number }) {
  const guide = useGuide();
  const [skill, setSkill] = useCharacterStored(skillStore("Cooking"));
  const foods = cooking.food.filter((food) => food.roles.includes(guide.role));
  const foodNotes = cooking.foodNotes.filter((note) => note.roles.includes(guide.role));
  return (
    <>
      <div className="ptop">
        <p className="lead">
          Enter your skill to see what to cook next. In Forever almost every cooked food gives the Well Fed buff: 5%
          more experience from kills.
        </p>
        <SkillInput skill={skill} onChange={setSkill} />
      </div>
      <TrainerRanks ranks={cooking.ranks} skill={skill} />
      <h3>What to cook</h3>
      <StepList
        steps={cooking.steps}
        skill={skill}
        render={(step) => (
          <>
            <b>
              <Rich text={step.craft} /> × {step.count}
            </b>
            <span>
              Materials: <Rich text={step.materials} />
            </span>
            {step.materialsFrom && (
              <span>
                Where to get them: <Rich text={step.materialsFrom} />
              </span>
            )}
            <span>
              Recipe: <Rich text={step.recipeFrom} />
            </span>
            {step.note && (
              <span className="muted">
                <Rich text={step.note} />
              </span>
            )}
          </>
        )}
      />
      {foods.length > 0 && (
        <>
          <h3>Best food for a {ROLE_NAMES[guide.role]}</h3>
          <div className="tablewrap">
            <table className="mx farm">
              <thead>
                <tr>
                  <th>Level</th>
                  <th>Food</th>
                  <th>What it does</th>
                  <th>Recipe</th>
                </tr>
              </thead>
              <tbody>
                {foods.map((food) => (
                  <tr key={food.name} className={levelTextIncludes(food.levels, level) ? "now" : ""}>
                    <td className="c">{food.levels}</td>
                    <td>
                      <b>
                        <ItemName name={food.name} itemId={food.itemId} origin={food.origin} />
                      </b>
                    </td>
                    <td>
                      <Rich text={food.effect} />
                    </td>
                    <td>
                      <Rich text={food.recipeFrom} />
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          {foodNotes.map((note) => (
            <p key={note.text} className="small muted">
              <Rich text={note.text} />
            </p>
          ))}
        </>
      )}
      <Fold title="What's different in WoW: Forever">
        <PlainList items={cooking.changes} />
      </Fold>
      <Fold title="Making gold with Cooking">
        <PlainList items={cooking.gold} />
      </Fold>
      <SourceList sources={cooking.sources} />
    </>
  );
}
