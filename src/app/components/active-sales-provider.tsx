"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from "react";

export type SaleTab = {
  id: string;
  title: string;
  createdAt: number;
};

type ActiveSalesContextValue = {
  tabs: SaleTab[];
  activeId: string | null;
  addSale: (title?: string) => string;
  closeSale: (id: string) => void;
  setActive: (id: string) => void;
  clearAll: () => void;
};

const ActiveSalesContext = createContext<ActiveSalesContextValue | null>(null);

function storageKey(companyId: number) {
  return `active-sales:${companyId}`;
}

export function ActiveSalesProvider({
  companyId,
  children,
}: {
  companyId: number;
  children: React.ReactNode;
}) {
  const [tabs, setTabs] = useState<SaleTab[]>([]);
  const [activeId, setActiveId] = useState<string | null>(null);

  // hydrate from localStorage
  useEffect(() => {
    try {
      const raw = localStorage.getItem(storageKey(companyId));
      if (raw) {
        const parsed = JSON.parse(raw) as {
          tabs: SaleTab[];
          activeId: string | null;
        };
        setTabs(parsed.tabs || []);
        setActiveId(parsed.activeId || null);
      }
    } catch {
      // ignore
    }
  }, [companyId]);

  // persist to localStorage
  useEffect(() => {
    try {
      localStorage.setItem(
        storageKey(companyId),
        JSON.stringify({ tabs, activeId })
      );
    } catch {
      // ignore
    }
  }, [companyId, tabs, activeId]);

  const addSale = useCallback(
    (title?: string) => {
      const id = crypto.randomUUID();
      const newTab: SaleTab = {
        id,
        title: title || `Venta ${tabs.length + 1}`,
        createdAt: Date.now(),
      };
      setTabs((prev) => [...prev, newTab]);
      setActiveId(id);
      return id;
    },
    [tabs.length]
  );

  const closeSale = useCallback(
    (id: string) => {
      setTabs((prev) => prev.filter((t) => t.id !== id));
      setActiveId((curr) => {
        if (curr === id) {
          const remaining = tabs.filter((t) => t.id !== id);
          return remaining.length ? remaining[remaining.length - 1].id : null;
        }
        return curr;
      });
    },
    [tabs]
  );

  const setActive = useCallback((id: string) => setActiveId(id), []);

  const clearAll = useCallback(() => {
    setTabs([]);
    setActiveId(null);
  }, []);

  const value = useMemo<ActiveSalesContextValue>(
    () => ({ tabs, activeId, addSale, closeSale, setActive, clearAll }),
    [tabs, activeId, addSale, closeSale, setActive, clearAll]
  );

  return (
    <ActiveSalesContext.Provider value={value}>
      {children}
    </ActiveSalesContext.Provider>
  );
}

export function useActiveSales() {
  const ctx = useContext(ActiveSalesContext);
  if (!ctx)
    throw new Error("useActiveSales must be used within ActiveSalesProvider");
  return ctx;
}
