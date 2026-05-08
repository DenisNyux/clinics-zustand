import { fetchJson } from "@/shared/requests";
import type { District } from "@/entities/district";

export const getDistricts = () => fetchJson<District[]>("/districts");
