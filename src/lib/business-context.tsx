"use client";

import { createContext, useContext, useEffect, useMemo, useState, type ReactNode } from "react";
import { defaultTrade, trades, type Business, type Trade } from "@/lib/data";

const STORAGE_KEY = "closecove-demo-trade";

type BusinessContextValue = {
  business: Business;
  selectTrade: (trade: Trade) => void;
};

const BusinessContext = createContext<BusinessContextValue | null>(null);

export function BusinessProvider({ children }: { children: ReactNode }) {
  const [trade, setTrade] = useState<Trade>(defaultTrade);

  // A link like /?trade=roofing opens that trade, otherwise the last one picked is kept
  useEffect(() => {
    const fromLink = new URLSearchParams(window.location.search).get("trade");
    const wanted = fromLink ?? window.localStorage.getItem(STORAGE_KEY);
    if (wanted && Object.prototype.hasOwnProperty.call(trades, wanted)) {
      setTrade(wanted as Trade);
      window.localStorage.setItem(STORAGE_KEY, wanted);
    }
  }, []);

  const value = useMemo<BusinessContextValue>(
    () => ({
      business: trades[trade],
      selectTrade: (next) => {
        setTrade(next);
        window.localStorage.setItem(STORAGE_KEY, next);
      },
    }),
    [trade],
  );

  return <BusinessContext.Provider value={value}>{children}</BusinessContext.Provider>;
}

export function useBusiness() {
  const ctx = useContext(BusinessContext);
  if (!ctx) throw new Error("useBusiness must be used inside BusinessProvider");
  return ctx;
}
