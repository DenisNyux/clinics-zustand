"use client";

import { Select } from "@/shared/select";
import { useFilterStore } from "@/entities/store";

export const DistrictFilter = () => {
  const district = useFilterStore((s) => s.district);
  const options = useFilterStore((s) => s.districtOptions);
  const setDistrict = useFilterStore((s) => s.setDistrict);

  const handleChange = (id: string) => {
    setDistrict(options.find((o) => o.value === id) ?? null);
  };

  return (
    <Select
      label="Район"
      placeholder="Все районы"
      value={district?.value ?? ""}
      options={options}
      onChange={handleChange}
    />
  );
};
