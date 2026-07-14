import { HeroSection } from "@/components/home/HeroSection";
import { RoadmapSection } from "@/components/home/RoadmapSection";
import { ImpactStats } from "@/components/home/ImpactStats";

export default function Home() {
  return (
    <div className="w-full flex flex-col">
      <HeroSection />
      <RoadmapSection />
      <ImpactStats />
    </div>
  );
}
