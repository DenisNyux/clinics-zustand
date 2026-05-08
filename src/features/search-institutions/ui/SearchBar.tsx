"use client";

import { useFilterStore } from "@/entities/store";
import styles from "./SearchBar.module.css";

export const SearchBar = () => {
  const value = useFilterStore((s) => s.search);
  const onChange = useFilterStore((s) => s.setSearch);

  return (
    <input
      className={styles.input}
      type="search"
      value={value}
      onChange={(e) => onChange(e.target.value)}
      placeholder="Поиск"
    />
  );
};
