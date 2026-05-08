"use client";

import { Select } from "@/shared/select";
import { useFilterStore } from "@/entities/store";

export const SubwayFilter = () => {
  const subway = useFilterStore((s) => s.subway);
  const options = useFilterStore((s) => s.subwayOptions);
  const setSubway = useFilterStore((s) => s.setSubway);

  const handleChange = (id: string) => {
    setSubway(options.find((o) => o.value === id) ?? null);
  };

  return (
    <Select
      label="Метро"
      placeholder="Все станции"
      value={subway?.value ?? ""}
      options={options}
      onChange={handleChange}
    />
  );
};
