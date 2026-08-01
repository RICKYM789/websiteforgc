"use client";

import React from "react";
import { motion } from "framer-motion";
import { Users, Crown, GraduationCap } from "lucide-react";
import { SALON_INFO } from "@/data/salonData";
import { GoldenStar } from "@/components/GoldenStar";

export default function StatsSection() {
  const stats = [
    {
      label: "Happy Salon Clients",
      value: SALON_INFO.happyClientsCount,
      icon: Users,
    },
    {
      label: "Bridal Transformations",
      value: SALON_INFO.bridalTransformationsCount,
      icon: Crown,
    },
    {
      label: "Academy Graduates",
      value: SALON_INFO.academyGraduatesCount,
      icon: GraduationCap,
    },
    {
      label: "Google Review Score",
      value: `${SALON_INFO.googleRating}★`,
      icon: GoldenStar,
    },
  ];

  return (
    <section className="py-16 plum-gradient-bg text-white relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
          {stats.map((stat, idx) => {
            const IconComp = stat.icon;
            return (
              <motion.div
                key={idx}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: idx * 0.1 }}
                className="text-center space-y-2 p-6 rounded-2xl bg-white/5 backdrop-blur-sm border border-white/10 hover:border-brand-gold/40 transition-all"
              >
                <div className="w-12 h-12 mx-auto rounded-full bg-white/10 flex items-center justify-center text-brand-gold">
                  <IconComp className="w-6 h-6" />
                </div>

                <p className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold gold-gradient-text">
                  {stat.value}
                </p>

                <p className="text-xs sm:text-sm font-medium text-gray-300">
                  {stat.label}
                </p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
