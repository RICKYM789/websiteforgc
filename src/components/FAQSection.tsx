"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { HelpCircle, ChevronDown, MessageCircle, Sparkles } from "lucide-react";
import { FAQS, SALON_INFO, FAQItem } from "@/data/salonData";

export default function FAQSection() {
  const [openId, setOpenId] = useState<string | null>(FAQS[0]?.id || null);
  const [activeCategory, setActiveCategory] = useState<string>("all");

  const categories = [
    { id: "all", label: "All Questions" },
    { id: "bridal", label: "Bridal & Wedding" },
    { id: "salon", label: "Salon & Hair" },
    { id: "academy", label: "Beauty Academy" },
    { id: "booking", label: "Booking & Pricing" },
  ];

  const filteredFaqs = activeCategory === "all"
    ? FAQS
    : FAQS.filter((f) => f.category === activeCategory);

  const toggleFaq = (id: string) => {
    setOpenId(openId === id ? null : id);
  };

  return (
    <section id="faq" className="py-8 lg:py-12 relative overflow-hidden">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center space-y-4">
          <div className="inline-flex items-center gap-2 bg-brand-accent px-4 py-1.5 rounded-full text-xs font-bold text-brand-primary uppercase tracking-widest">
            <HelpCircle className="w-3.5 h-3.5" />
            <span>Got Questions? We Have Answers</span>
          </div>

          <h2 className="font-serif text-3xl sm:text-5xl font-bold text-brand-dark">
            Frequently Asked <span className="gold-gradient-text italic">Questions</span>
          </h2>

          <p className="text-sm text-brand-muted max-w-xl mx-auto font-sans leading-relaxed">
            Everything you need to know about our bridal makeover packages, pre-wedding trials, hair treatments, and beautician courses in Palakkad.
          </p>
        </div>

        {/* Category Tabs */}
        <div className="mt-6 lg:mt-8 flex flex-wrap justify-center gap-2">
          {categories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => {
                setActiveCategory(cat.id);
                setOpenId(null);
              }}
              className={`px-4 py-2 rounded-full text-xs font-semibold transition-all ${
                activeCategory === cat.id
                  ? "plum-gradient-bg text-white shadow-sm"
                  : "bg-white text-brand-dark hover:bg-brand-accent/50 border border-brand-secondary/30"
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>

        {/* FAQ Accordion List */}
        <div className="mt-6 lg:mt-10 space-y-3 lg:space-y-4">
          {filteredFaqs.map((faq) => {
            const isOpen = openId === faq.id;
            return (
              <div
                key={faq.id}
                className="rose-card rounded-2xl border border-brand-secondary/30 shadow-sm overflow-hidden transition-all duration-300"
              >
                <button
                  onClick={() => toggleFaq(faq.id)}
                  className="w-full text-left p-4 sm:p-6 flex items-center justify-between gap-4 focus:outline-none"
                >
                  <span className="font-serif text-base sm:text-lg font-bold text-brand-dark hover:text-brand-primary transition-colors">
                    {faq.question}
                  </span>
                  <div className={`w-8 h-8 rounded-full bg-white/50 flex items-center justify-center text-brand-dark shrink-0 transition-transform duration-300 ${isOpen ? "rotate-180 bg-[#3E2723] text-white" : ""}`}>
                    <ChevronDown className="w-4 h-4" />
                  </div>
                </button>

                <AnimatePresence>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3 }}
                      className="overflow-hidden"
                    >
                      <div className="p-6 pt-0 text-xs sm:text-sm text-brand-muted font-sans leading-relaxed border-t border-brand-cream mt-1">
                        {faq.answer}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>

        {/* Still Have Questions CTA */}
        <div className="mt-8 lg:mt-12 text-center p-6 sm:p-8 rose-card rounded-3xl border border-brand-secondary/30 space-y-3 shadow-sm">
          <h3 className="font-serif text-xl font-bold text-brand-dark">
            Have a Specific Question for Your Wedding or Hair Treatment?
          </h3>
          <p className="text-xs text-brand-muted font-sans">
            Our team is always happy to chat and guide you through customized packages.
          </p>
          <a
            href={`https://wa.me/91${SALON_INFO.whatsapp}?text=${encodeURIComponent("Hi Girls Corner! I have a custom question about your services.")}`}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 bg-emerald-600 hover:bg-emerald-700 text-white px-6 py-3 rounded-full text-xs font-bold shadow-md transition-all"
          >
            <MessageCircle className="w-4 h-4" />
            <span>Ask Us Directly on WhatsApp</span>
          </a>
        </div>

      </div>
    </section>
  );
}
