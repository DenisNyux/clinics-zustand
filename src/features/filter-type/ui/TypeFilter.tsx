"use client";

import { useEffect } from "react";
import { useParams } from "next/navigation";
import { Select } from "@/shared/select";
import { useFilterStore } from "@/entities/store";

export const TypeFilter = () => {
  const params = useParams<{ type?: string }>();
  const urlSlug = params.type;

  const type = useFilterStore((s) => s.type);
  const options = useFilterStore((s) => s.typeOptions);
  const setType = useFilterStore((s) => s.setType);
  const setAppliedType = useFilterStore((s) => s.setAppliedType);

  useEffect(() => {
    const fromUrl = urlSlug
      ? (options.find((o) => o.slug === urlSlug) ?? null)
      : null;

    setType(fromUrl);
    setAppliedType(fromUrl);
  }, [urlSlug, options, setType, setAppliedType]);

  const handleChange = (id: string) => {
    setType(options.find((o) => o.value === id) ?? null);
  };

  return (
    <Select
      label="Тип учреждения"
      placeholder="Все типы"
      value={type?.value ?? ""}
      options={options}
      onChange={handleChange}
    />
  );
};
