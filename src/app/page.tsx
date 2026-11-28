import Hero from "@/components/Hero";
import ExploreWorld from "@/components/ExploreWorld";
import About from "@/components/About";
import Engineer from "@/components/Engineer";
import OptimizerLabPreview from "@/components/optimizer-lab/OptimizerLabPreview";
import Dancer from "@/components/Dancer";
import Artist from "@/components/Artist";
import Creator from "@/components/Creator";

export default function Home() {
  return (
    <main>
      <Hero />
      <ExploreWorld />
      <About />
      <Engineer />
      <OptimizerLabPreview />
      <Dancer />
      <Artist />
      <Creator />
    </main>
  );
}
