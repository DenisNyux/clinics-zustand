import { Header } from "@/widgets/header";
import { FilterForm } from "@/widgets/filter-form";
import { Institutions } from "@/widgets/institutions";
import styles from "./HomePage.module.css";

export const HomePage = () => {
  return (
    <main className={styles.main}>
      <Header />
      <FilterForm />
      <Institutions />
    </main>
  );
};
