import { type ClassGuide, type ClassKey, classGuides } from "@codex/guide-data";
import { type ComponentType, createContext, type ReactNode, useContext } from "react";

const GuideContext = createContext<ClassGuide | undefined>(undefined);

/** The props every page component gets from its Astro page: which class to show. */
export interface CharacterProps {
  readonly character: ClassKey;
}

/** Provides one class's guide to everything rendered inside it. */
export function CharacterProvider({ character, children }: CharacterProps & { readonly children: ReactNode }) {
  return <GuideContext value={classGuides[character]}>{children}</GuideContext>;
}

/** The guide of the class being shown. Must be rendered inside a `withCharacter` component. */
export function useGuide(): ClassGuide {
  const guide = useContext(GuideContext);
  if (!guide) throw new Error("This component must be rendered for a character (use withCharacter).");
  return guide;
}

export const useCharacter = (): ClassKey => useGuide().key;

/** Wraps a page component so it receives `character` from Astro and renders with that class's guide. */
export function withCharacter<P extends object>(Component: ComponentType<P>): ComponentType<P & CharacterProps> {
  function WithCharacter(props: P & CharacterProps) {
    return (
      <CharacterProvider character={props.character}>
        <Component {...props} />
      </CharacterProvider>
    );
  }
  return WithCharacter;
}
