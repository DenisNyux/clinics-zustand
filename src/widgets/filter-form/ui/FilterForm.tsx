"use client";

import { SubwayFilter } from "@/features/filter-subway";
import { TypeFilter } from "@/features/filter-type";
import { DistrictFilter } from "@/features/filter-district";
import { SearchBar } from "@/features/search-institutions";
import { FindButton } from "@/features/find-institutions";
import styles from "./FilterForm.module.css";

export const FilterForm = () => {
  return (
    <form className={styles.form}>
      <SearchBar />
      <div className={styles.grid}>
        <SubwayFilter />
        <TypeFilter />
        <DistrictFilter />
        <FindButton />
      </div>
    </form>
  );
};
