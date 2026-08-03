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
import Footer from "@/components/Footer";
import BeautyAcademySection from "@/components/BeautyAcademySection";

export default function HomePage() {
  return (
    <div className="h-dvh overflow-hidden flex flex-col bg-gradient-to-br from-[#F8EDEB] via-[#F1DEDB] to-[#E8D3D0]">
      <Navbar />
      <main
        id="site-main"
        className="flex-1 overflow-y-auto overflow-x-hidden scroll-smooth scroll-pt-24"
      >
        <Hero />
        <TrustBar />
        <AboutSection />
        <StatsSection />
        <ServicesSection />
        <BridalExperience />
        <BeautyAcademySection />
        <GallerySection />
        <TestimonialsSection />
        <FAQSection />
        <ContactSection />
        <Footer />
      </main>
    </div>
  );
}
