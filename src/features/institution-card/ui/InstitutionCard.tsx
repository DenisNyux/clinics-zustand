import Link from "next/link";
import type { Institution } from "@/entities/institution";
import styles from "./InstitutionCard.module.css";

type InstitutionCardProps = {
  institution: Institution;
};

export const InstitutionCard = ({ institution }: InstitutionCardProps) => {
  const { id, type, name, main_address, subway_stations, phones } = institution;

  return (
    <Link href={`/clinic/${id}`} className={styles.card}>
      <p className={styles.subtitle}>{type.name}</p>
      <h2 className={styles.title}>{name}</h2>
      <p className={styles.address}>{main_address}</p>

      {subway_stations.length > 0 && (
        <ul className={styles.stations}>
          {subway_stations.map((station) => (
            <li key={station.id} className={styles.station}>
              <span className={styles.dots}>
                {station.subway_lines.map((line, idx) => (
                  <span
                    key={`${station.id}-${idx}`}
                    className={styles.dot}
                    style={{ backgroundColor: `#${line.color}` }}
                  />
                ))}
              </span>
              <span>{station.name}</span>
              <span className={styles.minutes}>{station.minutes} мин</span>
            </li>
          ))}
        </ul>
      )}

      {phones.length > 0 && (
        <ul className={styles.phones}>
          {phones.map((phone) => (
            <li key={phone}>{phone}</li>
          ))}
        </ul>
      )}
    </Link>
  );
};
