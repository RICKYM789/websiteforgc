"use client";

import React from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { Award, CheckCircle, Heart, MapPin, Sparkles } from "lucide-react";
import { SALON_INFO } from "@/data/salonData";

export default function AboutSection() {
  return (
    <section id="about" className="py-20 bg-white relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          
          {/* Image Showcase Grid */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-5 relative"
          >
            <div className="relative mx-auto max-w-md lg:max-w-none">
              <div className="relative rounded-3xl overflow-hidden shadow-2xl border-4 border-white aspect-[4/5]">
                <Image
                  src="/about-main.jpeg"
                  alt="Girls Corner Studio Story"
                  fill
                  className="object-cover"
                  sizes="(max-width: 768px) 100vw, 450px"
                />
              </div>

              {/* Inset Decorative Image Card */}
              <div className="absolute -bottom-8 -right-6 w-44 sm:w-52 aspect-square rounded-2xl overflow-hidden border-4 border-white shadow-luxury hidden sm:block">
                <Image
                  src="/about-accent.jpeg"
                  alt="Hairstyling Artistry"
                  fill
                  className="object-cover"
                  sizes="200px"
                />
              </div>

              {/* Badge Overlay */}
              <div className="absolute top-6 left-6 glass-card px-4 py-3 rounded-2xl shadow-md border border-white/60">
                <p className="text-xs font-bold text-brand-dark flex items-center gap-1.5">
                  <MapPin className="w-4 h-4 text-brand-gold" />
                  <span>NS Tower, Palakkad</span>
                </p>
                <p className="text-[11px] text-brand-muted mt-0.5">Opp. Pazhayakotta Masjid</p>
              </div>
            </div>
          </motion.div>

          {/* Brand Story Text */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-7 space-y-6"
          >
            <div className="inline-flex items-center gap-2 bg-brand-accent px-4 py-1.5 rounded-full text-xs font-bold text-brand-primary uppercase tracking-widest">
              <Sparkles className="w-3.5 h-3.5" />
              <span>Our Authentic Brand Story</span>
            </div>

            <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold text-brand-dark leading-tight">
              Where Passion for Beauty Meets{" "}
              <span className="gold-gradient-text italic">Unrivaled Artistry</span>
            </h2>

            <p className="text-base text-brand-muted leading-relaxed font-sans">
              Located conveniently at NS Tower near Victoria College in Palakkad, <strong className="text-brand-dark">Girls Corner Beauty Salon and Makeover Studio</strong> was born out of a simple, powerful belief: <em className="text-brand-primary">every woman deserves to feel confident, celebrated, and radiantly beautiful on her most cherished days.</em>
            </p>

            <p className="text-sm text-brand-muted leading-relaxed">
              Whether preparing a bride for her sacred wedding vows, styling a college student for a graduation gala, or mentoring aspiring beauticians in our certified academy, our team brings relentless perfectionism, soothing hospitality, and skin-first hygiene to every single appointment.
            </p>

            {/* Core Values / Features */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
              <div className="p-4 rounded-xl bg-brand-cream border border-brand-secondary/30">
                <div className="flex items-center gap-2 font-serif font-bold text-brand-dark text-base mb-1">
                  <Heart className="w-4 h-4 text-brand-primary" />
                  <span>Tailored Personal Attention</span>
                </div>
                <p className="text-xs text-brand-muted">
                  No copy-paste templates. We analyze face shape, skin undertone, and saree colors for a bespoke look.
                </p>
              </div>

              <div className="p-4 rounded-xl bg-brand-cream border border-brand-secondary/30">
                <div className="flex items-center gap-2 font-serif font-bold text-brand-dark text-base mb-1">
                  <Award className="w-4 h-4 text-brand-gold" />
                  <span>Academy Mentorship</span>
                </div>
                <p className="text-xs text-brand-muted">
                  Empowering future makeup artists with hands-on client practice and business startup guidance.
                </p>
              </div>
            </div>

            {/* Quote Box */}
            <div className="p-5 rounded-2xl bg-brand-accent/50 border-l-4 border-brand-primary text-xs sm:text-sm text-brand-dark italic font-serif leading-relaxed">
              "Our mission is not to alter how you look, but to accentuate the natural beauty and inner confidence that make you uniquely you."
            </div>

            {/* Call to Action */}
            <div className="pt-2 flex flex-wrap items-center gap-4">
              <a
                href="#services"
                className="plum-gradient-bg text-white px-7 py-3.5 rounded-full text-xs font-semibold shadow-luxury hover:opacity-95 transition-all"
              >
                Explore All Services
              </a>
              <a
                href={`https://wa.me/91${SALON_INFO.whatsapp}?text=${encodeURIComponent("Hi! I would like to book a consultation at Girls Corner Salon.")}`}
                target="_blank"
                rel="noopener noreferrer"
                className="text-xs font-semibold text-brand-primary hover:text-brand-dark flex items-center gap-1.5 transition-colors"
              >
                <span>Chat with Senior Stylist →</span>
              </a>
            </div>

          </motion.div>

        </div>
      </div>
    </section>
  );
}
