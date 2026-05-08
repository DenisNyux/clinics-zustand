import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { dirname, join } from "node:path";

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

const institutionsFile = join(__dirname, "..", "json", "institutions.json");

const payload = JSON.parse(readFileSync(institutionsFile, "utf8"));

const filterByType = (list, typeId) =>
  list.filter((i) => String(i.type?.id) === String(typeId));

const filterByDistrict = (list, districtId) =>
  list.filter((i) => String(i.district?.id) === String(districtId));

const filterBySubway = (list, subwayId) =>
  list.filter((i) =>
    (i.subway_stations ?? []).some((s) => String(s.id) === String(subwayId)),
  );

const filterBySearch = (list, search) => {
  const needle = search.toLowerCase();
  return list.filter((i) => i.name?.toLowerCase().includes(needle));
};

export const getInstitutions = (req, res) => {
  const all = Array.isArray(payload.data) ? payload.data : [];
  const { type, district, subway, search } = req.query;

  let list = all;
  if (type) list = filterByType(list, type);
  if (district) list = filterByDistrict(list, district);
  if (subway) list = filterBySubway(list, subway);
  if (search) list = filterBySearch(list, String(search));

  res.json({ code: "SUCCESS", data: list, errors: [] });
};

export const getInstitutionById = (req, res) => {
  const list = Array.isArray(payload.data) ? payload.data : [];
  const item = list.find((i) => String(i.id) === String(req.params.id));

  if (!item) {
    res.status(404).json({
      code: "NOT_FOUND",
      data: null,
      errors: [{ message: `Institution ${req.params.id} not found` }],
    });
    return;
  }

  res.json({ code: "SUCCESS", data: item, errors: [] });
};
