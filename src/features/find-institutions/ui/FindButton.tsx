"use client";

import { useRouter } from "next/navigation";
import { useFilterStore } from "@/entities/store";
import { findInstitutions } from "../api/findInstitutions";
import styles from "./FindButton.module.css";

export const FindButton = () => {
  const router = useRouter();
  const search = useFilterStore((s) => s.search);
  const subway = useFilterStore((s) => s.subway);
  const type = useFilterStore((s) => s.type);
  const district = useFilterStore((s) => s.district);
  const applyFilters = useFilterStore((s) => s.applyFilters);
  const setInstitutions = useFilterStore((s) => s.setInstitutions);

  const handleClick = async () => {
    applyFilters();
    router.push(type ? `/${type.slug}` : "/");
    const list = await findInstitutions({
      search,
      subway: subway?.value,
      type: type?.value,
      district: district?.value,
    });
    setInstitutions(list);
  };

  return (
    <button type="button" className={styles.button} onClick={handleClick}>
      Найти
    </button>
  );
};
