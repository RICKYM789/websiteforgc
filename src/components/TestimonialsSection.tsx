"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import { Quote, CheckCircle2, MessageCircle, Sparkles } from "lucide-react";
import { TESTIMONIALS, SALON_INFO } from "@/data/salonData";
import { GoldenStar } from "@/components/GoldenStar";
import Tilt3D from "@/components/Tilt3D";
import HorizontalCarousel from "./HorizontalCarousel";

export default function TestimonialsSection() {
  const [selectedFilter, setSelectedFilter] = useState<string>("All");

  const filterOptions = ["All", "Bridal Makeover", "Beauty Academy", "Hair Treatment", "Party Makeup"];

  const filteredTestimonials = selectedFilter === "All"
    ? TESTIMONIALS
    : TESTIMONIALS.filter((t) => t.serviceCategory === selectedFilter);

  return (
    <section id="testimonials" className="py-8 lg:py-12 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Title */}
        <div className="text-center max-w-3xl mx-auto space-y-4">
          <div className="inline-flex items-center gap-2 bg-brand-accent px-4 py-1.5 rounded-full text-xs font-bold text-brand-primary uppercase tracking-widest">
            <GoldenStar className="w-3.5 h-3.5" />
            <span>Verified Customer Feedback</span>
          </div>

          <h2 className="font-serif text-3xl sm:text-5xl font-bold text-brand-dark">
            Stories of Joy & <span className="gold-gradient-text italic">Confidence</span>
          </h2>

          <p className="text-sm sm:text-base text-brand-muted font-sans leading-relaxed">
            Read authentic experiences from brides, salon clients, and academy students who trusted Girls Corner Beauty Studio in Palakkad.
          </p>

          {/* Overall Rating Badge */}
          <div className="pt-2 flex items-center justify-center gap-2">
            <div className="flex text-brand-gold">
              {[...Array(5)].map((_, i) => (
                <GoldenStar key={i} className="w-4 h-4" />
              ))}
            </div>
            <span className="text-sm font-bold text-brand-dark">{SALON_INFO.googleRating} out of 5.0</span>
            <span className="text-xs text-brand-muted">({SALON_INFO.googleReviewCount}+ Verified Reviews)</span>
          </div>
        </div>

        {/* Filter Pills */}
        <div className="mt-6 lg:mt-8 flex flex-wrap justify-center gap-2">
          {filterOptions.map((opt) => (
            <button
              key={opt}
              onClick={() => setSelectedFilter(opt)}
              className={`px-4 py-1.5 rounded-full text-xs font-semibold transition-all ${
                selectedFilter === opt
                  ? "plum-gradient-bg text-white shadow-sm"
                  : "bg-brand-cream text-brand-dark hover:bg-brand-accent/60 border border-brand-secondary/20"
              }`}
            >
              {opt}
            </button>
          ))}
        </div>

        {/* Reviews Carousel */}
        <div className="mt-8 lg:mt-12">
          <HorizontalCarousel>
            {filteredTestimonials.map((testimonial, idx) => (
              <div key={testimonial.id} className="px-2">
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.35, delay: idx * 0.05 }}
                  className="[perspective:1000px]"
                >
                  <Tilt3D intensity={8}>
                    <div className="rose-card rounded-3xl p-5 sm:p-8 border border-brand-secondary/30 shadow-sm hover:shadow-luxury transition-all duration-300 flex flex-col justify-between relative group h-full">
                      <div className="space-y-4">
                        {/* Rating & Quote Icon */}
                        <div className="flex items-center justify-between">
                          <div className="flex text-brand-gold">
                            {[...Array(testimonial.rating)].map((_, i) => (
                              <GoldenStar key={i} className="w-4 h-4" />
                            ))}
                          </div>
                          <Quote className="w-8 h-8 text-brand-secondary/40 group-hover:text-brand-primary/30 transition-colors" />
                        </div>

                        {/* Comment Text */}
                        <p className="text-sm text-brand-dark leading-relaxed font-sans italic">
                          "{testimonial.comment}"
                        </p>
                      </div>

                      {/* Client Info Footer */}
                      <div className="pt-6 mt-6 border-t border-brand-secondary/20 flex items-center justify-between">
                        <div>
                          <h4 className="font-serif font-bold text-brand-dark text-base">
                            {testimonial.name}
                          </h4>
                          <p className="text-xs text-brand-muted">
                            {testimonial.role} • <span className="text-brand-primary">{testimonial.location}</span>
                          </p>
                        </div>

                        <div className="text-right">
                          <span className="inline-flex items-center gap-1 text-[10px] font-bold text-emerald-700 bg-emerald-100 px-2 py-0.5 rounded-full">
                            <CheckCircle2 className="w-3 h-3" />
                            <span>Verified</span>
                          </span>
                          <p className="text-[10px] text-brand-muted mt-0.5">{testimonial.serviceCategory}</p>
                        </div>
                      </div>
                    </div>
                  </Tilt3D>
                </motion.div>
              </div>
            ))}
          </HorizontalCarousel>
        </div>

      </div>
    </section>
  );
}
