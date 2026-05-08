import { fetchJson } from "@/shared/requests";
import type { InstitutionType } from "@/entities/institution-type";

export const getTypes = () => fetchJson<InstitutionType[]>("/types");
