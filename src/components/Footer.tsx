import React from "react";
import Image from "next/image";
import { Phone, MapPin, Clock, MessageCircle, AtSign, Globe, Share2, Heart } from "lucide-react";
import { SALON_INFO, BRANCHES } from "@/data/salonData";

const quickLinks = [
  { name: "About Us", href: "#about" },
  { name: "Services", href: "#services" },
  { name: "Bridal Studio", href: "#bridal" },
  { name: "Beauty Academy", href: "#academy" },
  { name: "Gallery", href: "#gallery" },
  { name: "Reviews", href: "#testimonials" },
];

const serviceLinks = [
  "Bridal Makeover",
  "HD Wedding Makeup",
  "Keratin & Smoothening",
  "Party Makeover",
  "Saree Draping",
  "Beauty Academy Courses",
];

export default function Footer() {
  return (
    <footer className="bg-[#3E2723] text-[#F5E6C8] relative overflow-hidden">
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[90%] h-px bg-gradient-to-r from-transparent via-[#D4AF37]/60 to-transparent" />
      <div className="absolute -top-24 right-0 w-80 h-80 bg-[#D4AF37]/10 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-12 pb-8 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-8">
          {/* Brand */}
          <div className="space-y-4">
            <div className="flex items-center gap-2">
              <div className="relative w-12 h-12">
                <Image
                  src="/logo.png"
                  alt="Girls Corner Beauty Salon"
                  fill
                  className="object-contain"
                />
              </div>
              <div>
                <span className="font-serif text-lg font-bold tracking-tight text-[#D4AF37] block leading-tight">
                  Girls Corner
                </span>
                <span className="text-[10px] font-sans tracking-widest text-[#E3C9A8] uppercase font-semibold block">
                  Beauty Salon & Makeover Studio
                </span>
              </div>
            </div>
            <p className="text-xs text-[#E3C9A8]/90 leading-relaxed font-sans">
              {SALON_INFO.tagline}. {SALON_INFO.taglineSecondary}.
            </p>
            <div className="flex items-center space-x-3 pt-1">
              <a
                href="#"
                aria-label="Instagram"
                className="w-9 h-9 rounded-full border border-[#D4AF37]/30 flex items-center justify-center text-[#E3C9A8] hover:text-[#D4AF37] hover:border-[#D4AF37] transition-all"
              >
                <AtSign className="w-4 h-4" />
              </a>
              <a
                href="#"
                aria-label="Facebook"
                className="w-9 h-9 rounded-full border border-[#D4AF37]/30 flex items-center justify-center text-[#E3C9A8] hover:text-[#D4AF37] hover:border-[#D4AF37] transition-all"
              >
                <Globe className="w-4 h-4" />
              </a>
              <a
                href="#"
                aria-label="YouTube"
                className="w-9 h-9 rounded-full border border-[#D4AF37]/30 flex items-center justify-center text-[#E3C9A8] hover:text-[#D4AF37] hover:border-[#D4AF37] transition-all"
              >
                <Share2 className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-serif text-base font-bold text-[#D4AF37] mb-4">Quick Links</h4>
            <ul className="space-y-2.5">
              {quickLinks.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="text-xs text-[#E3C9A8] hover:text-[#D4AF37] transition-colors"
                  >
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="font-serif text-base font-bold text-[#D4AF37] mb-4">Our Services</h4>
            <ul className="space-y-2.5">
              {serviceLinks.map((service) => (
                <li key={service}>
                  <a
                    href="#services"
                    className="text-xs text-[#E3C9A8] hover:text-[#D4AF37] transition-colors"
                  >
                    {service}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-serif text-base font-bold text-[#D4AF37] mb-4">Get in Touch</h4>
            <ul className="space-y-3.5">
              {BRANCHES.map((b) => (
                <li key={b.id} className="flex items-start gap-3">
                  <MapPin className="w-4 h-4 text-[#D4AF37] shrink-0 mt-0.5" />
                  <a
                    href={b.googleMapsUrl || '#'}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-xs text-[#E3C9A8] hover:text-[#D4AF37] transition-colors leading-relaxed"
                  >
                    <span className="font-semibold">{b.name}:</span> {b.address}
                  </a>
                </li>
              ))}
              <li className="flex items-center gap-3">
                <Phone className="w-4 h-4 text-[#D4AF37] shrink-0" />
                <a
                  href={`tel:${SALON_INFO.phone}`}
                  className="text-xs text-[#E3C9A8] hover:text-[#D4AF37] transition-colors"
                >
                  {SALON_INFO.phoneFormatted}
                </a>
              </li>
              <li className="flex items-start gap-3">
                <Clock className="w-4 h-4 text-[#D4AF37] shrink-0 mt-0.5" />
                <span className="text-xs text-[#E3C9A8] leading-relaxed">{SALON_INFO.hours}</span>
              </li>
            </ul>

            <a
              href={`https://wa.me/91${SALON_INFO.whatsapp}?text=${encodeURIComponent(SALON_INFO.whatsappMessage)}`}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-5 inline-flex items-center gap-2 gold-gradient-bg text-brand-dark px-5 py-2.5 rounded-full text-xs font-bold shadow-gold hover:opacity-95 transition-all"
            >
              <MessageCircle className="w-4 h-4" />
              <span>Chat on WhatsApp</span>
            </a>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-12 pt-6 border-t border-[#D4AF37]/20 flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="text-[11px] text-[#E3C9A8]/80 font-sans">
            © {new Date().getFullYear()} {SALON_INFO.name}. All rights reserved.
          </p>
          <p className="text-[11px] text-[#E3C9A8]/80 font-sans flex items-center gap-1">
            Crafted with <Heart className="w-3 h-3 text-[#D4AF37]" /> in Palakkad, Kerala
          </p>
        </div>
      </div>
    </footer>
  );
}
