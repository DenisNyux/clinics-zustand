import { API_BASE_URL } from "../config/config";
import { ApiEnvelope } from "../model/model";

export const fetchJson = async <T>(path: string): Promise<T> => {
  const url = `${API_BASE_URL}${path}`;
  const res = await fetch(url, { cache: "no-store" });

  if (!res.ok) {
    throw new Error(`Request failed: ${res.status} ${url}`);
  }

  const json = (await res.json()) as ApiEnvelope<T>;
  return json.data;
};
