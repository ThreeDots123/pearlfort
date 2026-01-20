import HeroComponent from "./hero";
import NavigationComponent from "@/components/navigation";
import FeaturesComponent from "./features";
import WhyComeToUsComponent from "./why-come-to-us";
import WhatWeTreat from "./what-we-treat";
import About from "./about";
import Team from "./team";
import FAQ from "./frequently-asked-questions";

export default function HomeComponent() {
  return (
    <div className="relative">
      <NavigationComponent />
      <HeroComponent />
      <FeaturesComponent />
      <WhyComeToUsComponent />
      <WhatWeTreat />
      <About />
      <Team />
      <FAQ />
    </div>
  );
}
