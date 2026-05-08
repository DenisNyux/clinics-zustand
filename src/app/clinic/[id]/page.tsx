import { notFound } from "next/navigation";
import { getInstitutionById } from "@/entities/institution";
import type { Institution } from "@/entities/institution";
import { ClinicPage } from "@/views/clinic";

type PageProps = {
  params: Promise<{ id: string }>;
};

export default async function Page({ params }: PageProps) {
  const { id } = await params;

  let institution: Institution;
  try {
    institution = await getInstitutionById(id);
  } catch {
    notFound();
  }

  return <ClinicPage institution={institution} />;
}
