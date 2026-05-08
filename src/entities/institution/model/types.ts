import type { SubwayStation } from "@/entities/subway-station";
import type { InstitutionType } from "@/entities/institution-type";
import type { District } from "@/entities/district";

export type GeoPoint = {
  lon: number;
  lat: number;
};

export type Institution = {
  id: number;
  name: string;
  point: GeoPoint;
  phones: string[];
  main_address: string;
  type: InstitutionType;
  subway_stations: SubwayStation[];
  district: District;
};
