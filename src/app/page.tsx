import { HomeHighlight } from "@/components/home-highlight";
import {
  InstitutionalHero,
  InstitutionalStrip,
} from "@/components/original-intro";
import { portalToday } from "@/lib/highlights";
import { HomeSections } from "@/components/home-sections";

export default function Home() {
  return (
    <>
      <HomeHighlight today={portalToday()} fallback={<InstitutionalHero />} />
      <InstitutionalStrip />
      <HomeSections />
    </>
  );
}
