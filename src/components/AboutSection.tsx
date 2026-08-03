"use client";

import React from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { Award, CheckCircle, Heart, MapPin, Sparkles,MessageCircle  } from "lucide-react";
import { SALON_INFO } from "@/data/salonData";

export default function AboutSection() {
  return (
<section
  id="about"
  className="py-4 lg:py-6 relative overflow-hidden"
>      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-3 lg:gap-4 items-center">
          
          {/* Image Showcase Grid */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-5 relative"
          >
            <div className="relative mx-auto max-w-[240px] lg:max-w-[400px]">              <div className="relative rounded-2xl overflow-hidden shadow-xl border-4 border-white aspect-square">
                <Image
                  src="/about-main.jpeg"
                  alt="Girls Corner Studio Story"
                  fill
                  className="object-cover object-center"
                  sizes="(max-width: 768px) 100vw, 450px"
                />
              </div>

              {/* Badge Overlay */}
              <div className="absolute top-4 left-4 glass-card px-3 py-2 rounded-xl shadow-md border border-white/60">
                <p className="text-xs font-bold text-brand-dark flex items-center gap-1.5">
                  <MapPin className="w-3.5 h-3.5 text-brand-gold" />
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
className="lg:col-span-7 space-y-1"          >
          

            <h2 className="font-serif text-lg sm:text-xl lg:text-2xl font-bold text-brand-dark leading-tight">
              Where Passion for Beauty Meets{" "}
              <span className="gold-gradient-text italic">Unrivaled Artistry</span>
            </h2>

            <p className="text-sm text-brand-muted leading-relaxed font-sans">
              Located conveniently at NS Tower near Victoria College in Palakkad, <strong className="text-brand-dark">Girls Corner Beauty Salon and Makeover Studio</strong> was born out of a simple, powerful belief: <em className="text-brand-primary">every woman deserves to feel confident, celebrated, and radiantly beautiful on her most cherished days.</em>
            </p>

            <p className="text-xs sm:text-sm text-brand-muted leading-relaxed">
              Whether preparing a bride for her sacred wedding vows, styling a college student for a graduation gala, or mentoring aspiring beauticians in our certified academy, our team brings relentless perfectionism, soothing hospitality, and skin-first hygiene to every single appointment.
            </p>

            {/* Core Values / Features */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
              <div className="p-2.5 rounded-xl rose-card border border-brand-secondary/30">
                <div className="flex items-center gap-2 font-serif font-bold text-brand-dark text-xs mb-1">
                  <span className="w-7 h-7 rounded-lg bg-white/40 flex items-center justify-center shrink-0">
                    <Heart className="w-3.5 h-3.5 text-brand-dark" />
                  </span>
                  <span>Tailored Personal Attention</span>
                </div>
                <p className="text-[11px] text-brand-muted">
                  No copy-paste templates. We analyze face shape, skin undertone, and saree colors for a bespoke look.
                </p>
              </div>

              <div className="p-2.5 rounded-xl rose-card border border-brand-secondary/30">
                <div className="flex items-center gap-2 font-serif font-bold text-brand-dark text-xs mb-1">
                  <span className="w-7 h-7 rounded-lg bg-white/40 flex items-center justify-center shrink-0">
                    <Award className="w-3.5 h-3.5 text-brand-gold" />
                  </span>
                  <span>Academy Mentorship</span>
                </div>
                <p className="text-[11px] text-brand-muted">
                  Empowering future makeup artists with hands-on client practice and business startup guidance.
                </p>
              </div>
            </div>

            {/* Quote Box */}
            <div className="p-3 rounded-2xl bg-brand-accent/50 border-l-4 border-brand-primary text-xs  text-brand-dark italic font-serif leading-relaxed">
              "Our mission is not to alter how you look, but to accentuate the natural beauty and inner confidence that make you uniquely you."
            </div>

            {/* Call to Action */}
            <div className="pt-1 flex flex-wrap items-center gap-2">
              <a
                href="#services"
                className="plum-gradient-bg text-white px-4 py-2.5 rounded-full text-xs font-semibold shadow-luxury hover:opacity-95 transition-all"
              >
                Explore All Services
              </a>
              <a
              href={`https://wa.me/91${SALON_INFO.whatsapp}?text=${encodeURIComponent("Hi Girls Corner! I would like to book a bridal consultation for my upcoming wedding.")}`}
              target="_blank"
              rel="noopener noreferrer"
              className="gold-gradient-bg text-brand-dark px-4 py-2 rounded-full font-bold text-sm shadow-gold hover:opacity-95 transition-all flex items-center gap-2"
            >
              <MessageCircle className="w-4 h-4" />
              <span>Book Bridal Dates on WhatsApp</span>
            </a>
          
              
            </div>

          </motion.div>

        </div>
      </div>
    </section>
  );
}
