import { createContext, useContext } from 'react';

export interface SiteContextValue {
  filter: string;
  setFilter: (value: string) => void;
}

export const SiteContext = createContext<SiteContextValue>({
  filter: '',
  setFilter: () => {},
});

export function useSiteFilter(): SiteContextValue {
  return useContext(SiteContext);
}
