"use client";

import styles from "./Select.module.css";
import type { SelectProps } from "../model/types";

export const Select = ({
  value,
  options,
  onChange,
  label,
  placeholder,
}: SelectProps) => {
  return (
    <label className={styles.wrap}>
      {label && <span className={styles.label}>{label}</span>}
      <select
        className={styles.select}
        value={value}
        onChange={(e) => onChange(e.target.value)}
      >
        {placeholder !== undefined && <option value="">{placeholder}</option>}
        {options.map((opt) => (
          <option key={opt.value} value={opt.value}>
            {opt.label}
          </option>
        ))}
      </select>
    </label>
  );
};
