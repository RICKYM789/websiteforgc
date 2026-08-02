"use client";

import React from "react";
import { Sparkles, GraduationCap, HeartHandshake, ShieldCheck } from "lucide-react";
import Tilt3D from "@/components/Tilt3D";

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
    <section className="border-y border-brand-secondary/20 py-8 relative z-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
          {pillars.map((pillar, idx) => {
            const IconComp = pillar.icon;
            return (
              <Tilt3D key={idx} intensity={8}>
                <div
                  className="flex items-start gap-4 p-4 rounded-2xl bg-white/5 hover:bg-white/10 border border-white/10 transition-all duration-300 group h-full"
                >
                  <div className="w-12 h-12 rounded-xl plum-gradient-bg flex items-center justify-center text-brand-gold shrink-0 shadow-md group-hover:scale-110 transition-transform">
                    <IconComp className="w-6 h-6" />
                  </div>
                  <div>
                    <h3 className="font-serif text-base font-bold text-brand-cream group-hover:text-brand-secondary transition-colors">
                      {pillar.title}
                    </h3>
                    <p className="text-xs text-brand-muted mt-1 leading-relaxed">
                      {pillar.description}
                    </p>
                  </div>
                </div>
              </Tilt3D>
            );
          })}
        </div>
      </div>
    </section>
  );
}
