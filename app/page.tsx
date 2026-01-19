"use client";

import { brandStory } from "@/data/experiences";
import { Navbar } from "@/components/Navbar";
import { HeroSection } from "@/components/HeroSection";
import { SensoryScroll } from "@/components/SensoryScroll";
import { DetailsSection } from "@/components/DetailsSection";
import { Footer } from "@/components/Footer";

export default function Home() {
  return (
    <main className="relative">
      <Navbar />

      {/* Hero Section */}
      <HeroSection />

      {/* Brand Story Section */}
      <section id="nossa-historia" className="relative">
        {/* Sensory Scroll Experience */}
        <SensoryScroll data={brandStory} />

        {/* Details Section with FAQ-style info */}
        <DetailsSection data={brandStory} />
      </section>

      {/* Footer */}
      <Footer />
    </main>
  );
}
