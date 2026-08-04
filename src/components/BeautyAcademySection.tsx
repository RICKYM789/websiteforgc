"use client";

import React, { useState } from "react";
import Image from "next/image";
import { GraduationCap, BookOpen, CheckCircle, ArrowRight, MessageCircle, ChevronDown } from "lucide-react";
import { COURSES, SALON_INFO, CourseItem } from "@/data/salonData";
import Tilt3D from "@/components/Tilt3D";
import HorizontalCarousel from "./HorizontalCarousel";

function CourseCard({ course }: { course: CourseItem }) {
  const [expanded, setExpanded] = useState(false);
  const [hovered, setHovered] = useState(false);
  const showDetails = expanded || hovered;

  return (
    <div
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      className="rose-card rounded-3xl overflow-hidden border border-brand-secondary/30 shadow-sm hover:shadow-luxury transition-all duration-500 flex flex-col group h-full"
    >
      <div>
        {/* Course Header Image */}
        <div className="relative h-28 w-full overflow-hidden bg-brand-cream">
          <Image
            src={course.image}
            alt={course.title}
            fill
            style={{ objectPosition: '50% 35%' }}
            className="object-cover group-hover:scale-105 transition-transform duration-700"
            sizes="(max-width: 768px) 100vw, 400px"
          />
          <span className="absolute top-3 left-3 gold-gradient-bg text-brand-dark px-2.5 py-0.5 rounded-full text-[10px] font-bold shadow-md">
            {course.duration}
          </span>
          <span className="absolute bottom-3 left-3 text-[11px] font-semibold text-brand-dark">
            Level: {course.level}
          </span>
        </div>

        {/* Course Content */}
        <div className="p-4 space-y-3">
          <h3 className="font-serif text-lg font-bold text-brand-dark group-hover:text-brand-primary transition-colors">
            {course.title}
          </h3>

          {/* Modules */}
          <div className="space-y-1.5">
            <p className="text-[10px] font-bold uppercase tracking-wider text-brand-dark">Syllabus Highlights:</p>
            <ul className="space-y-1">
              {course.modules.slice(0, 4).map((mod, i) => (
                <li key={i} className="flex items-start gap-2 text-[11px] text-brand-dark">
                  <BookOpen className="w-3 h-3 text-black shrink-0 mt-0.5" />
                  <span>{mod}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Dropdown Toggle */}
          <button
            onClick={() => setExpanded(!expanded)}
            aria-expanded={showDetails}
            className="w-full flex items-center justify-center gap-2 border border-brand-secondary/40 bg-white/40 text-brand-dark py-2 rounded-xl text-[11px] font-semibold hover:bg-white/60 transition-all"
          >
            <span>{showDetails ? "Hide Details" : "More Details"}</span>
            <ChevronDown className={`w-3.5 h-3.5 transition-transform duration-300 ${showDetails ? "rotate-180" : ""}`} />
          </button>
        </div>
      </div>

      {/* Dropdown Details (Student Benefits + CTA) */}
      <div
        className={`overflow-hidden transition-all duration-500 ${showDetails ? "max-h-72 opacity-100" : "max-h-0 opacity-0"}`}
      >
        <div className="px-4 pb-4 space-y-3">
          <div className="bg-brand-accent/50 p-2.5 rounded-xl border border-brand-secondary/20 space-y-1">
            <p className="text-[10px] font-bold text-brand-primary">Student Benefits:</p>
            {course.highlights.map((h, i) => (
              <p key={i} className="text-[10px] text-brand-dark flex items-center gap-1.5">
                <CheckCircle className="w-3 h-3 text-emerald-600 shrink-0" />
                <span>{h}</span>
              </p>
            ))}
          </div>

          <a
            href={`https://wa.me/91${SALON_INFO.whatsapp}?text=${encodeURIComponent(`Hi Girls Corner Academy! I am interested in enrolling in "${course.title}". Please send course syllabus and fee details.`)}`}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full flex items-center justify-center gap-2 gold-gradient-bg text-brand-dark py-2.5 rounded-xl text-[11px] font-semibold shadow-md hover:opacity-95 transition-all group/btn"
          >
            <GraduationCap className="w-4 h-4 text-brand-gold" />
            <span>Start Your Beauty Career</span>
            <ArrowRight className="w-3.5 h-3.5 group-hover/btn:translate-x-1 transition-transform" />
          </a>
        </div>
      </div>
    </div>
  );
}

export default function BeautyAcademySection() {
  return (
    <section id="academy" className="py-8 lg:py-12 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-center">
          <div className="lg:col-span-8 space-y-4">
            <div className="inline-flex items-center gap-2 bg-brand-accent px-4 py-1.5 rounded-full text-xs font-bold text-brand-primary uppercase tracking-widest">
              <GraduationCap className="w-4 h-4" />
              <span>Girls Corner Beauty Academy</span>
            </div>

            <h2 className="font-serif text-3xl sm:text-5xl font-bold text-brand-dark">
              Certified Beautician Training Courses in Palakkad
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
        <div className="mt-6 lg:mt-10 grid grid-cols-2 md:grid-cols-4 gap-4">
          <div className="text-center space-y-1 p-6 rounded-2xl rose-card border border-brand-secondary/30 shadow-sm hover:shadow-luxury transition-all">
            <p className="font-serif text-2xl font-bold text-[#3E2723]">100%</p>
            <p className="text-xs text-brand-dark font-medium">Practical Live Model Practice</p>
          </div>
          <div className="text-center space-y-1 p-6 rounded-2xl rose-card border border-brand-secondary/30 shadow-sm hover:shadow-luxury transition-all">
            <p className="font-serif text-2xl font-bold text-[#3E2723]">450+</p>
            <p className="text-xs text-brand-dark font-medium">Successful Graduates</p>
          </div>
          <div className="text-center space-y-1 p-6 rounded-2xl rose-card border border-brand-secondary/30 shadow-sm hover:shadow-luxury transition-all">
            <p className="font-serif text-2xl font-bold text-[#3E2723]">Govt-Recognized</p>
            <p className="text-xs text-brand-dark font-medium">Official Certification</p>
          </div>
          <div className="text-center space-y-1 p-6 rounded-2xl rose-card border border-brand-secondary/30 shadow-sm hover:shadow-luxury transition-all">
            <p className="font-serif text-2xl font-bold text-[#3E2723]">Placement</p>
            <p className="text-xs text-brand-dark font-medium">Career & Studio Support</p>
          </div>
        </div>

        {/* Course Cards Carousel */}
        <div className="mt-8 lg:mt-10">
          <HorizontalCarousel>
            {COURSES.map((course) => (
              <Tilt3D key={course.id} intensity={10}>
                <div className="px-2">
                  <CourseCard course={course} />
                </div>
              </Tilt3D>
            ))}
          </HorizontalCarousel>
        </div>

      </div>
    </section>
  );
}
