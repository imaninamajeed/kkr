"use client";

import { createContext, useContext, useState, type ReactNode } from "react";

type PresentationModeContextValue = {
  isPresenting: boolean;
  togglePresenting: () => void;
};

const PresentationModeContext = createContext<PresentationModeContextValue | null>(
  null,
);

export function PresentationModeProvider({ children }: { children: ReactNode }) {
  const [isPresenting, setIsPresenting] = useState(false);
  return (
    <PresentationModeContext.Provider
      value={{
        isPresenting,
        togglePresenting: () => setIsPresenting((value) => !value),
      }}
    >
      {children}
    </PresentationModeContext.Provider>
  );
}

export function usePresentationMode() {
  const context = useContext(PresentationModeContext);
  if (!context) {
    throw new Error(
      "usePresentationMode must be used within a PresentationModeProvider",
    );
  }
  return context;
}
