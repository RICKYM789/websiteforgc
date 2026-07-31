"use client";

import React from "react";
import { Sparkles, GraduationCap, HeartHandshake, ShieldCheck } from "lucide-react";

export default function TrustBar() {
  const pillars = [
    {
      icon: Sparkles,
      title: "Bridal Specialists",
      description: "Custom HD makeovers, flawless saree draping & hair sculpting",
    },
    {
      icon: GraduationCap,
      title: "Beauty Academy",
      description: "Hands-on certified beautician & professional makeup courses",
    },
    {
      icon: HeartHandshake,
      title: "Personalized Care",
      description: "One-on-one consultations & dedicated skin sensitivity tests",
    },
    {
      icon: ShieldCheck,
      title: "Hygienic & Premium",
      description: "International standard luxury products & sanitization protocols",
    },
  ];

  return (
    <section className="bg-white border-y border-brand-accent/80 py-8 relative z-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
          {pillars.map((pillar, idx) => {
            const IconComp = pillar.icon;
            return (
              <div
                key={idx}
                className="flex items-start gap-4 p-4 rounded-2xl bg-brand-cream/60 hover:bg-brand-accent/40 border border-brand-secondary/20 transition-all duration-300 group"
              >
                <div className="w-12 h-12 rounded-xl plum-gradient-bg flex items-center justify-center text-brand-gold shrink-0 shadow-md group-hover:scale-110 transition-transform">
                  <IconComp className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="font-serif text-base font-bold text-brand-dark group-hover:text-brand-primary transition-colors">
                    {pillar.title}
                  </h3>
                  <p className="text-xs text-brand-muted mt-1 leading-relaxed">
                    {pillar.description}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
