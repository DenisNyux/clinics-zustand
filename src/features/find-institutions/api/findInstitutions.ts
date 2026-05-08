import { fetchJson } from "@/shared/requests";
import type { Institution } from "@/entities/institution";
import type { FindInstitutionsParams } from "../model/types";

export const findInstitutions = (
  params: FindInstitutionsParams = {},
): Promise<Institution[]> => {
  const qs = new URLSearchParams();

  if (params.search) qs.set("search", params.search);
  if (params.subway) qs.set("subway", params.subway);
  if (params.type) qs.set("type", params.type);
  if (params.district) qs.set("district", params.district);

  const query = qs.toString();
  const path = query ? `/institutions?${query}` : `/institutions`;

  return fetchJson<Institution[]>(path);
};
