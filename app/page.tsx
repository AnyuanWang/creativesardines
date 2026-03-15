import Hero from "@/components/Hero";
import QuickIntro from "@/components/QuickIntro";
import FeaturedWork from "@/components/FeaturedWork";
import Capabilities from "@/components/Capabilities";
import AboutTeaser from "@/components/AboutTeaser";
import ContactCTA from "@/components/ContactCTA";

export default function Home() {
  return (
    <>
      <Hero />
      <QuickIntro />
      <FeaturedWork />
      <Capabilities />
      <AboutTeaser />
      <ContactCTA />
    </>
  );
}
