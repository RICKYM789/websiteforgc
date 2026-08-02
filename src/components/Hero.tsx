"use client";

import React from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { Phone, MessageCircle, Sparkles, Award, GraduationCap, CheckCircle2 } from "lucide-react";
import { SALON_INFO } from "@/data/salonData";
import { GoldenStar } from "@/components/GoldenStar";

export default function Hero() {
  return (
<section className="relative overflow-hidden pt-4 pb-10 lg:pt-8 lg:pb-12">      {/* Decorative Blur Orbs */}
      <div className="absolute top-0 right-0 -mr-20 -mt-20 w-96 h-96 rounded-full bg-brand-primary/25 blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-0 -ml-20 -mb-20 w-96 h-96 rounded-full bg-brand-gold/15 blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
<div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-6 items-center">          
          {/* Left Hero Content */}
          <motion.div
            initial={{ opacity: 0, y: 25 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-7 space-y-6 text-center lg:text-left"
          >
            {/* Top Rating & Specialization Badges */}
            <div className="flex flex-wrap items-center justify-center lg:justify-start gap-3">
              <span className="inline-flex items-center gap-1.5 bg-[#2C1810] border border-brand-secondary/40 shadow-sm px-3.5 py-1.5 rounded-full text-xs font-semibold text-[#F4D03F]">
                <GoldenStar className="w-3.5 h-3.5" />
                <span>{SALON_INFO.googleRating} Rated on Google</span>
              </span>

              <span className="inline-flex items-center gap-1.5 bg-[#2C1810] border border-brand-secondary/30 px-3.5 py-1.5 rounded-full text-xs font-semibold text-brand-primary text-[#F4D03F]">
                <Award className="w-3.5 h-3.5 text-brand-primary" />
                <span>Palakkad's #1 Bridal Specialist</span>
              </span>

              
            </div>

            {/* Main Headline */}
            <h1 className="font-serif text-2xl sm:text-2xl lg:text-2xl font-bold tracking-tight text-brand-cream leading-[1.15]">
              Bridal Makeovers That Make Your Special Day{" "}
              <span className="relative inline-block shine-sweep">
                <span className="gold-gradient-text italic font-serif">Unforgettable</span>
                <span aria-hidden className="shine-bar" />
              </span>
            </h1>

            {/* Subheadline */}
            <p className="text-base sm:text-lg text-brand-cream/70 max-w-2xl mx-auto lg:mx-0 leading-relaxed font-sans">
              Welcome to <strong className="text-brand-cream font-semibold">Girls Corner Beauty Salon & Makeover Studio</strong> in Palakkad. We combine expert artistry, skin-first hygiene, and bespoke styling so you look radiant, natural, and timelessly elegant.
            </p>

            {/* Highlighted Psychology Bullet Points */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 max-w-xl mx-auto lg:mx-0 text-left pt-2">
              {[
                "100% Natural Finish (No Cakey Look)",
                "Sweat-Proof 16-Hour HD Makeup",
                "Expert Silk Saree Draping & Hair Design",
                "Certified Professional Beautician Academy",
              ].map((item, idx) => (
                <div key={idx} className="flex items-center gap-2 text-xs sm:text-sm font-medium text-brand-cream">
                  <CheckCircle2 className="w-4 h-4 text-brand-gold shrink-0" />
                  <span>{item}</span>
                </div>
              ))}
            </div>

            {/* CTA Buttons */}
            

            
          </motion.div>

          {/* Right Hero Showcase Cards & Image */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="lg:col-span-5 relative"
          >
            <div className="relative mx-auto max-w-md lg:max-w-none">
              {/* Main Image Frame with Gold Border accent */}
<div className="relative rounded-3xl overflow-hidden shadow-2xl border-4 border-white aspect-[5/4]">                <Image
                  src="/hero.jpeg"
                  alt="Bridal Makeover Studio Palakkad - Girls Corner"
                  fill
                  priority
                  className="object-cover object-top hover:scale-105 transition-transform duration-700"
                  sizes="(max-width: 768px) 100vw, 500px"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-brand-dark/60 via-transparent to-transparent" />
              </div>

              {/* Floating Glassmorphism Badge 1 - Satisfaction Rate */}
              <motion.div
                animate={{ y: [0, -6, 0] }}
                transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                className="absolute -top-4 -left-4 sm:-left-6 glass-card p-4 rounded-2xl shadow-luxury max-w-[210px] hidden sm:block"
              >
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl gold-gradient-bg flex items-center justify-center text-white font-bold shadow-md">
                    <Sparkles className="w-5 h-5 text-brand-dark" />
                  </div>
                  <div>
                    <p className="text-xs font-bold text-brand-cream">1,200+ Brides</p>
                    <p className="text-[11px] text-brand-muted">Styled for their special day in Kerala</p>
                  </div>
                </div>
              </motion.div>

              {/* Floating Glassmorphism Badge 2 - Academy Badge */}
              <motion.div
                animate={{ y: [0, 6, 0] }}
                transition={{ duration: 4, repeat: Infinity, ease: "easeInOut", delay: 2 }}
                className="absolute -bottom-6 -right-4 sm:-right-6 glass-card p-4 rounded-2xl shadow-luxury max-w-[220px]"
              >
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl plum-gradient-bg flex items-center justify-center text-brand-gold font-bold shadow-md">
                    <GraduationCap className="w-5 h-5" />
                  </div>
                  <div>
                    <p className="text-xs font-bold text-brand-cream">Beauty Academy</p>
                    <p className="text-[11px] text-brand-muted">450+ Certified Alumni</p>
                  </div>
                </div>
              </motion.div>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
