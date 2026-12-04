import Hero from "@/components/sections/Hero";
import TapeMarquee from "@/components/sections/TapeMarquee";
import Intro from "@/components/sections/Intro";
import WorkRail from "@/components/sections/WorkRail";
import ServicesStack from "@/components/sections/ServicesStack";
import Journey from "@/components/sections/Journey";
import SpecSheet from "@/components/sections/SpecSheet";

import { getPhotos } from "@/lib/photo";

export default function Home() {
  const { bust: photo } = getPhotos();
  return (
    <>
      <Hero photo={photo} />
      <TapeMarquee />
      <Intro photo={photo} />
      <WorkRail />
      <ServicesStack />
      <Journey />
      <SpecSheet />
    </>
  );
}
