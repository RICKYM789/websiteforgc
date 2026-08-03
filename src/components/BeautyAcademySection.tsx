"use client";

import React from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { GraduationCap, Award, BookOpen, Users, CheckCircle, ArrowRight, MessageCircle, Sparkles } from "lucide-react";
import { COURSES, SALON_INFO } from "@/data/salonData";
import Tilt3D from "@/components/Tilt3D";
import HorizontalCarousel from "./HorizontalCarousel";

export default function BeautyAcademySection() {
  return (
    <section id="academy" className="py-20 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-8 space-y-4">
            <div className="inline-flex items-center gap-2 bg-brand-accent px-4 py-1.5 rounded-full text-xs font-bold text-brand-primary uppercase tracking-widest">
              <GraduationCap className="w-4 h-4" />
              <span>Girls Corner Beauty Academy</span>
            </div>

            <h2 className="font-serif text-3xl sm:text-5xl font-bold text-brand-dark">
              Launch Your Career with <span className="gold-gradient-text italic">Certified Beauty Training</span>
            </h2>

            <p className="text-sm sm:text-base text-brand-muted font-sans leading-relaxed max-w-2xl">
              Turn your passion into a lucrative beauty career. We provide 100% practical hands-on training, live model practice, business mentorship, and official certification in Palakkad.
            </p>
          </div>

          <div className="lg:col-span-4 flex lg:justify-end">
            <a
              href={`https://wa.me/91${SALON_INFO.whatsapp}?text=${encodeURIComponent("Hi! I would like to know more about enrolling in Girls Corner Beauty Academy courses.")}`}
              target="_blank"
              rel="noopener noreferrer"
              className="bg-emerald-600 hover:bg-emerald-700 text-white px-7 py-3.5 rounded-full text-xs font-bold shadow-lg flex items-center gap-2 transition-all"
            >
              <MessageCircle className="w-4 h-4" />
              <span>Inquire About Batches</span>
            </a>
          </div>
        </div>

        {/* Academy Key Highlights Bar */}
        <div className="mt-12 grid grid-cols-2 md:grid-cols-4 gap-4 p-6 rounded-2xl rose-card border border-brand-secondary/30">
          <div className="text-center space-y-1">
            <p className="font-serif text-2xl font-bold text-[#3E2723]">100%</p>
            <p className="text-xs text-brand-dark font-medium">Practical Live Model Practice</p>
          </div>
          <div className="text-center space-y-1">
            <p className="font-serif text-2xl font-bold text-[#3E2723]">450+</p>
            <p className="text-xs text-brand-dark font-medium">Successful Graduates</p>
          </div>
          <div className="text-center space-y-1">
            <p className="font-serif text-2xl font-bold text-[#3E2723]">Govt-Recognized</p>
            <p className="text-xs text-brand-dark font-medium">Official Certification</p>
          </div>
          <div className="text-center space-y-1">
            <p className="font-serif text-2xl font-bold text-[#3E2723]">Placement</p>
            <p className="text-xs text-brand-dark font-medium">Career & Studio Support</p>
          </div>
        </div>

        {/* Course Cards Carousel */}
        <div className="mt-12">
          <HorizontalCarousel>
            {COURSES.map((course) => (
              <Tilt3D key={course.id} intensity={10}>
                <div className="px-2">
                <div
                  className="rose-card rounded-3xl overflow-hidden border border-brand-secondary/30 shadow-sm hover:shadow-luxury transition-all duration-500 flex flex-col justify-between group h-full"
                >
                  <div>
                    {/* Course Header Image */}
                    <div className="relative h-48 w-full overflow-hidden bg-brand-cream">
                      <Image
                        src={course.image}
                        alt={course.title}
                        fill
                        style={{ objectPosition: '50% 35%' }}
                        className="object-cover group-hover:scale-105 transition-transform duration-700"
                        sizes="(max-width: 768px) 100vw, 400px"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-white/80 via-transparent to-transparent" />
                      <span className="absolute top-4 left-4 gold-gradient-bg text-brand-dark px-3 py-1 rounded-full text-[11px] font-bold shadow-md">
                        {course.duration}
                      </span>
                      <span className="absolute bottom-4 left-4 text-xs font-semibold text-brand-dark">
                        Level: {course.level}
                      </span>
                    </div>

                    {/* Course Content */}
                    <div className="p-6 space-y-4">
                      <h3 className="font-serif text-xl font-bold text-brand-dark group-hover:text-brand-primary transition-colors">
                        {course.title}
                      </h3>

                      {/* Modules */}
                      <div className="space-y-2">
                        <p className="text-[11px] font-bold uppercase tracking-wider text-brand-primary">Syllabus Highlights:</p>
                        <ul className="space-y-1.5">
                          {course.modules.slice(0, 4).map((mod, i) => (
                            <li key={i} className="flex items-start gap-2 text-xs text-brand-dark">
                              <BookOpen className="w-3.5 h-3.5 text-brand-gold shrink-0 mt-0.5" />
                              <span>{mod}</span>
                            </li>
                          ))}
                        </ul>
                      </div>

                      {/* Highlights */}
                      <div className="bg-brand-accent/50 p-3 rounded-xl border border-brand-secondary/20 space-y-1">
                        <p className="text-[11px] font-bold text-brand-primary">Student Benefits:</p>
                        {course.highlights.map((h, i) => (
                          <p key={i} className="text-[11px] text-brand-dark flex items-center gap-1.5">
                            <CheckCircle className="w-3 h-3 text-emerald-600 shrink-0" />
                            <span>{h}</span>
                          </p>
                        ))}
                      </div>
                    </div>
                  </div>

                  {/* Course Footer Action */}
                  <div className="p-6 pt-0">
                    <a
                      href={`https://wa.me/91${SALON_INFO.whatsapp}?text=${encodeURIComponent(`Hi Girls Corner Academy! I am interested in enrolling in "${course.title}". Please send course syllabus and fee details.`)}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-full flex items-center justify-center gap-2 gold-gradient-bg text-brand-dark py-3 rounded-xl text-xs font-semibold shadow-md hover:opacity-95 transition-all group/btn"
                    >
                      <GraduationCap className="w-4 h-4 text-brand-gold" />
                      <span>Start Your Beauty Career</span>
                      <ArrowRight className="w-3.5 h-3.5 group-hover/btn:translate-x-1 transition-transform" />
                    </a>
                  </div>
                </div>
                </div>
              </Tilt3D>
            ))}
          </HorizontalCarousel>
        </div>

      </div>
    </section>
  );
}
