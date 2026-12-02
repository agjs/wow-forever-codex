import { useEffect } from "react";
import { useGuide } from "../character/index.ts";
import { linkerFor } from "./wowhead.links.ts";

declare global {
  interface Window {
    $WowheadPower?: { refreshLinks: () => void };
  }
}

/** The Wowhead linker for the class being shown. */
export const useLinker = () => linkerFor(useGuide());

/** Asks Wowhead's tooltip script to color and wire up links after every render of the calling component. */
export function useWowheadRefresh(): void {
  useEffect(() => {
    try {
      window.$WowheadPower?.refreshLinks();
    } catch {
      // The tooltip script is optional; links still work without it.
    }
  });
}
