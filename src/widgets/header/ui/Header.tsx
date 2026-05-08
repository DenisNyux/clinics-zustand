"use client";

import { useFilterStore } from "@/entities/store";
import styles from "./Header.module.css";

export const Header = () => {
  const type = useFilterStore((s) => s.appliedType);
  const subway = useFilterStore((s) => s.appliedSubway);
  const district = useFilterStore((s) => s.appliedDistrict);

  const parts = [type?.label ?? "Поиск медучреждений"];
  if (subway) parts.push(`метро ${subway.label}`);
  if (district) parts.push(`район ${district.label}`);

  return (
    <div className={styles.wrap}>
      <h1 className={styles.header}>{parts.join(", ")}</h1>
    </div>
  );
};
