import { createContext, useContext, useMemo, useState, type ReactNode } from "react";

export type DemoMode = "demo" | "sales" | "signin";

type DemoState = {
  mode: DemoMode;
  plan?: string;
} | null;

type DemoContextValue = {
  state: DemoState;
  open: (mode: DemoMode, plan?: string) => void;
  close: () => void;
};

const DemoContext = createContext<DemoContextValue | null>(null);

export function DemoProvider({ children }: { children: ReactNode }) {
  const [state, setState] = useState<DemoState>(null);
  const value = useMemo<DemoContextValue>(
    () => ({
      state,
      open: (mode, plan) => setState({ mode, plan }),
      close: () => setState(null),
    }),
    [state],
  );

  return <DemoContext.Provider value={value}>{children}</DemoContext.Provider>;
}

export function useDemo() {
  const value = useContext(DemoContext);
  if (!value) throw new Error("useDemo must be used within DemoProvider");
  return value;
}
