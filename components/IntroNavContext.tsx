"use client";

import { createContext, useContext, useState, type ReactNode } from "react";

interface IntroNavContextValue {
  navRevealed: boolean;
  setNavRevealed: (revealed: boolean) => void;
}

const IntroNavContext = createContext<IntroNavContextValue>({
  navRevealed: false,
  setNavRevealed: () => {},
});

export function IntroNavProvider({ children }: { children: ReactNode }) {
  const [navRevealed, setNavRevealed] = useState(false);

  return (
    <IntroNavContext.Provider value={{ navRevealed, setNavRevealed }}>
      {children}
    </IntroNavContext.Provider>
  );
}

export function useIntroNav() {
  return useContext(IntroNavContext);
}
