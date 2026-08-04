"use client";

import React, { useState } from "react";
import { Phone, MessageCircle, MapPin, Clock, Send, Sparkles, CheckCircle2 } from "lucide-react";
import { SALON_INFO, SERVICES, BRANCHES } from "@/data/salonData";

export default function ContactSection() {
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    service: "Signature Bridal Makeover",
    eventDate: "",
    notes: "",
  });

  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);

    const message = `Hello Girls Corner! I would like to book an appointment.\n\n👤 Name: ${formData.name}\n📞 Phone: ${formData.phone}\n💄 Service: ${formData.service}\n📅 Preferred Date: ${formData.eventDate || "Flexible"}\n📝 Notes: ${formData.notes || "None"}`;

    // Redirect to WhatsApp with prefilled message
    window.open(`https://wa.me/91${SALON_INFO.whatsapp}?text=${encodeURIComponent(message)}`, "_blank");
  };

  return (
    <section id="contact" className="py-8 lg:py-12 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4">
          <div className="inline-flex items-center gap-2 bg-brand-accent px-4 py-1.5 rounded-full text-xs font-bold text-brand-primary uppercase tracking-widest">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Connect & Visit Us in Palakkad</span>
          </div>

          <h2 className="font-serif text-3xl sm:text-5xl font-bold text-brand-dark">
            Book Your Consultation or <span className="gold-gradient-text italic">Studio Appointment</span>
          </h2>

          <p className="text-sm sm:text-base text-brand-muted font-sans leading-relaxed">
            Ready for your bridal makeover, hair transformation, or academy enrollment? Fill out the quick form below or reach us instantly via WhatsApp.
          </p>
        </div>

        <div className="mt-8 lg:mt-14 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          
          {/* Left Contact Card & Info */}
          <div className="lg:col-span-5 space-y-8">
            <div className="rose-card rounded-3xl p-5 sm:p-8 border border-brand-secondary/30 shadow-sm space-y-6">
              <h3 className="font-serif text-2xl font-bold text-brand-dark">
                Studio Contact Details
              </h3>

              <div className="space-y-4 text-xs sm:text-sm text-brand-dark">
                {/* Phone */}
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-xl bg-white/40 flex items-center justify-center text-brand-dark shrink-0 shadow-md">
                    <Phone className="w-4 h-4" />
                  </div>
                  <div>
                    <p className="text-xs font-bold text-brand-dark uppercase tracking-wider">Phone Call</p>
                    <a href={`tel:${SALON_INFO.phone}`} className="font-semibold text-base text-brand-dark hover:text-brand-primary transition-colors">
                      {SALON_INFO.phoneFormatted}
                    </a>
                  </div>
                </div>

                {/* WhatsApp */}
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-xl bg-emerald-600 flex items-center justify-center text-white shrink-0 shadow-md">
                    <MessageCircle className="w-4 h-4" />
                  </div>
                  <div>
                    <p className="text-xs font-bold text-emerald-700 uppercase tracking-wider">WhatsApp Direct</p>
                    <a
                      href={`https://wa.me/91${SALON_INFO.whatsapp}?text=${encodeURIComponent(SALON_INFO.whatsappMessage)}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="font-semibold text-base text-brand-dark hover:text-emerald-700 transition-colors"
                    >
                      +91 {SALON_INFO.whatsapp}
                    </a>
                  </div>
                </div>

                {/* Branch Addresses */}
                <div className="space-y-4">
                  <p className="text-xs font-bold text-brand-dark uppercase tracking-wider">Our Branches</p>
                  {BRANCHES.map((branch) => (
                    <div key={branch.id} className="flex items-start gap-4">
                      <div className="w-10 h-10 rounded-xl bg-white/40 flex items-center justify-center text-brand-dark shrink-0 shadow-md">
                        <MapPin className="w-4 h-4" />
                      </div>
                      <div>
                        <p className="text-sm font-semibold text-brand-dark">{branch.name}</p>
                        <p className="text-xs leading-relaxed text-brand-dark">{branch.address}</p>
                        {branch.googleMapsUrl && (
                          <a
                            href={branch.googleMapsUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-[11px] text-brand-primary hover:underline block mt-1"
                          >
                            Open in Maps
                          </a>
                        )}
                      </div>
                    </div>
                  ))}
                </div>

                {/* Hours */}
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-xl bg-white/40 flex items-center justify-center text-brand-dark shrink-0 shadow-md">
                    <Clock className="w-4 h-4" />
                  </div>
                  <div>
                    <p className="text-xs font-bold text-brand-dark uppercase tracking-wider">Studio Working Hours</p>
                    <p className="font-medium text-brand-dark">{SALON_INFO.hours}</p>
                  </div>
                </div>
              </div>

              {/* Direct Maps Link */}
              <div className="pt-2">
                <a
                  href={SALON_INFO.googleMapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full flex items-center justify-center gap-2 border-2 border-brand-dark text-brand-dark hover:bg-white/30 py-3 rounded-2xl font-semibold text-xs transition-all"
                >
                  <MapPin className="w-4 h-4" />
                  <span>Open Location in Google Maps</span>
                </a>
              </div>
            </div>
          </div>

          {/* Right Booking Form */}
          <div className="lg:col-span-7 rose-card rounded-3xl p-5 sm:p-8 border border-brand-secondary/30 shadow-luxury">
            <div className="space-y-2 mb-6">
              <h3 className="font-serif text-2xl font-bold text-brand-dark">
                Reserve Your Date & Service
              </h3>
              <p className="text-xs text-brand-muted font-sans">
                Submit this form to instantly dispatch your booking request to our studio WhatsApp team for confirmation.
              </p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {/* Name */}
                <div>
                  <label className="block text-xs font-semibold text-brand-dark mb-1">
                    Your Full Name *
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Anjali Krishnan"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    className="w-full px-4 py-3 rounded-xl border border-brand-secondary/30 bg-white text-sm text-brand-dark focus:outline-none focus:ring-2 focus:ring-brand-primary"
                  />
                </div>

                {/* Phone */}
                <div>
                  <label className="block text-xs font-semibold text-brand-dark mb-1">
                    Phone / WhatsApp Number *
                  </label>
                  <input
                    type="tel"
                    required
                    placeholder="e.g. 9995022888"
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    className="w-full px-4 py-3 rounded-xl border border-brand-secondary/30 bg-white text-sm text-brand-dark focus:outline-none focus:ring-2 focus:ring-brand-primary"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {/* Service Selection */}
                <div>
                  <label className="block text-xs font-semibold text-brand-dark mb-1">
                    Select Desired Service *
                  </label>
                  <select
                    value={formData.service}
                    onChange={(e) => setFormData({ ...formData, service: e.target.value })}
                    className="w-full px-4 py-3 rounded-xl border border-brand-secondary/30 bg-white text-sm text-brand-dark focus:outline-none focus:ring-2 focus:ring-brand-primary"
                  >
                    <optgroup label="Bridal & Wedding">
                      <option value="Signature Bridal Makeover">Signature Bridal Makeover</option>
                      <option value="HD Wedding & Muhurtham Makeup">HD Wedding & Muhurtham Makeup</option>
                      <option value="Glamour Reception Makeup">Glamour Reception Makeup</option>
                      <option value="Trial Pre-Wedding Makeup">Trial Pre-Wedding Makeup</option>
                      <option value="Saree Draping & Styling">Saree Draping & Styling</option>
                      <option value="Custom Bridal Hairstyling">Custom Bridal Hairstyling</option>
                    </optgroup>
                    <optgroup label="Hair & Beauty">
                      <option value="Keratin & Smoothening Hair Treatment">Keratin & Smoothening Hair Treatment</option>
                      <option value="Precision Haircut & Blow-dry">Precision Haircut & Blow-dry</option>
                      <option value="Global Hair Coloring & Highlights">Global Hair Coloring & Highlights</option>
                      <option value="Party & Engagement Makeover">Party & Engagement Makeover</option>
                      <option value="Gel Extensions & Nail Art">Gel Extensions & Nail Art</option>
                    </optgroup>
                    <optgroup label="Beauty Academy">
                      <option value="Diploma in Professional Beautician Course">Diploma in Beautician Course</option>
                      <option value="Masterclass in Bridal Makeup Artistry">Masterclass in Bridal Makeup</option>
                      <option value="Certified Gel Nail Art Course">Certified Gel Nail Art Course</option>
                    </optgroup>
                  </select>
                </div>

                {/* Preferred Date */}
                <div>
                  <label className="block text-xs font-semibold text-brand-dark mb-1">
                    Preferred Date of Appointment
                  </label>
                  <input
                    type="date"
                    value={formData.eventDate}
                    onChange={(e) => setFormData({ ...formData, eventDate: e.target.value })}
                    className="w-full px-4 py-3 rounded-xl border border-brand-secondary/30 bg-white text-sm text-brand-dark focus:outline-none focus:ring-2 focus:ring-brand-primary"
                  />
                </div>
              </div>

              {/* Notes */}
              <div>
                <label className="block text-xs font-semibold text-brand-dark mb-1">
                  Additional Notes / Specific Requirements
                </label>
                <textarea
                  rows={3}
                  placeholder="e.g. Wedding venue location, saree type, or skin sensitivities..."
                  value={formData.notes}
                  onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
                  className="w-full px-4 py-3 rounded-xl border border-brand-secondary/30 bg-white text-sm text-brand-dark focus:outline-none focus:ring-2 focus:ring-brand-primary"
                />
              </div>

              {/* Submit CTA */}
              <button
                type="submit"
                className="w-full flex items-center justify-center gap-2 bg-emerald-600 hover:bg-emerald-700 text-white py-4 rounded-2xl font-bold text-sm shadow-lg transition-all"
              >
                <Send className="w-4 h-4" />
                <span>Send Booking Request via WhatsApp</span>
              </button>

              {submitted && (
                <div className="p-3 bg-emerald-50 border border-emerald-200 rounded-xl text-emerald-800 text-xs flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                  <span>Opening WhatsApp with your appointment request...</span>
                </div>
              )}
            </form>
          </div>

        </div>

        {/* Embedded Google Maps */}
        <div className="mt-8 lg:mt-10">
          <div className="grid grid-cols-1 sm:grid-cols-2 p-4 sm:p-10 gap-4 sm:gap-6">
            {/* Palakkad Map Card */}
            <div className="rounded-2xl overflow-hidden shadow-md">
              <div className="bg-white/90 backdrop-blur px-3 py-2 text-center">
                <p className="text-[11px] font-bold text-brand-dark uppercase tracking-wider">Girls Corner Palakkad</p>
              </div>
              <iframe
                title="Girls Corner Beauty Salon Location Map Palakkad"
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3919.608323896593!2d76.65427181480068!3d10.772336992324354!2m3!1f0!0f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3ba86ded70bf4255%3A0xb35a706b8bd82531!2sVictoria%20College%20Palakkad!5e0!3m2!1sen!2sin!4v1680000000000!5m2!1sen!2sin"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="w-full h-56 sm:h-64"
              />
            </div>

            {/* Coimbatore Map Card */}
            <div className="rounded-2xl overflow-hidden shadow-md">
              <div className="bg-white/90 backdrop-blur px-3 py-2 text-center">
                <p className="text-[11px] font-bold text-brand-dark uppercase tracking-wider">Girls Corner Coimbatore</p>
              </div>
              <iframe
                title="Girls Corner Beauty Salon Location Map Coimbatore"
                src={`https://www.google.com/maps?q=${encodeURIComponent("Opposite Annapoorna, Aparna Bus Stop, Kuniyamuthur, Coimbatore, Tamil Nadu 641008")}&output=embed&z=16`}
                width="100%"
                height="100%"
                style={{ border: 0 }}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="w-full h-56 sm:h-64"
              />
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}
