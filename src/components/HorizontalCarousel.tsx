"use client";

import React, { useEffect, useState, useRef } from "react";
import { motion } from "framer-motion";
import { ChevronLeft, ChevronRight } from "lucide-react";

type Props = {
  children: React.ReactNode;
  gap?: number | string;
  className?: string;
  autoPlay?: boolean;
  autoPlayInterval?: number;
};

export default function HorizontalCarousel({
  children,
  gap = 16,
  className = "",
  autoPlay = false,
  autoPlayInterval = 5000,
}: Props) {
  const items = React.Children.toArray(children);
  const [visible, setVisible] = useState(3);
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);

  const touchStartX = useRef<number | null>(null);
  const touchStartY = useRef<number | null>(null);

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
  const pxGap = typeof gap === "number" ? gap : parseFloat(String(gap)) || 16;

  useEffect(() => {
    if (!autoPlay || paused || items.length <= 1) return;
    const id = setInterval(() => {
      setIndex((i) => (i >= maxIndex ? 0 : i + 1));
    }, autoPlayInterval);
    return () => clearInterval(id);
  }, [autoPlay, paused, items.length, autoPlayInterval, maxIndex]);

  const stopAuto = () => {
    if (autoPlay) setPaused(true);
  };

  const handlePrev = () => {
    stopAuto();
    setIndex((i) => Math.max(0, i - 1));
  };
  const handleNext = () => {
    stopAuto();
    setIndex((i) => Math.min(maxIndex, i + 1));
  };

  const handleTouchStart = (e: React.TouchEvent) => {
    stopAuto();
    touchStartX.current = e.touches[0].clientX;
    touchStartY.current = e.touches[0].clientY;
  };

  const handleTouchEnd = (e: React.TouchEvent) => {
    if (touchStartX.current === null || touchStartY.current === null) return;
    const deltaX = e.changedTouches[0].clientX - touchStartX.current;
    const deltaY = e.changedTouches[0].clientY - touchStartY.current;
    touchStartX.current = null;
    touchStartY.current = null;

    if (Math.abs(deltaX) < 40 || Math.abs(deltaY) > Math.abs(deltaX)) return;
    if (deltaX < 0) handleNext();
    else handlePrev();
  };

  const offset = (index * 100) / Math.max(1, visible);

  return (
    <div
      className={`relative ${className}`}
      onClick={stopAuto}
      onTouchStart={handleTouchStart}
      onTouchEnd={handleTouchEnd}
    >
      <div className="overflow-hidden">
        <motion.div
          className="flex items-stretch"
          animate={{ x: `-${offset}%` }}
          transition={{ type: "spring", stiffness: 160, damping: 22 }}
        >
          {items.map((child, idx) => (
            <div
              key={idx}
              className="flex-shrink-0"
              style={{
                flex: `0 0 calc(100% / ${visible})`,
                paddingRight: idx === items.length - 1 ? 0 : pxGap,
              }}
            >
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
