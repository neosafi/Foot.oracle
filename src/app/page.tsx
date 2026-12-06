import { Hero } from "@/components/sections/Hero";
import { BrandIntro } from "@/components/sections/BrandIntro";
import { FeaturedPredictions } from "@/components/sections/FeaturedPredictions";
import { Statistics } from "@/components/sections/Statistics";
import { Competitions } from "@/components/sections/Competitions";
import { HowItWorks } from "@/components/sections/HowItWorks";
import { PredictionHistory } from "@/components/sections/PredictionHistory";
import { InstagramCommunity } from "@/components/sections/InstagramCommunity";
import { FAQ } from "@/components/sections/FAQ";
import { FinalCTA } from "@/components/sections/FinalCTA";

export default function Home() {
  return (
    <main>
      <Hero />
      <BrandIntro />
      <FeaturedPredictions />
      <Statistics />
      <Competitions />
      <HowItWorks />
      <PredictionHistory />
      <InstagramCommunity />
      <FAQ />
      <FinalCTA />
    </main>
  );
}
