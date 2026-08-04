"use client";

import React from "react";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import { Users, Crown, GraduationCap } from "lucide-react";
import { SALON_INFO } from "@/data/salonData";
import { GoldenStar } from "@/components/GoldenStar";

function TiltCard({ stat, idx }: { stat: (typeof STATS)[number]; idx: number }) {
  const IconComp = stat.icon;

  const mx = useMotionValue(0.5);
  const my = useMotionValue(0.5);

  const rotateX = useSpring(useTransform(my, [0, 1], [14, -14]), { stiffness: 250, damping: 20 });
  const rotateY = useSpring(useTransform(mx, [0, 1], [-14, 14]), { stiffness: 250, damping: 20 });

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    mx.set((e.clientX - rect.left) / rect.width);
    my.set((e.clientY - rect.top) / rect.height);
  };

  const handleMouseLeave = () => {
    mx.set(0.5);
    my.set(0.5);
  };

  return (
    <motion.div
      initial={{ opacity: 0, rotateY: -90, rotateX: 25 }}
      whileInView={{ opacity: 1, rotateY: 0, rotateX: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.7, delay: idx * 0.12, ease: "easeOut" }}
      style={{ perspective: 1000, transformStyle: "preserve-3d" }}
      className="[transform-style:preserve-3d]"
    >
      <motion.div
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        style={{ rotateX, rotateY, transformStyle: "preserve-3d" }}
        animate={{ rotateZ: [0, 2, -2, 0], scale: [1, 1.03, 1] }}
        transition={{ duration: 6, repeat: Infinity, ease: "easeInOut", delay: idx * 0.4 }}
        className="text-center space-y-2 p-6 rounded-2xl rose-card backdrop-blur-sm border border-brand-secondary/30 hover:border-brand-gold/60 hover:brightness-95 transition-all"
      >
        <motion.div
          style={{ transform: "translateZ(40px)" }}
          animate={{ y: [0, -6, 0] }}
          transition={{ duration: 3, repeat: Infinity, ease: "easeInOut", delay: idx * 0.4 }}
          className="w-12 h-12 mx-auto rounded-full bg-white border border-brand-secondary/30 flex items-center justify-center text-brand-primary shadow-sm"
        >
          <IconComp className="w-6 h-6" />
        </motion.div>

        <p
          style={{ transform: "translateZ(50px)" }}
          className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold gold-gradient-text"
        >
          {stat.value}
        </p>

        <p
          style={{ transform: "translateZ(35px)" }}
          className="text-xs sm:text-sm font-medium text-brand-muted"
        >
          {stat.label}
        </p>
      </motion.div>
    </motion.div>
  );
}

const STATS = [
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

export default function StatsSection() {
  return (
    <section className="py-8 lg:py-12 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-8">
          {STATS.map((stat, idx) => (
            <TiltCard key={idx} stat={stat} idx={idx} />
          ))}
        </div>
      </div>
    </section>
  );
}
