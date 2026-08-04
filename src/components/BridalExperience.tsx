"use client";

import React from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { MessageCircle } from "lucide-react";
import { SALON_INFO } from "@/data/salonData";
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

const bridalImages = [
  "/BRIDEL1.PNG",
  "/BRIDEL3.PNG",
  "/BRIDEL4.PNG",
  "/BRIDEL5.PNG",
  "/BRIDEL6.PNG",
  "/BRIDEL7.PNG",
  "/BRIDEL8.PNG",
  "/BRIDEL9.PNG",
  "/BRIDEL10.PNG",
  "/BRIDEL11.PNG",
  "/BRIDEL12.PNG",
  "/BRIDEL13.PNG",
  "/BRIDEL15.PNG",
  "/BRIDEL16.PNG",
  "/BRIDEL17.PNG",
  "/BRIDEL18.PNG",
  "/BRIDEL19.PNG",
  "/BRIDEL20.PNG",
  "/BRIDEL21.PNG",
  "/BRIDEL22.PNG",
  "/BRIDEL24.PNG",
  "/BRIDEL27.PNG",
  "/BRIDEL30.PNG",
  "/BRIDEL32.PNG",
];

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
  return (
    <section id="bridal" className={`py-8 lg:py-12 relative ${styles.bridalSection}`}>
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

        <div className="mt-10">
          <div className="text-center mb-6">
            <p className="text-xs sm:text-sm uppercase tracking-[0.3em] text-[#f5d98c] font-semibold">
              Bridal Portfolio
            </p>
            <h3 className="mt-2 font-serif text-2xl sm:text-3xl font-semibold text-[#fff4e3]">
              Signature wedding looks crafted with elegance
            </h3>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6">
            {bridalImages.map((src, index) => (
              <motion.div
                key={src}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: index * 0.08 }}
                className={styles.imageCard}
              >
                <Image
                  src={src}
                  alt={`Bridal look ${index + 1}`}
                  fill
                  className="object-cover"
                  sizes="(max-width: 768px) 100vw, (max-width: 1280px) 50vw, 33vw"
                />
                
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
