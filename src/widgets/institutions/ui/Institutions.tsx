"use client";

import { useFilterStore } from "@/entities/store";
import { InstitutionCard } from "@/features/institution-card";
import styles from "./Institutions.module.css";

export const Institutions = () => {
  const institutions = useFilterStore((s) => s.institutions);

  if (institutions.length === 0) {
    return null;
  }

  return (
    <ul className={styles.list}>
      {institutions.map((inst) => (
        <li key={inst.id}>
          <InstitutionCard institution={inst} />
        </li>
      ))}
    </ul>
  );
};
