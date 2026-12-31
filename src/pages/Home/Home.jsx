import ScrollLine from "../../components/ScrollLine/ScrollLine.jsx";
import AppSection from "./components/AppSection.jsx";
import FeatureSection from "./components/FeatureSection.jsx";
import Hero from "./components/Hero.jsx";
import Stats from "./components/Stats.jsx";
import TestimonialSection from "./components/Testimonial.jsx";
import TextSection from "./components/TextSection.jsx";

export default function Home() {
  return (
    <main className="min-h-svh bg-black">
      <ScrollLine>
        <Hero />
        <TextSection />
        <Stats />
        <FeatureSection/>
        <AppSection />
      </ScrollLine>
      <TestimonialSection/>
    </main>
  );
}
