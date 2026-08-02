import React from "react";
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import TrustBar from "@/components/TrustBar";
import AboutSection from "@/components/AboutSection";
import StatsSection from "@/components/StatsSection";
import ServicesSection from "@/components/ServicesSection";
import BridalExperience from "@/components/BridalExperience";
import GallerySection from "@/components/GallerySection";
import TestimonialsSection from "@/components/TestimonialsSection";
import FAQSection from "@/components/FAQSection";
import ContactSection from "@/components/ContactSection";

export default function HomePage() {
  return (
    <main className="min-h-screen bg-gradient-to-br from-[#241019] via-[#331526] to-[#451B33]">
      <Navbar />
      <Hero />
      <TrustBar />
      <AboutSection />
      <StatsSection />
      <ServicesSection />
      <BridalExperience />
      <GallerySection />
      <TestimonialsSection />
      <FAQSection />
      <ContactSection />
    </main>
  );
}
