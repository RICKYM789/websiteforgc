"use client";

import React, { useState } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import HorizontalCarousel from "./HorizontalCarousel";
import { Sparkles, Scissors, Heart, GraduationCap, Check, ArrowRight, MessageCircle, Clock } from "lucide-react";
import { SERVICES, SALON_INFO, ServiceItem } from "@/data/salonData";

export default function ServicesSection() {
  const [activeTab, setActiveTab] = useState<'bridal' | 'hair' | 'beauty' | 'academy'>('bridal');

  const tabs = [
    { id: 'bridal', label: 'Bridal & Wedding', icon: Sparkles },
    { id: 'hair', label: 'Hair Services', icon: Scissors },
    { id: 'beauty', label: 'Beauty & Party', icon: Heart },
    { id: 'academy', label: 'Beauty Academy', icon: GraduationCap },
  ] as const;

  const filteredServices = SERVICES.filter((s) => s.category === activeTab);

  return (
    <section id="services" className="py-8 lg:py-12 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Heading */}
        <div className="text-center max-w-3xl mx-auto space-y-4">
          <div className="inline-flex items-center gap-2 bg-brand-accent px-4 py-1.5 rounded-full text-xs font-bold text-brand-primary uppercase tracking-widest">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Curated Luxury Offerings</span>
          </div>

          <h2 className="font-serif text-3xl sm:text-5xl font-bold text-brand-dark">
            Our Signature Salon Services & Courses in Palakkad
          </h2>

          <p className="text-sm sm:text-base text-brand-muted font-sans leading-relaxed">
            From regal bridal transformations and scalp-nourishing hair care to certified career courses at our beauty academy, explore our core offerings designed for confidence and excellence.
          </p>
        </div>

        {/* Category Navigation Tabs */}
        <div className="mt-6 lg:mt-10 flex justify-center">
          <div className="inline-flex flex-wrap items-center justify-center bg-white p-1.5 rounded-2xl shadow-sm border border-brand-secondary/30 gap-1 sm:gap-2">
            {tabs.map((tab) => {
              const IconComp = tab.icon;
              const isActive = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`flex items-center gap-2 px-4 sm:px-6 py-2.5 rounded-xl text-xs sm:text-sm font-semibold transition-all duration-300 ${
                    isActive
                      ? "plum-gradient-bg text-white shadow-md"
                      : "text-brand-dark hover:text-brand-primary hover:bg-brand-accent/40"
                  }`}
                >
                  <IconComp className={`w-4 h-4 ${isActive ? "text-brand-gold" : "text-brand-primary"}`} />
                  <span>{tab.label}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Service Cards Carousel */}
        <div className="mt-8 lg:mt-12">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeTab}
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.3 }}
            >
              <HorizontalCarousel autoPlay autoPlayInterval={4000}>
                {filteredServices.map((service) => (
                  <div
                    key={service.id}
                    className="px-2"
                  >
                    <div className="rose-card rounded-3xl overflow-hidden border border-brand-secondary/25 shadow-sm hover:shadow-luxury transition-all duration-500 flex flex-col group h-full">
                      {/* Image Header */}
                      <div className="relative h-56 w-full overflow-hidden bg-brand-cream">
                        <Image
                          src={service.image}
                          alt={service.name}
                          fill
                          style={{ objectPosition: '50% 35%' }}
                          className="object-cover group-hover:scale-105 transition-transform duration-700"
                          sizes="(max-width: 768px) 100vw, 400px"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-white/80 via-transparent to-transparent" />

                        {/* Badge Overlay */}
                        {service.popular && (
                          <span className="absolute top-4 left-4 gold-gradient-bg text-brand-dark px-3 py-1 rounded-full text-[11px] font-bold shadow-md uppercase tracking-wider">
                            Most Popular
                          </span>
                        )}

                        {service.duration && (
                          <span className="absolute top-4 right-4 bg-white/90 backdrop-blur-sm text-brand-dark px-2.5 py-1 rounded-full text-[11px] font-semibold flex items-center gap-1 shadow-sm">
                            <Clock className="w-3 h-3 text-brand-primary" />
                            <span>{service.duration}</span>
                          </span>
                        )}

                        <div className="absolute bottom-4 left-4 right-4">
                          <h3 className="font-serif text-xl font-bold text-brand-dark group-hover:text-brand-primary transition-colors">
                            {service.name}
                          </h3>
                          <p className="text-xs text-brand-muted line-clamp-1 italic font-serif">
                            "{service.tagline}"
                          </p>
                        </div>
                      </div>

                      {/* Card Content Body */}
                      <div className="p-5 sm:p-6 flex-1 flex flex-col justify-between space-y-3">
                        <div className="space-y-3">
                          <p className="text-xs text-brand-muted leading-relaxed font-sans">
                            {service.description}
                          </p>

                          {/* Benefits list */}
                          <div className="space-y-1.5 pt-1">
                            <p className="text-[11px] font-bold uppercase text-brand-dark tracking-wider">Key Highlights:</p>
                            {service.benefits.map((b, i) => (
                              <div key={i} className="flex items-start gap-2 text-xs text-brand-dark">
                                <Check className="w-3.5 h-3.5 text-black shrink-0 mt-0.5" />
                                <span>{b}</span>
                              </div>
                            ))}
                          </div>

                          {/* Ideal Customer Fit */}
                          <div className="bg-brand-accent/50 p-2.5 rounded-xl border border-brand-secondary/20">
                            <p className="text-[11px] text-brand-dark">
                              <strong className="text-brand-primary">Ideal for:</strong> {service.idealFor}
                            </p>
                          </div>
                        </div>

                      </div>
                    </div>
                  </div>
                ))}
              </HorizontalCarousel>
            </motion.div>
          </AnimatePresence>
        </div>

      </div>
    </section>
  );
}
