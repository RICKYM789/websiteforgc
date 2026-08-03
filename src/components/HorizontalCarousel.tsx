"use client";

import React, { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronLeft, ChevronRight } from "lucide-react";

type Props = {
  children: React.ReactNode;
  gap?: number | string;
  className?: string;
};

export default function HorizontalCarousel({ children, gap = 16, className = "" }: Props) {
  const items = React.Children.toArray(children);
  const [visible, setVisible] = useState(3);
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const update = () => {
      const w = window.innerWidth;
      if (w < 640) setVisible(1);
      else if (w < 1024) setVisible(2);
      else setVisible(3);
    };
    update();
    window.addEventListener("resize", update);
    return () => window.removeEventListener("resize", update);
  }, []);

  useEffect(() => {
    const maxIndex = Math.max(0, items.length - visible);
    if (index > maxIndex) setIndex(maxIndex);
  }, [visible, items.length]);

  const maxIndex = Math.max(0, items.length - visible);

  const handlePrev = () => setIndex((i) => Math.max(0, i - 1));
  const handleNext = () => setIndex((i) => Math.min(maxIndex, i + 1));

  return (
    <div className={`relative ${className}`}>
      <div className="overflow-hidden">
        <motion.div
          className="flex items-stretch"
          animate={{ x: `-${(index * 100) / visible}%` }}
          transition={{ type: "spring", stiffness: 160, damping: 22 }}
          style={{ gap }}
        >
          {items.map((child, idx) => (
            <div key={idx} className="flex-shrink-0" style={{ flex: `0 0 calc(100% / ${visible})` }}>
              {child}
            </div>
          ))}
        </motion.div>
      </div>

      <button
        aria-label="Previous"
        onClick={handlePrev}
        className={`absolute left-2 top-1/2 -translate-y-1/2 z-20 w-9 h-9 rounded-full bg-white/90 shadow-md flex items-center justify-center text-brand-dark ${index === 0 ? "opacity-40 pointer-events-none" : "hover:scale-105"}`}
      >
        <ChevronLeft className="w-4 h-4" />
      </button>

      <button
        aria-label="Next"
        onClick={handleNext}
        className={`absolute right-2 top-1/2 -translate-y-1/2 z-20 w-9 h-9 rounded-full bg-white/90 shadow-md flex items-center justify-center text-brand-dark ${index === maxIndex ? "opacity-40 pointer-events-none" : "hover:scale-105"}`}
      >
        <ChevronRight className="w-4 h-4" />
      </button>
    </div>
  );
}
