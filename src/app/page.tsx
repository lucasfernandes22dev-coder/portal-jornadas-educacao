import { HomeHighlight } from "@/components/home-highlight";
import {
  InstitutionalHero,
  InstitutionalStrip,
} from "@/components/original-intro";
import { HomeSections } from "@/components/home-sections";

export default function Home() {
  return (
    <>
      <HomeHighlight fallback={<InstitutionalHero />} />
      <InstitutionalStrip />
      <HomeSections />
    </>
  );
}
