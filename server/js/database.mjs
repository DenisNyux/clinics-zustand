import { readFileSync } from "node:fs";
import { DatabaseSync } from "node:sqlite";
import { fileURLToPath } from "node:url";

const path = fileURLToPath(new URL("../clinics.sqlite", import.meta.url));
export const db = new DatabaseSync(process.env.DB_PATH ?? path);
db.exec("PRAGMA foreign_keys = ON");
db.function("lowercase", (name) => name.toLowerCase());

function migrate(version) {
  function load(kind) {
    if (version === 1) {
      return db.prepare("SELECT body FROM records WHERE kind = ? ORDER BY rowid")
        .all(kind).map(({ body }) => JSON.parse(body));
    }
    const file = new URL(`../json/${kind}.json`, import.meta.url);
    return JSON.parse(readFileSync(file, "utf8")).data;
  }

  for (const table of ["types", "districts"]) {
    db.exec(`CREATE TABLE ${table} (
      id INTEGER PRIMARY KEY, name TEXT NOT NULL, slug TEXT NOT NULL, position INTEGER NOT NULL
    )`);
    const insert = db.prepare(`INSERT INTO ${table} VALUES (?, ?, ?, ?)`);
    load(table).forEach(({ id, name, slug }, index) => insert.run(id, name, slug, index));
  }

  db.exec(`
    CREATE TABLE subway_stations (
      id INTEGER PRIMARY KEY, name TEXT NOT NULL, slug TEXT NOT NULL,
      act INTEGER NOT NULL, distance REAL, minutes INTEGER, priority INTEGER,
      subway_lines TEXT NOT NULL, position INTEGER NOT NULL
    );
    CREATE TABLE institutions (
      id INTEGER PRIMARY KEY, name TEXT NOT NULL, main_address TEXT NOT NULL,
      lon REAL, lat REAL, phones TEXT NOT NULL, position INTEGER NOT NULL,
      type_id INTEGER NOT NULL REFERENCES types(id),
      district_id INTEGER NOT NULL REFERENCES districts(id)
    );
    CREATE TABLE institution_stations (
      institution_id INTEGER REFERENCES institutions(id) NOT NULL,
      station_id INTEGER REFERENCES subway_stations(id) NOT NULL,
      position INTEGER NOT NULL, distance REAL, minutes INTEGER, priority INTEGER,
      PRIMARY KEY (institution_id, station_id)
    );
    CREATE INDEX institutions_type ON institutions(type_id);
    CREATE INDEX institutions_district ON institutions(district_id);
    CREATE INDEX stations_lookup ON institution_stations(station_id, institution_id);
  `);

  const station = db.prepare("INSERT INTO subway_stations VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)");
  load("subway_stations").forEach((s, index) => {
    station.run(s.id, s.name, s.slug, Number(s.act), s.distance, s.minutes,
      s.priority, JSON.stringify(s.subway_lines), index);
  });

  const institution = db.prepare("INSERT INTO institutions VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)");
  const link = db.prepare("INSERT INTO institution_stations VALUES (?, ?, ?, ?, ?, ?)");
  load("institutions").forEach((item, index) => {
    institution.run(item.id, item.name, item.main_address, item.point.lon, item.point.lat,
      JSON.stringify(item.phones), index, item.type.id, item.district.id);
    item.subway_stations.forEach((s, order) => {
      link.run(item.id, s.id, order, s.distance, s.minutes, s.priority);
    });
  });
  if (version === 1) db.exec("DROP TABLE records");
}

const { user_version: version } = db.prepare("PRAGMA user_version").get();
if (version < 2) {
  db.exec("BEGIN");
  try {
    migrate(version);
    db.exec("PRAGMA user_version = 2; COMMIT");
  } catch (error) {
    db.exec("ROLLBACK");
    throw error;
  }
}

export function stationData({ act, subway_lines, ...fields }) {
  return { ...fields, act: Boolean(act), subway_lines: JSON.parse(subway_lines) };
}

export const getDirectory = (table) => (req, res) => {
  const fields = table === "subway_stations"
    ? "id, name, slug, act, distance, minutes, priority, subway_lines"
    : "id, name, slug";
  const rows = db.prepare(`SELECT ${fields} FROM ${table} ORDER BY position`).all();
  const data = table === "subway_stations" ? rows.map(stationData) : rows;
  res.json({ code: "SUCCESS", data, errors: [] });
};
