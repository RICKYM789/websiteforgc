"use client";

import React from "react";
import { Phone, MapPin, Clock, Star, MessageCircle } from "lucide-react";
import { SALON_INFO } from "@/data/salonData";

export default function TopBar() {
  return (
    <div className="bg-brand-dark text-white text-xs py-2 px-4 border-b border-white/10 hidden md:block">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-2">
        <div className="flex items-center space-x-6">
          <a
            href={SALON_INFO.googleMapsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-1.5 text-gray-300 hover:text-brand-gold transition-colors"
          >
            <MapPin className="w-3.5 h-3.5 text-brand-gold" />
            <span className="truncate max-w-xs">Near Victoria College, Palakkad</span>
          </a>

          <div className="flex items-center gap-1.5 text-gray-300">
            <Clock className="w-3.5 h-3.5 text-brand-gold" />
            <span>{SALON_INFO.hours}</span>
          </div>

          <div className="flex items-center gap-1.5 text-gray-300">
            <Star className="w-3.5 h-3.5 fill-brand-gold text-brand-gold" />
            <span className="font-semibold text-white">{SALON_INFO.googleRating}★</span>
            <span className="text-gray-400">({SALON_INFO.googleReviewCount}+ Reviews)</span>
          </div>
        </div>

        <div className="flex items-center space-x-4">
          <a
            href={`tel:${SALON_INFO.phone}`}
            className="flex items-center gap-1.5 text-gray-200 hover:text-brand-gold transition-colors font-medium"
          >
            <Phone className="w-3.5 h-3.5 text-brand-gold" />
            <span>{SALON_INFO.phoneFormatted}</span>
          </a>

          <a
            href={`https://wa.me/91${SALON_INFO.whatsapp}?text=${encodeURIComponent(SALON_INFO.whatsappMessage)}`}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-1.5 bg-emerald-600/90 hover:bg-emerald-600 text-white px-2.5 py-1 rounded-full text-xs font-medium transition-all shadow-sm"
          >
            <MessageCircle className="w-3.5 h-3.5" />
            <span>WhatsApp Us</span>
          </a>
        </div>
      </div>
    </div>
  );
}
