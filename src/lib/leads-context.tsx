"use client";

import { createContext, useCallback, useContext, useMemo, useState, type ReactNode } from "react";
import { useBusiness } from "@/lib/business-context";
import type { Lead, Trade } from "./data";

type LeadsContextValue = {
  leads: Lead[];
  addLead: (lead: Omit<Lead, "id" | "createdAt">) => void;
};

const LeadsContext = createContext<LeadsContextValue | null>(null);

function formatNow() {
  return new Intl.DateTimeFormat("en-US", {
    weekday: "short",
    hour: "numeric",
    minute: "2-digit",
  }).format(new Date());
}

export function LeadsProvider({ children }: { children: ReactNode }) {
  const { business } = useBusiness();
  // Requests made during this visit, kept per trade
  const [added, setAdded] = useState<Partial<Record<Trade, Lead[]>>>({});

  const addLead = useCallback(
    (lead: Omit<Lead, "id" | "createdAt">) => {
      setAdded((prev) => {
        const current = prev[business.id] ?? [];
        // Replaying the missed call must not add the same request twice
        const others = current.filter((l) => !(l.phone === lead.phone && l.job === lead.job));
        return {
          ...prev,
          [business.id]: [{ ...lead, id: `live-${Date.now()}`, createdAt: formatNow() }, ...others],
        };
      });
    },
    [business.id],
  );

  const value = useMemo<LeadsContextValue>(
    () => ({ leads: [...(added[business.id] ?? []), ...business.seedLeads], addLead }),
    [added, addLead, business],
  );

  return <LeadsContext.Provider value={value}>{children}</LeadsContext.Provider>;
}

export function useLeads() {
  const ctx = useContext(LeadsContext);
  if (!ctx) throw new Error("useLeads must be used inside LeadsProvider");
  return ctx;
}
