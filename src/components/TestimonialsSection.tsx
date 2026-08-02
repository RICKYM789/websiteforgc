"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import { Quote, CheckCircle2, MessageCircle, Sparkles } from "lucide-react";
import { TESTIMONIALS, SALON_INFO } from "@/data/salonData";
import { GoldenStar } from "@/components/GoldenStar";
import Tilt3D from "@/components/Tilt3D";

export default function TestimonialsSection() {
  const [selectedFilter, setSelectedFilter] = useState<string>("All");

  const filterOptions = ["All", "Bridal Makeover", "Beauty Academy", "Hair Treatment", "Party Makeup"];

  const filteredTestimonials = selectedFilter === "All"
    ? TESTIMONIALS
    : TESTIMONIALS.filter((t) => t.serviceCategory === selectedFilter);

  return (
    <section id="testimonials" className="py-20 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Title */}
        <div className="text-center max-w-3xl mx-auto space-y-4">
          <div className="inline-flex items-center gap-2 bg-white/10 border border-white/10 px-4 py-1.5 rounded-full text-xs font-bold text-brand-secondary uppercase tracking-widest">
            <GoldenStar className="w-3.5 h-3.5" />
            <span>Verified Customer Feedback</span>
          </div>

          <h2 className="font-serif text-3xl sm:text-5xl font-bold text-brand-cream">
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
            <span className="text-sm font-bold text-brand-cream">{SALON_INFO.googleRating} out of 5.0</span>
            <span className="text-xs text-brand-muted">({SALON_INFO.googleReviewCount}+ Verified Reviews)</span>
          </div>
        </div>

        {/* Filter Pills */}
        <div className="mt-8 flex flex-wrap justify-center gap-2">
          {filterOptions.map((opt) => (
            <button
              key={opt}
              onClick={() => setSelectedFilter(opt)}
              className={`px-4 py-1.5 rounded-full text-xs font-semibold transition-all ${
                selectedFilter === opt
                  ? "plum-gradient-bg text-white shadow-sm"
                  : "bg-white/5 text-brand-cream hover:bg-white/10 border border-white/10"
              }`}
            >
              {opt}
            </button>
          ))}
        </div>

        {/* Reviews Grid */}
        <div className="mt-12 grid grid-cols-1 md:grid-cols-2 gap-8">
          {filteredTestimonials.map((testimonial, idx) => (
            <motion.div
              key={testimonial.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: idx * 0.1 }}
              className="[perspective:1000px]"
            >
              <Tilt3D intensity={8}>
                <div className="bg-white/5 rounded-3xl p-8 border border-white/10 shadow-sm hover:shadow-luxury transition-all duration-300 flex flex-col justify-between relative group h-full">
                  <div className="space-y-4">
                    {/* Rating & Quote Icon */}
                    <div className="flex items-center justify-between">
                      <div className="flex text-brand-gold">
                        {[...Array(testimonial.rating)].map((_, i) => (
                          <GoldenStar key={i} className="w-4 h-4" />
                        ))}
                      </div>
                      <Quote className="w-8 h-8 text-brand-secondary/40 group-hover:text-brand-secondary/70 transition-colors" />
                    </div>

                    {/* Comment Text */}
                    <p className="text-sm text-brand-cream leading-relaxed font-sans italic">
                      "{testimonial.comment}"
                    </p>
                  </div>

                  {/* Client Info Footer */}
                  <div className="pt-6 mt-6 border-t border-white/10 flex items-center justify-between">
                    <div>
                      <h4 className="font-serif font-bold text-brand-cream text-base">
                        {testimonial.name}
                      </h4>
                      <p className="text-xs text-brand-muted">
                        {testimonial.role} • <span className="text-brand-secondary">{testimonial.location}</span>
                      </p>
                    </div>

                    <div className="text-right">
                      <span className="inline-flex items-center gap-1 text-[10px] font-bold text-emerald-300 bg-emerald-900/50 px-2 py-0.5 rounded-full">
                        <CheckCircle2 className="w-3 h-3" />
                        <span>Verified</span>
                      </span>
                      <p className="text-[10px] text-brand-muted mt-0.5">{testimonial.serviceCategory}</p>
                    </div>
                  </div>
                </div>
              </Tilt3D>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}
