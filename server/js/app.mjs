import express from "express";
import {
  getInstitutions,
  getInstitutionById,
} from "./institutions.mjs";
import { db, getDirectory } from "./database.mjs";

export const app = express();
const DELAY_MS = 300;

app.use((req, res, next) => {
  const start = performance.now();
  res.on("finish", () => {
    const elapsed = Math.round(performance.now() - start);
    console.log(`${req.method} ${req.path} ${res.statusCode} ${elapsed}ms`);
  });
  res.header("Access-Control-Allow-Origin", "*");
  res.header("Access-Control-Allow-Methods", "GET,POST,PUT,DELETE,OPTIONS");
  res.header("Access-Control-Allow-Headers", "Content-Type,Authorization");
  if (req.method === "OPTIONS") {
    res.sendStatus(204);
    return;
  }
  next();
});

app.get("/api/health", (req, res) => {
  try {
    db.prepare("SELECT id FROM institutions LIMIT 1").get();
    res.json({ code: "SUCCESS", data: { status: "ok" }, errors: [] });
  } catch (error) {
    console.error(error);
    res.status(503).json({
      code: "UNAVAILABLE", data: null, errors: [{ message: "Database unavailable" }],
    });
  }
});

app.use((req, res, next) => {
  setTimeout(next, DELAY_MS);
});

app.get("/api/institutions", getInstitutions);
app.get("/api/institutions/:id", getInstitutionById);
app.get("/api/subway_stations", getDirectory("subway_stations"));
app.get("/api/types", getDirectory("types"));
app.get("/api/districts", getDirectory("districts"));

app.use((error, req, res, next) => {
  if (res.headersSent) return next(error);
  console.error(error);
  res.status(500).json({
    code: "INTERNAL_ERROR",
    data: null,
    errors: [{ message: "Internal server error" }],
  });
});
