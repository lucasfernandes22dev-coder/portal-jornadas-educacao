import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { FormationPage } from "@/components/formation-page";
import { FormationProfilePage } from "@/components/institutional/formacao/formation-profile-page";
import { publicFormations } from "@/data/formations";
import { formationContent, formationProfile } from "@/data/institutional";

type Props = { params: Promise<{ id: string }> };
const find = async ({ params }: Props) => {
  const { id } = await params;
  return publicFormations.find((item) => item.id === id);
};
export async function generateMetadata(props: Props): Promise<Metadata> {
  return { title: (await find(props))?.title };
}
export default async function Formacao(props: Props) {
  const formation = await find(props);
  if (!formation) notFound();
  const profile = formationProfile(formation.id);
  if (profile) return <FormationProfilePage formation={formation} profile={profile} />;
  return (
    <FormationPage
      formation={formation}
      content={formationContent(formation.id)}
    />
  );
}
