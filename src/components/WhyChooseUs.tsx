"use client";

import React from "react";
import { motion } from "framer-motion";
import { Sparkles, ShieldCheck, HeartHandshake, Eye, Award, CheckCircle2, Clock, Zap } from "lucide-react";
import Tilt3D from "@/components/Tilt3D";

export default function WhyChooseUs() {
  const reasons = [
    {
      icon: Eye,
      title: "100% Natural Finish Assurance",
      description: "We enhance your features naturally. Never cakey, artificial, or heavy in real life or under photography.",
    },
    {
      icon: Clock,
      title: "16-Hour Sweat-Proof Longevity",
      description: "Formulated using luxury waterproof sealants to withstand long Muhurtham rituals and stage heat.",
    },
    {
      icon: Sparkles,
      title: "Precision Saree & Hair Draping",
      description: "Crisp, pin-less look pleating anchored securely so you move, sit, and dance with effortless posture.",
    },
    {
      icon: ShieldCheck,
      title: "100% Hygienic & Skin-Safe",
      description: "Only sanitized luxury tools and dermatologically tested international products touch your skin.",
    },
    {
      icon: HeartHandshake,
      title: "Pre-Wedding Trial Comfort",
      description: "Test foundation shades, lip colors, and hairstyles before your wedding so you enter your day stress-free.",
    },
    {
      icon: Award,
      title: "Best Academy Training",
      description: "Our academy provides hands-on client practice on live models with job placement support.",
    },
  ];

  return (
    <section className="py-20 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Left Header content */}
          <div className="lg:col-span-5 space-y-6">
            <div className="inline-flex items-center gap-2 bg-white/10 border border-white/10 px-4 py-1.5 rounded-full text-xs font-bold text-brand-secondary uppercase tracking-widest">
              <Sparkles className="w-3.5 h-3.5" />
              <span>Why Women Trust Girls Corner</span>
            </div>

            <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold text-brand-cream leading-tight">
              Designed Around Your <span className="gold-gradient-text italic">Peace of Mind</span>
            </h2>

            <p className="text-sm sm:text-base text-brand-muted leading-relaxed font-sans">
              We understand the anxiety brides and salon clients face: <em className="text-brand-cream font-medium font-serif">"Will I look like myself?" "Will my saree stay neat?" "Will the makeup last all night?"</em>
            </p>

            <p className="text-xs sm:text-sm text-brand-muted leading-relaxed">
              At Girls Corner Palakkad, we have perfected every stage of the beauty experience to turn those worries into absolute confidence.
            </p>

            <div className="p-6 rounded-2xl plum-gradient-bg text-white space-y-3 shadow-luxury">
              <p className="font-serif text-lg font-bold text-brand-gold flex items-center gap-2">
                <Zap className="w-5 h-5" />
                <span>Our Gold Standard Commitment</span>
              </p>
              <p className="text-xs text-gray-200 leading-relaxed font-sans">
                Every service begins with a personal skin & style analysis to ensure complete harmony with your outfit, skin tone, and personal comfort.
              </p>
            </div>
          </div>

          {/* Right Grid of Reasons */}
          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-6">
            {reasons.map((item, idx) => {
              const IconComponent = item.icon;
              return (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: idx * 0.1 }}
                  className="[perspective:1000px]"
                >
                  <Tilt3D intensity={10}>
                    <div className="p-6 rounded-2xl bg-white/5 hover:bg-white/10 border border-white/10 hover:shadow-luxury transition-all duration-300 group h-full">
                      <div className="w-10 h-10 rounded-xl bg-brand-primary/20 border border-brand-secondary/20 flex items-center justify-center text-brand-secondary shadow-sm group-hover:scale-110 group-hover:bg-brand-primary group-hover:text-brand-gold transition-all duration-300 mb-4">
                        <IconComponent className="w-5 h-5" />
                      </div>
                      <h3 className="font-serif text-base font-bold text-brand-cream group-hover:text-brand-secondary transition-colors">
                        {item.title}
                      </h3>
                      <p className="text-xs text-brand-muted mt-2 leading-relaxed">
                        {item.description}
                      </p>
                    </div>
                  </Tilt3D>
                </motion.div>
              );
            })}
          </div>

        </div>

      </div>
    </section>
  );
}
