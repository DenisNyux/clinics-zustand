import { createStore } from "zustand/vanilla";
import type { SelectOption } from "@/shared/select";
import type { TypeOption } from "@/entities/institution-type";
import type { Institution } from "@/entities/institution";

export type FilterState = {
  // Dictionaries
  subwayOptions: SelectOption[];
  typeOptions: TypeOption[];
  districtOptions: SelectOption[];

  // Pending — form UI selection (not yet applied)
  search: string;
  subway: SelectOption | null;
  type: TypeOption | null;
  district: SelectOption | null;

  // Applied — committed filters (drive header, URL, fetch)
  appliedSearch: string;
  appliedSubway: SelectOption | null;
  appliedType: TypeOption | null;
  appliedDistrict: SelectOption | null;

  // Results
  institutions: Institution[];
};

export type FilterActions = {
  setSearch: (search: string) => void;
  setSubway: (subway: SelectOption | null) => void;
  setType: (type: TypeOption | null) => void;
  setDistrict: (district: SelectOption | null) => void;
  setAppliedType: (type: TypeOption | null) => void;
  applyFilters: () => void;
  setInstitutions: (institutions: Institution[]) => void;
};

export type FilterStore = FilterState & FilterActions;

export const defaultInitState: FilterState = {
  subwayOptions: [],
  typeOptions: [],
  districtOptions: [],
  search: "",
  subway: null,
  type: null,
  district: null,
  appliedSearch: "",
  appliedSubway: null,
  appliedType: null,
  appliedDistrict: null,
  institutions: [],
};

export const createFilterStore = (
  initState: FilterState = defaultInitState,
) => {
  return createStore<FilterStore>()((set) => ({
    ...initState,
    setSearch: (search) => set({ search }),
    setSubway: (subway) => set({ subway }),
    setType: (type) => set({ type }),
    setDistrict: (district) => set({ district }),
    setAppliedType: (appliedType) => set({ appliedType }),
    applyFilters: () =>
      set((s) => ({
        appliedSearch: s.search,
        appliedSubway: s.subway,
        appliedType: s.type,
        appliedDistrict: s.district,
      })),
    setInstitutions: (institutions) => set({ institutions }),
  }));
};
