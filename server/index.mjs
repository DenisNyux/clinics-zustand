import express from "express";
import {
  getInstitutions,
  getInstitutionById,
} from "./js/institutions.mjs";
import { getSubways } from "./js/subway_stations.mjs";
import { getTypes } from "./js/types.mjs";
import { getDistricts } from "./js/districts.mjs";

const app = express();
const PORT = 3001;
const DELAY_MS = 300;

app.use((req, res, next) => {
  res.header("Access-Control-Allow-Origin", "*");
  res.header("Access-Control-Allow-Methods", "GET,POST,PUT,DELETE,OPTIONS");
  res.header("Access-Control-Allow-Headers", "Content-Type,Authorization");
  if (req.method === "OPTIONS") {
    res.sendStatus(204);
    return;
  }
  next();
});

app.use((req, res, next) => {
  setTimeout(next, DELAY_MS);
});

app.get("/api/institutions", getInstitutions);
app.get("/api/institutions/:id", getInstitutionById);
app.get("/api/subway_stations", getSubways);
app.get("/api/types", getTypes);
app.get("/api/districts", getDistricts);

app.listen(PORT, () => {
  console.log(`Mock API listening on http://localhost:${PORT}`);
});
