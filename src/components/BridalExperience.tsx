"use client";

import React, { useEffect, useState } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { Sparkles, CalendarCheck, Palette, Sparkle, Crown, Heart, CheckCircle2, MessageCircle } from "lucide-react";
import { SALON_INFO } from "@/data/salonData";
import Tilt3D from "@/components/Tilt3D";
import styles from "./BridalExperience.module.css";

type Firefly = {
  left: string;
  top: string;
  size: string;
  duration: string;
  delay: string;
  opacity: string;
  dx: string;
  dy: string;
  dxMid: string;
  dyMid: string;
  dxEnd: string;
  dyEnd: string;
};

const createFireflies = (count: number): Firefly[] => {
  const rand = (min: number, max: number) => Math.random() * (max - min) + min;
  return Array.from({ length: count }).map(() => {
    const left = `${rand(5, 95)}%`;
    const top = `${rand(10, 85)}%`;
    const size = `${rand(3, 10)}px`;
    const duration = `${rand(6, 20)}s`;
    const delay = `${rand(0, 8)}s`;
    const opacity = `${rand(0.5, 1)}`;
    const dx = `${Math.round(rand(-30, 30))}px`;
    const dy = `${Math.round(rand(-30, 30))}px`;
    const dxMid = `${Math.round(rand(-40, 40))}px`;
    const dyMid = `${Math.round(rand(-40, 40))}px`;
    const dxEnd = `${Math.round(rand(-20, 20))}px`;
    const dyEnd = `${Math.round(rand(-20, 20))}px`;
    return { left, top, size, duration, delay, opacity, dx, dy, dxMid, dyMid, dxEnd, dyEnd };
  });
};

export default function BridalExperience() {
  const [fireflies, setFireflies] = useState<Firefly[]>([]);

  useEffect(() => {
    setFireflies(createFireflies(14));
  }, []);

  return (
    <section id="bridal" className={`py-8 lg:py-12 relative ${styles.bridalSection}`}>
      <div className={styles.fireflies} aria-hidden>
        {fireflies.map((f, i) => (
          <div
            key={i}
            className={styles.firefly}
            style={{
              left: f.left,
              top: f.top,
              ['--size' as any]: f.size,
              ['--duration' as any]: f.duration,
              ['--delay' as any]: f.delay,
              ['--opacity' as any]: f.opacity,
              ['--dx' as any]: f.dx,
              ['--dy' as any]: f.dy,
              ['--dx-mid' as any]: f.dxMid,
              ['--dy-mid' as any]: f.dyMid,
              ['--dx-end' as any]: f.dxEnd,
              ['--dy-end' as any]: f.dyEnd,
            }}
          />
        ))}
      </div>

      <div className={`max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 ${styles.contentWrapper}`}>
        <div className="pt-2 flex flex-col sm:flex-row items-center justify-center gap-4">
          <a
            href={`https://wa.me/91${SALON_INFO.whatsapp}?text=${encodeURIComponent("Hi Girls Corner! I would like to book a bridal consultation for my upcoming wedding.")}`}
            target="_blank"
            rel="noopener noreferrer"
            className="gold-gradient-bg text-black px-8 py-3.5 rounded-full font-bold text-sm shadow-gold hover:opacity-95 transition-all flex items-center gap-2"
          >
            <MessageCircle className="w-4 h-4 text-black" />
            <span>Book Bridal Dates on WhatsApp</span>
          </a>
        </div>
      </div>
    </section>
  );
}
