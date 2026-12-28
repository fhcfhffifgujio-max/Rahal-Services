import { createContext, useContext, type ReactNode } from 'react';
import { useRihalStore } from '../hooks/useRihalStore';

type RihalContextValue = ReturnType<typeof useRihalStore>;

const RihalContext = createContext<RihalContextValue | null>(null);

export function RihalProvider({ children }: { children: ReactNode }) {
  const store = useRihalStore();
  return <RihalContext.Provider value={store}>{children}</RihalContext.Provider>;
}

export function useRihal(): RihalContextValue {
  const ctx = useContext(RihalContext);
  if (!ctx) {
    throw new Error('useRihal must be used within a RihalProvider');
  }
  return ctx;
}
