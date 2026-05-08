import type { SelectOption } from "@/shared/select";

export type InstitutionType = {
  id: number;
  name: string;
  slug: string;
};

export type TypeOption = SelectOption & {
  slug: string;
};
