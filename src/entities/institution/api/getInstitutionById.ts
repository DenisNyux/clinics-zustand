import { fetchJson } from "@/shared/requests";
import type { Institution } from "../model/types";

export const getInstitutionById = (id: string): Promise<Institution> =>
  fetchJson<Institution>(`/institutions/${id}`);
