import Link from "next/link";
import type { Institution } from "@/entities/institution";
import { ClinicsPage } from "@/widgets/clinics-page";
import styles from "./ClinicPage.module.css";

type ClinicPageProps = {
  institution: Institution;
};

export const ClinicPage = ({ institution }: ClinicPageProps) => {
  return (
    <main className={styles.main}>
      <Link href="/" className={styles.back}>
        ← К списку
      </Link>
      <ClinicsPage institution={institution} />
    </main>
  );
};
