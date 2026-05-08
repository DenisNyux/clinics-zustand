import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { dirname, join } from "node:path";

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

const subwayFile = join(__dirname, "..", "json", "subway_stations.json");

const payload = JSON.parse(readFileSync(subwayFile, "utf8"));

export const getSubways = (req, res) => {
  res.json(payload);
};
