"use client";

import React, { useState } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { Sparkles, Maximize2, X, Image as ImageIcon } from "lucide-react";
import { GALLERY_ITEMS, GalleryItem, SALON_INFO } from "@/data/salonData";

export default function GallerySection() {
  const [selectedCategory, setSelectedCategory] = useState<'all' | 'bridal' | 'hair' | 'transformations' | 'academy' | 'salon'>('all');
  const [activeModalImage, setActiveModalImage] = useState<GalleryItem | null>(null);

  const categories = [
    { id: 'all', label: 'All Portfolio' },
    { id: 'bridal', label: 'Bridal Makeovers' },
    { id: 'hair', label: 'Hair Styling' },
    { id: 'transformations', label: 'Transformations' },
    { id: 'academy', label: 'Academy Training' },
    { id: 'salon', label: 'Salon Work' },
  ] as const;

  const filteredItems = selectedCategory === 'all'
    ? GALLERY_ITEMS
    : GALLERY_ITEMS.filter((item) => item.category === selectedCategory);

  return (
    <section id="gallery" className="py-20 bg-brand-cream/60 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Title */}
        <div className="text-center max-w-3xl mx-auto space-y-4">
          <div className="inline-flex items-center gap-2 bg-brand-accent px-4 py-1.5 rounded-full text-xs font-bold text-brand-primary uppercase tracking-widest">
            <ImageIcon className="w-3.5 h-3.5" />
            <span>Our Visual Showcase</span>
          </div>

          <h2 className="font-serif text-3xl sm:text-5xl font-bold text-brand-dark">
            Real Transformations & <span className="gold-gradient-text italic">Artistry Portfolio</span>
          </h2>

          <p className="text-sm sm:text-base text-brand-muted font-sans leading-relaxed">
            Browse through our bridal makeovers, hairstyle executions, and academy training moments in Palakkad.
          </p>
        </div>

        {/* Filter Tabs */}
        <div className="mt-10 flex flex-wrap justify-center gap-2">
          {categories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setSelectedCategory(cat.id)}
              className={`px-4 sm:px-5 py-2 rounded-full text-xs font-semibold transition-all duration-300 ${
                selectedCategory === cat.id
                  ? "plum-gradient-bg text-white shadow-md"
                  : "bg-white text-brand-dark hover:bg-brand-accent/50 border border-brand-secondary/30"
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>

        {/* Masonry Image Grid */}
        <div className="mt-12">
          <motion.div
            layout
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6"
          >
            <AnimatePresence>
              {filteredItems.map((item) => (
                <motion.div
                  key={item.id}
                  layout
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  transition={{ duration: 0.4 }}
                  onClick={() => setActiveModalImage(item)}
                  className="group relative h-80 rounded-3xl overflow-hidden cursor-pointer bg-white shadow-sm hover:shadow-luxury border border-brand-secondary/20"
                >
                  <Image
                    src={item.image}
                    alt={item.title}
                    fill
                    className="object-cover group-hover:scale-110 transition-transform duration-700"
                    sizes="(max-width: 768px) 100vw, 400px"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-brand-dark/80 via-brand-dark/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                  
                  {/* Overlay Details */}
                  <div className="absolute inset-0 p-6 flex flex-col justify-between opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    <div className="flex justify-end">
                      <span className="w-9 h-9 rounded-full bg-white/20 backdrop-blur-md flex items-center justify-center text-white">
                        <Maximize2 className="w-4 h-4" />
                      </span>
                    </div>

                    <div>
                      <span className="inline-block gold-gradient-bg text-brand-dark px-2.5 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider mb-1">
                        {item.category}
                      </span>
                      <h3 className="font-serif text-lg font-bold text-white">
                        {item.title}
                      </h3>
                      <p className="text-xs text-gray-200 mt-1 line-clamp-2">
                        {item.description}
                      </p>
                    </div>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </motion.div>
        </div>

      </div>

      {/* Image Modal Lightbox */}
      {activeModalImage && (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-md flex items-center justify-center p-4">
          <div className="relative max-w-4xl w-full bg-white rounded-3xl overflow-hidden shadow-2xl animate-in zoom-in-95 duration-300">
            <button
              onClick={() => setActiveModalImage(null)}
              className="absolute top-4 right-4 z-10 w-10 h-10 rounded-full bg-black/50 text-white flex items-center justify-center hover:bg-black transition-colors"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="grid grid-cols-1 md:grid-cols-12">
              <div className="md:col-span-7 relative h-72 md:h-[480px]">
                <Image
                  src={activeModalImage.image}
                  alt={activeModalImage.title}
                  fill
                  className="object-cover"
                />
              </div>

              <div className="md:col-span-5 p-8 flex flex-col justify-between space-y-6 bg-white">
                <div className="space-y-4">
                  <span className="inline-block plum-gradient-bg text-white px-3 py-1 rounded-full text-xs font-semibold">
                    {activeModalImage.category.toUpperCase()}
                  </span>

                  <h3 className="font-serif text-2xl font-bold text-brand-dark">
                    {activeModalImage.title}
                  </h3>

                  <p className="text-xs text-brand-muted leading-relaxed font-sans">
                    {activeModalImage.description}
                  </p>

                  <div className="p-4 rounded-xl bg-brand-cream border border-brand-secondary/30 text-xs text-brand-dark">
                    <strong>Studio Guarantee:</strong> 100% authentic client makeover crafted at Girls Corner Beauty Salon & Makeover Studio in Palakkad.
                  </div>
                </div>

                <a
                  href={`https://wa.me/91${SALON_INFO.whatsapp}?text=${encodeURIComponent(`Hi Girls Corner! I loved this look from your gallery: "${activeModalImage.title}". Can I inquire about package pricing?`)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full flex items-center justify-center gap-2 bg-emerald-600 hover:bg-emerald-700 text-white py-3 rounded-xl text-xs font-bold shadow-md transition-all"
                >
                  <span>Inquire This Look on WhatsApp</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
