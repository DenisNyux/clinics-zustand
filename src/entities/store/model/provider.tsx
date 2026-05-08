"use client";

import { createContext, useContext, useState, type ReactNode } from "react";
import { useStore } from "zustand";
import {
  createFilterStore,
  type FilterState,
  type FilterStore,
} from "./store";

type FilterStoreApi = ReturnType<typeof createFilterStore>;

const FilterStoreContext = createContext<FilterStoreApi | undefined>(undefined);

type FilterStoreProviderProps = {
  children: ReactNode;
  initialState?: FilterState;
};

export const FilterStoreProvider = ({
  children,
  initialState,
}: FilterStoreProviderProps) => {
  const [store] = useState(() => createFilterStore(initialState));

  return (
    <FilterStoreContext.Provider value={store}>
      {children}
    </FilterStoreContext.Provider>
  );
};

export const useFilterStore = <T,>(
  selector: (state: FilterStore) => T,
): T => {
  const store = useContext(FilterStoreContext);

  if (!store) {
    throw new Error("useFilterStore must be used within FilterStoreProvider");
  }

  return useStore(store, selector);
};
