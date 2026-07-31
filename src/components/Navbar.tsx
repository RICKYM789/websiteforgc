"use client";

import React, { useState, useEffect } from "react";
import { Phone, Calendar, Menu, X, Sparkles, GraduationCap, HeartHandshake } from "lucide-react";
import { SALON_INFO } from "@/data/salonData";

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { name: "About", href: "#about" },
    { name: "Services", href: "#services" },
    { name: "Bridal Studio", href: "#bridal" },
    { name: "Beauty Academy", href: "#academy" },
    { name: "Gallery", href: "#gallery" },
    { name: "Reviews", href: "#testimonials" },
    { name: "Contact", href: "#contact" },
  ];

  return (
    <header
      className={`sticky top-0 z-50 transition-all duration-300 ${
        isScrolled ? "glass-nav shadow-luxury py-3" : "bg-white/90 backdrop-blur-md py-4 border-b border-brand-accent/50"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          {/* Brand Logo */}
          <a href="#" className="group flex items-center gap-3">
            <div className="w-10 h-10 rounded-full plum-gradient-bg flex items-center justify-center text-brand-gold shadow-md group-hover:scale-105 transition-transform">
              <Sparkles className="w-5 h-5" />
            </div>
            <div>
              <span className="font-serif text-xl sm:text-2xl font-bold tracking-tight text-brand-dark block leading-tight">
                Girls Corner
              </span>
              <span className="text-[10px] sm:text-xs font-sans tracking-widest text-brand-primary uppercase font-semibold block">
                Beauty Salon & Makeover Studio
              </span>
            </div>
          </a>

          {/* Desktop Navigation Links */}
          <nav className="hidden lg:flex items-center space-x-7">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className="text-sm font-medium text-brand-dark hover:text-brand-primary transition-colors relative py-1 after:content-[''] after:absolute after:bottom-0 after:left-0 after:w-0 after:h-0.5 after:bg-brand-gold hover:after:w-full after:transition-all after:duration-300"
              >
                {link.name}
              </a>
            ))}
          </nav>

          {/* Action CTAs */}
          <div className="hidden sm:flex items-center space-x-3">
            <a
              href={`tel:${SALON_INFO.phone}`}
              className="flex items-center gap-2 border border-brand-primary/30 hover:border-brand-primary text-brand-primary hover:bg-brand-accent/50 px-4 py-2 rounded-full text-xs font-semibold transition-all"
            >
              <Phone className="w-3.5 h-3.5" />
              <span>Call Studio</span>
            </a>

            <a
              href="#contact"
              className="flex items-center gap-2 plum-gradient-bg hover:opacity-95 text-white px-5 py-2.5 rounded-full text-xs font-semibold shadow-luxury hover:shadow-gold transition-all"
            >
              <Calendar className="w-3.5 h-3.5 text-brand-gold" />
              <span>Book Appointment</span>
            </a>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label="Toggle Navigation Menu"
            className="lg:hidden text-brand-dark p-2 rounded-lg hover:bg-brand-accent/50 transition-colors"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer Navigation */}
      {mobileMenuOpen && (
        <div className="lg:hidden bg-white border-b border-brand-accent shadow-xl px-4 pt-4 pb-6 mt-3 space-y-4 animate-in slide-in-from-top duration-300">
          <div className="flex flex-col space-y-3">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className="text-base font-medium text-brand-dark hover:text-brand-primary py-2 px-3 rounded-lg hover:bg-brand-accent/40 transition-colors"
              >
                {link.name}
              </a>
            ))}
          </div>

          <div className="pt-4 border-t border-brand-accent/60 flex flex-col space-y-2">
            <a
              href={`tel:${SALON_INFO.phone}`}
              onClick={() => setMobileMenuOpen(false)}
              className="flex items-center justify-center gap-2 border border-brand-primary text-brand-primary py-2.5 rounded-xl font-semibold text-sm"
            >
              <Phone className="w-4 h-4" />
              <span>Call Studio ({SALON_INFO.phone})</span>
            </a>

            <a
              href="#contact"
              onClick={() => setMobileMenuOpen(false)}
              className="flex items-center justify-center gap-2 plum-gradient-bg text-white py-2.5 rounded-xl font-semibold text-sm shadow-md"
            >
              <Calendar className="w-4 h-4 text-brand-gold" />
              <span>Book Appointment</span>
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
