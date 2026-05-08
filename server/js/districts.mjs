import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { dirname, join } from "node:path";

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

const districtsFile = join(__dirname, "..", "json", "districts.json");

const payload = JSON.parse(readFileSync(districtsFile, "utf8"));

export const getDistricts = (req, res) => {
  res.json(payload);
};
