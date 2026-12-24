'use client';

import { createContext, useContext, useLayoutEffect, type ReactNode } from 'react';

const Regler = createContext<(oui: boolean) => void>(() => {});

export function ConcentrationProvider({ regler, children }: { regler: (oui: boolean) => void; children: ReactNode }) {
  return <Regler.Provider value={regler}>{children}</Regler.Provider>;
}

/**
 * Pendant un quiz, l'en-tête et la barre du bas du téléphone s'effacent : la
 * question prend l'écran, et « Question suivante » tombe sous le pouce.
 */
export function useConcentration(oui: boolean) {
  const regler = useContext(Regler);
  useLayoutEffect(() => {
    regler(oui);
    return () => regler(false);
  }, [oui, regler]);
}
