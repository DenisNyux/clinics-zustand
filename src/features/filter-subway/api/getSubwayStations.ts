import { fetchJson } from "@/shared/requests";
import type { SubwayStation } from "@/entities/subway-station";

export const getSubwayStations = () =>
  fetchJson<SubwayStation[]>("/subway_stations");
