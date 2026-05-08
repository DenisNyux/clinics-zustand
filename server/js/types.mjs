import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { dirname, join } from "node:path";

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

const typesFile = join(__dirname, "..", "json", "types.json");

const payload = JSON.parse(readFileSync(typesFile, "utf8"));

export const getTypes = (req, res) => {
  res.json(payload);
};
