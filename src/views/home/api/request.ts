import { getSubwayStations } from "@/features/filter-subway";
import { getTypes } from "@/features/filter-type";
import { getDistricts } from "@/features/filter-district";
import { findInstitutions } from "@/features/find-institutions";
import type { FilterState } from "@/entities/store";

type FetchInitialFiltersParams = {
  typeSlug?: string;
};

export const fetchInitialFilters = async (
  params: FetchInitialFiltersParams = {},
): Promise<FilterState> => {
  const [subway, types, districts, institutions] = await Promise.all([
    getSubwayStations(),
    getTypes(),
    getDistricts(),
    findInstitutions({ type: undefined }),
  ]);

  const typeOptions = types.map((t) => ({
    value: String(t.id),
    label: t.name,
    slug: t.slug,
  }));

  const type = params.typeSlug
    ? (typeOptions.find((opt) => opt.slug === params.typeSlug) ?? null)
    : null;

  return {
    subwayOptions: subway.map((s) => ({
      value: String(s.id),
      label: s.name,
    })),
    typeOptions,
    districtOptions: districts.map((d) => ({
      value: String(d.id),
      label: d.name,
    })),
    search: "",
    subway: null,
    type,
    district: null,
    appliedSearch: "",
    appliedSubway: null,
    appliedType: type,
    appliedDistrict: null,
    institutions,
  };
};
