import Hero from "../Componets/about/Hero";
import WhoWeAre from "../Componets/about/WhoWeAre";
import Experience from "../Componets/about/Experience";
import Strength from "../Componets/about/Strength";
import OurStory from "../Componets/about/OurStory";
import VisionMission from "../Componets/about/VisionMission";
import CoreValues from "../Componets/about/CoreValues";
import Capabilities from "../Componets/about/Capabilities";
import Approach from "../Componets/about/Approach";
import Products from "../Componets/about/Products";
import GlobalOutlook from "../Componets/about/GlobalOutlook";
import ClosingCta from "../Componets/about/ClosingCta";

// About Us page. All wording is in src/Componets/about/aboutContent.js.
export default function AboutUs() {
  return (
    <main className="about-page bg-white text-[#0b1b3f] antialiased">
      <Hero />
      <WhoWeAre />
      <Experience />
      <Strength />
      <OurStory />
      <VisionMission />
      <CoreValues />
      <Capabilities />
      <Approach />
      <Products />
      <GlobalOutlook />
      <ClosingCta />
    </main>
  );
}
