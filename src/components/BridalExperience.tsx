"use client";

import React from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { Sparkles, CalendarCheck, Palette, Sparkle, Crown, Heart, CheckCircle2, MessageCircle } from "lucide-react";
import { SALON_INFO } from "@/data/salonData";

export default function BridalExperience() {
  const steps = [
    {
      num: "01",
      title: "Bespoke Consultation",
      desc: "We analyze your wedding saree colors, jewelry, face structure, and personal preferences to map out your dream bridal aesthetic.",
      icon: CalendarCheck,
    },
    {
      num: "02",
      title: "Pre-Wedding Trial Look",
      desc: "Test foundation tones, lip shades, and hairstyle variations beforehand so you enter your wedding morning feeling 100% confident.",
      icon: Palette,
    },
    {
      num: "03",
      title: "Radiance Skin Prep",
      desc: "Deep hydrating skin prep to ensure foundation glides seamlessly and resists Palakkad humidity all day long.",
      icon: Sparkles,
    },
    {
      num: "04",
      title: "16-Hr HD Makeup Artistry",
      desc: "High-definition camera-ready makeup application optimized for bright studio lighting and high-res videography.",
      icon: Crown,
    },
    {
      num: "05",
      title: "Hair Sculpting & Gajra",
      desc: "Jasmine flower weaving, traditional braids, or modern buns secured firmly with professional heat & hold protectants.",
      icon: Sparkle,
    },
    {
      num: "06",
      title: "Saree Draping & Reveal",
      desc: "Crisp Kanchipuram silk pleating anchored pin-free for complete movement ease. The breathtaking final reveal!",
      icon: Heart,
    },
  ];

  return (
    <section id="bridal" className="py-20 plum-gradient-bg text-white relative overflow-hidden">
      {/* Decorative Orbs */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-brand-gold/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-brand-secondary/10 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Title */}
        <div className="text-center max-w-3xl mx-auto space-y-4">
          <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-sm border border-brand-gold/30 px-4 py-1.5 rounded-full text-xs font-bold text-brand-gold uppercase tracking-widest">
            <Crown className="w-3.5 h-3.5" />
            <span>The Signature Bridal Journey</span>
          </div>

          <h2 className="font-serif text-3xl sm:text-5xl font-bold text-white">
            Your Seamless <span className="gold-gradient-text italic font-serif">Bridal Makeover Experience</span>
          </h2>

          <p className="text-sm sm:text-base text-gray-300 font-sans leading-relaxed">
            From the initial consultation to the final mirror reveal, explore our meticulous 6-step bridal process designed for perfection and peace of mind.
          </p>
        </div>

        {/* Visual Timeline Grid */}
        <div className="mt-16 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {steps.map((step, idx) => {
            const IconComponent = step.icon;
            return (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 25 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
                className="bg-white/10 backdrop-blur-md rounded-3xl p-6 border border-white/15 hover:border-brand-gold/50 hover:bg-white/15 transition-all duration-300 group flex flex-col justify-between"
              >
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <span className="font-serif text-3xl font-bold gold-gradient-text">
                      {step.num}
                    </span>
                    <div className="w-10 h-10 rounded-xl bg-white/10 border border-brand-gold/30 flex items-center justify-center text-brand-gold group-hover:scale-110 transition-transform">
                      <IconComponent className="w-5 h-5" />
                    </div>
                  </div>

                  <h3 className="font-serif text-xl font-bold text-white group-hover:text-brand-gold transition-colors">
                    {step.title}
                  </h3>

                  <p className="text-xs text-gray-300 leading-relaxed font-sans">
                    {step.desc}
                  </p>
                </div>

                <div className="pt-4 mt-4 border-t border-white/10 flex items-center gap-1.5 text-[11px] font-semibold text-brand-gold">
                  <CheckCircle2 className="w-3.5 h-3.5" />
                  <span>Girls Corner Assurance Guarantee</span>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* CTA Card */}
        <div className="mt-16 bg-white/15 backdrop-blur-lg border border-brand-gold/30 rounded-3xl p-8 text-center max-w-4xl mx-auto space-y-4 shadow-luxury">
          <h3 className="font-serif text-2xl sm:text-3xl font-bold text-white">
            Planning Your Wedding in Palakkad or Nearby?
          </h3>
          <p className="text-xs sm:text-sm text-gray-200 max-w-2xl mx-auto font-sans leading-relaxed">
            Reserve your bridal dates early to secure one-on-one consultation with our senior bridal makeover artists. We also provide venue travel across Kerala!
          </p>
          <div className="pt-2 flex flex-col sm:flex-row items-center justify-center gap-4">
            <a
              href={`https://wa.me/91${SALON_INFO.whatsapp}?text=${encodeURIComponent("Hi Girls Corner! I would like to book a bridal consultation for my upcoming wedding.")}`}
              target="_blank"
              rel="noopener noreferrer"
              className="gold-gradient-bg text-brand-dark px-8 py-3.5 rounded-full font-bold text-sm shadow-gold hover:opacity-95 transition-all flex items-center gap-2"
            >
              <MessageCircle className="w-4 h-4" />
              <span>Book Bridal Dates on WhatsApp</span>
            </a>
          </div>
        </div>

      </div>
    </section>
  );
}
