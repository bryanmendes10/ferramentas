"use client";

import { createContext, useContext, useState, ReactNode } from "react";

interface AdSenseContextValue {
  scriptLoaded: boolean;
  setScriptLoaded: (loaded: boolean) => void;
}

const AdSenseContext = createContext<AdSenseContextValue>({
  scriptLoaded: false,
  setScriptLoaded: () => {},
});

export function AdSenseProvider({ children }: { children: ReactNode }) {
  const [scriptLoaded, setScriptLoaded] = useState(false);

  return (
    <AdSenseContext.Provider value={{ scriptLoaded, setScriptLoaded }}>
      {children}
    </AdSenseContext.Provider>
  );
}

export function useAdSense() {
  return useContext(AdSenseContext);
}
