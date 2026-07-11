import Hero from "@/components/sections/Hero";
import Ecosystem from "@/components/sections/Ecosystem";
import Credibility from "@/components/sections/Credibility";
import WhoWeWorkWith from "@/components/sections/WhoWeWorkWith";
import Pillars from "@/components/sections/Pillars";
import WhyBZC from "@/components/sections/WhyBZC";
import TrustedBy from "@/components/sections/TrustedBy";
import ContactSection from "@/components/sections/ContactSection";

export default function Home() {
  return (
    <main className="flex-1 w-full flex flex-col">
      <Hero />
      <Ecosystem />
      <Credibility />
      <WhoWeWorkWith />
      <Pillars />
      <WhyBZC />
      <TrustedBy />
      <ContactSection />
    </main>
  );
}
