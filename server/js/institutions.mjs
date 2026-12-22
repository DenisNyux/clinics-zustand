import { db, stationData } from "./database.mjs";

const conditions = {
  id: "i.id = $id",
  type: "i.type_id = $type",
  district: "i.district_id = $district",
  subway: "i.id IN (SELECT institution_id FROM institution_stations WHERE station_id = $subway)",
  search: "instr(lowercase(i.name), $search) > 0",
};

function find(filters) {
  const clauses = Object.keys(filters).map(key => conditions[key]);
  const rows = db.prepare(`
    SELECT i.id, i.name, i.main_address, i.lon, i.lat, i.phones,
      t.id AS type_id, t.name AS type_name, t.slug AS type_slug,
      d.id AS district_id, d.name AS district_name, d.slug AS district_slug,
      s.id AS station_id, s.name AS station_name, s.slug AS station_slug,
      s.act, s.subway_lines, link.distance, link.minutes, link.priority
    FROM institutions i
    JOIN types t ON t.id = i.type_id
    JOIN districts d ON d.id = i.district_id
    LEFT JOIN institution_stations link ON link.institution_id = i.id
    LEFT JOIN subway_stations s ON s.id = link.station_id
    ${clauses.length ? "WHERE " + clauses.join(" AND ") : ""}
    ORDER BY i.position, link.position
  `).all(filters);

  const items = new Map();
  for (const row of rows) {
    if (!items.has(row.id)) {
      items.set(row.id, {
        id: row.id,
        name: row.name,
        main_address: row.main_address,
        point: { lon: row.lon, lat: row.lat },
        phones: JSON.parse(row.phones),
        type: { id: row.type_id, name: row.type_name, slug: row.type_slug },
        district: { id: row.district_id, name: row.district_name, slug: row.district_slug },
        subway_stations: [],
      });
    }
    if (row.station_id !== null) {
      items.get(row.id).subway_stations.push(stationData({
        id: row.station_id, name: row.station_name, slug: row.station_slug,
        act: row.act, subway_lines: row.subway_lines, distance: row.distance,
        minutes: row.minutes, priority: row.priority,
      }));
    }
  }
  return [...items.values()];
}

export const getInstitutions = (req, res) => {
  const filters = {};
  for (const [key, value] of Object.entries(req.query)) {
    if (key === "search" && typeof value === "string" && value.length <= 200) {
      filters.search = value.toLowerCase();
    } else if (
      ["type", "district", "subway"].includes(key) &&
      typeof value === "string" &&
      /^[1-9]\d*$/.test(value) &&
      Number.isSafeInteger(Number(value))
    ) {
      filters[key] = Number(value);
    } else {
      return res.status(400).json({
        code: "BAD_REQUEST",
        data: null,
        errors: [{ message: `Invalid query parameter: ${key}` }],
      });
    }
  }

  const data = find(filters);
  res.json({ code: "SUCCESS", data, errors: [] });
};

export const getInstitutionById = (req, res) => {
  const [item] = find({ id: req.params.id });
  if (!item) {
    return res.status(404).json({
      code: "NOT_FOUND",
      data: null,
      errors: [{ message: `Institution ${req.params.id} not found` }],
    });
  }
  res.json({ code: "SUCCESS", data: item, errors: [] });
};
