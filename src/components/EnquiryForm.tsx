"use client";

import React, { useState } from "react";
import { Send, CheckCircle2, AlertCircle, Loader2, Calendar, MapPin, DollarSign, MessageSquare, Phone, Mail, User } from "lucide-react";

interface EnquiryFormProps {
  initialService?: string;
  whatsappNumber?: string;
}

const serviceOptions = [
  "Sound System Rental",
  "The Jam Room (Rehearse • Record • Perform)",
  "Sound System Management Workshop for Churches & Institutions",
  "Sound System & Custom Flight Cases",
  "Front of House (FOH) Live Mixing & Audio Engineering",
  "Church Audio Consultation / Gear Setup",
  "Other Pro Audio Inquiries",
];

const budgetRanges = [
  "Under ₹25,000",
  "₹25,000 - ₹50,000",
  "₹50,000 - ₹1,00,000",
  "₹1,00,000 - ₹2,50,000",
  "Above ₹2,50,000 / Custom Touring Setup",
  "Flexible / Not Decided Yet",
];

export default function EnquiryForm({ initialService = "", whatsappNumber }: EnquiryFormProps) {
  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    phone: "",
    serviceType: initialService || serviceOptions[0],
    eventDate: "",
    startTime: "",
    endTime: "",
    eventLocation: "",
    city: "Dimapur",
    estimatedAudience: "200-500",
    estimatedBudget: "",
    message: "",
    privacyConsent: false,
    website_honeypot: "", // Anti-spam honeypot
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [success, setSuccess] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setSuccess(null);

    // Spam honeypot check
    if (formData.website_honeypot) {
      setSuccess("Your enquiry has been received!");
      return;
    }

    if (!formData.privacyConsent) {
      setError("Please check the consent box to proceed with your booking request.");
      return;
    }

    setIsSubmitting(true);

    try {
      const res = await fetch("/api/enquiries", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      const data = await res.json();

      if (!res.ok) {
        throw new Error(data.error || "Failed to submit enquiry. Please check your inputs.");
      }

      const refNum = data.referenceNumber || (data.enquiryId ? `UDS-2026-${data.enquiryId.slice(0, 4).toUpperCase()}` : "UDS-2026-LIVE");
      setSuccess(
        `Thank you, ${formData.fullName}! Your booking enquiry has been saved under Reference #${refNum}. The UD Sounds team will review equipment availability and contact you shortly via WhatsApp or phone.`
      );
      // Reset form
      setFormData({
        fullName: "",
        email: "",
        phone: "",
        serviceType: serviceOptions[0],
        eventDate: "",
        startTime: "",
        endTime: "",
        eventLocation: "",
        city: "Dimapur",
        estimatedAudience: "200-500",
        estimatedBudget: "",
        message: "",
        privacyConsent: false,
        website_honeypot: "",
      });
    } catch (err: any) {
      setError(err.message || "An unexpected error occurred while sending your enquiry.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="relative bg-white border border-zinc-200 rounded-2xl sm:rounded-3xl p-5 sm:p-8 md:p-10 shadow-xl">
      {/* Visual audio rack top accents */}
      <div className="flex items-center justify-between pb-4 sm:pb-6 mb-4 sm:mb-6 border-b border-zinc-200">
        <div className="flex items-center gap-2">
          <div className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-pulse" />
          <span className="text-[10px] sm:text-xs font-mono uppercase tracking-widest text-zinc-600 font-semibold">
            Official Booking / Quote Channel
          </span>
        </div>
        <div className="flex items-center gap-1.5">
          <span className="rack-screw" />
          <span className="rack-screw" />
        </div>
      </div>

      {success ? (
        <div className="py-12 px-4 text-center flex flex-col items-center gap-4">
          <div className="w-16 h-16 rounded-full bg-emerald-50 border border-emerald-200 flex items-center justify-center text-emerald-600 shadow-sm">
            <CheckCircle2 className="w-8 h-8" />
          </div>
          <h3 className="text-2xl font-bold text-zinc-950">Enquiry Received</h3>
          <p className="text-zinc-600 max-w-lg text-sm leading-relaxed">{success}</p>
          <button
            onClick={() => setSuccess(null)}
            className="mt-4 px-6 py-2.5 rounded-full text-xs font-bold text-white bg-zinc-950 hover:bg-zinc-800 transition-all shadow-sm active:scale-95"
          >
            Submit Another Request
          </button>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="space-y-4 sm:space-y-6">
          {error && (
            <div className="p-4 rounded-xl bg-red-50 border border-red-200 text-red-600 text-sm flex items-start gap-3">
              <AlertCircle className="w-5 h-5 shrink-0 mt-0.5" />
              <span>{error}</span>
            </div>
          )}

          {/* Hidden Honeypot Field */}
          <div className="hidden">
            <label htmlFor="website_honeypot">Leave blank</label>
            <input
              type="text"
              id="website_honeypot"
              name="website_honeypot"
              value={formData.website_honeypot}
              onChange={(e) => setFormData({ ...formData, website_honeypot: e.target.value })}
              tabIndex={-1}
              autoComplete="off"
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6">
            {/* Full Name */}
            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-zinc-700 mb-2">
                Full Name <span className="text-red-500">*</span>
              </label>
              <div className="relative">
                <User className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-zinc-400" />
                <input
                  type="text"
                  required
                  placeholder="e.g. Tiatemsu Jamir"
                  value={formData.fullName}
                  onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                  className="w-full pl-10 pr-4 py-3 rounded-xl bg-zinc-50 border border-zinc-300 text-zinc-900 placeholder-zinc-400 text-sm focus:outline-none focus:border-zinc-950 focus:ring-1 focus:ring-zinc-950 focus:bg-white transition-all"
                />
              </div>
            </div>

            {/* Phone or WhatsApp */}
            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-zinc-700 mb-2">
                Phone / WhatsApp <span className="text-red-500">*</span>
              </label>
              <div className="relative">
                <Phone className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-zinc-400" />
                <input
                  type="tel"
                  required
                  placeholder="e.g. +91 98620 XXXXX"
                  value={formData.phone}
                  onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                  className="w-full pl-10 pr-4 py-3 rounded-xl bg-zinc-50 border border-zinc-300 text-zinc-900 placeholder-zinc-400 text-sm focus:outline-none focus:border-zinc-950 focus:ring-1 focus:ring-zinc-950 focus:bg-white transition-all"
                />
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6">
            {/* Email Address */}
            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-zinc-700 mb-2">
                Email Address <span className="text-red-500">*</span>
              </label>
              <div className="relative">
                <Mail className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-zinc-400" />
                <input
                  type="email"
                  required
                  placeholder="name@organization.com"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  className="w-full pl-10 pr-4 py-3 rounded-xl bg-zinc-50 border border-zinc-300 text-zinc-900 placeholder-zinc-400 text-sm focus:outline-none focus:border-zinc-950 focus:ring-1 focus:ring-zinc-950 focus:bg-white transition-all"
                />
              </div>
            </div>

            {/* Service Type */}
            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-zinc-700 mb-2">
                Event / Service Type <span className="text-red-500">*</span>
              </label>
              <select
                value={formData.serviceType}
                onChange={(e) => setFormData({ ...formData, serviceType: e.target.value })}
                className="w-full px-4 py-3 rounded-xl bg-zinc-50 border border-zinc-300 text-zinc-900 text-sm focus:outline-none focus:border-zinc-950 focus:ring-1 focus:ring-zinc-950 focus:bg-white transition-all"
              >
                {serviceOptions.map((opt) => (
                  <option key={opt} value={opt} className="bg-white text-zinc-900">
                    {opt}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 sm:gap-6">
            {/* Event Date */}
            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-zinc-700 mb-2">
                Event Date
              </label>
              <div className="relative">
                <Calendar className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-zinc-400" />
                <input
                  type="date"
                  value={formData.eventDate}
                  onChange={(e) => setFormData({ ...formData, eventDate: e.target.value })}
                  className="w-full pl-10 pr-4 py-3 rounded-xl bg-zinc-50 border border-zinc-300 text-zinc-900 text-sm focus:outline-none focus:border-zinc-950 focus:ring-1 focus:ring-zinc-950 focus:bg-white transition-all"
                />
              </div>
            </div>

            {/* Start Time */}
            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-zinc-700 mb-2">
                Start Time
              </label>
              <input
                type="time"
                value={formData.startTime}
                onChange={(e) => setFormData({ ...formData, startTime: e.target.value })}
                className="w-full px-4 py-3 rounded-xl bg-zinc-50 border border-zinc-300 text-zinc-900 text-sm focus:outline-none focus:border-zinc-950 focus:ring-1 focus:ring-zinc-950 focus:bg-white transition-all"
              />
            </div>

            {/* End Time */}
            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-zinc-700 mb-2">
                End Time
              </label>
              <input
                type="time"
                value={formData.endTime}
                onChange={(e) => setFormData({ ...formData, endTime: e.target.value })}
                className="w-full px-4 py-3 rounded-xl bg-zinc-50 border border-zinc-300 text-zinc-900 text-sm focus:outline-none focus:border-zinc-950 focus:ring-1 focus:ring-zinc-950 focus:bg-white transition-all"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 sm:gap-6">
            {/* City / District */}
            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-zinc-700 mb-2">
                City / District
              </label>
              <select
                value={formData.city}
                onChange={(e) => setFormData({ ...formData, city: e.target.value })}
                className="w-full px-4 py-3 rounded-xl bg-zinc-50 border border-zinc-300 text-zinc-900 text-sm focus:outline-none focus:border-zinc-950 focus:ring-1 focus:ring-zinc-950 focus:bg-white transition-all"
              >
                <option value="Dimapur">Dimapur</option>
                <option value="Medziphema">Medziphema</option>
                <option value="Chumoukedima">Chumoukedima</option>
                <option value="Kohima">Kohima</option>
                <option value="Mokokchung">Mokokchung</option>
                <option value="Wokha">Wokha</option>
                <option value="Other Nagaland">Other Nagaland</option>
              </select>
            </div>

            {/* Specific Venue */}
            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-zinc-700 mb-2">
                Specific Venue
              </label>
              <div className="relative">
                <MapPin className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-zinc-400" />
                <input
                  type="text"
                  placeholder="e.g. Town Hall / Church"
                  value={formData.eventLocation}
                  onChange={(e) => setFormData({ ...formData, eventLocation: e.target.value })}
                  className="w-full pl-10 pr-4 py-3 rounded-xl bg-zinc-50 border border-zinc-300 text-zinc-900 placeholder-zinc-400 text-sm focus:outline-none focus:border-zinc-950 focus:ring-1 focus:ring-zinc-950 focus:bg-white transition-all"
                />
              </div>
            </div>

            {/* Estimated Audience */}
            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-zinc-700 mb-2">
                Est. Audience
              </label>
              <select
                value={formData.estimatedAudience}
                onChange={(e) => setFormData({ ...formData, estimatedAudience: e.target.value })}
                className="w-full px-4 py-3 rounded-xl bg-zinc-50 border border-zinc-300 text-zinc-900 text-sm focus:outline-none focus:border-zinc-950 focus:ring-1 focus:ring-zinc-950 focus:bg-white transition-all"
              >
                <option value="50-200">50 - 200 people</option>
                <option value="200-500">200 - 500 people</option>
                <option value="500-1500">500 - 1,500 people</option>
                <option value="1500-3000">1,500 - 3,000 people</option>
                <option value="3000+">3,000+ Concert setup</option>
              </select>
            </div>
          </div>

          {/* Message / Requirements */}
          <div>
            <label className="block text-xs font-semibold uppercase tracking-wider text-zinc-700 mb-2">
              Event Details & Equipment Requirements <span className="text-red-500">*</span>
            </label>
            <div className="relative">
              <MessageSquare className="absolute left-3.5 top-3.5 w-4 h-4 text-zinc-400" />
              <textarea
                required
                rows={4}
                placeholder="Tell us about the audience size, venue acoustics, band setup, number of microphones, or specific dates for church workshops..."
                value={formData.message}
                onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                className="w-full pl-10 pr-4 py-3 rounded-xl bg-zinc-50 border border-zinc-300 text-zinc-900 placeholder-zinc-400 text-sm focus:outline-none focus:border-zinc-950 focus:ring-1 focus:ring-zinc-950 focus:bg-white transition-all"
              />
            </div>
          </div>

          {/* Privacy Consent */}
          <div className="flex items-start gap-3">
            <input
              type="checkbox"
              id="privacyConsent"
              checked={formData.privacyConsent}
              onChange={(e) => setFormData({ ...formData, privacyConsent: e.target.checked })}
              className="mt-1 w-4 h-4 rounded border-zinc-300 bg-white text-zinc-950 focus:ring-zinc-950 focus:ring-offset-white"
            />
            <label htmlFor="privacyConsent" className="text-xs text-zinc-600 leading-normal">
              I consent to UD Sounds storing this information to prepare a personalized quote and contact me regarding this audio rental or workshop inquiry.
            </label>
          </div>

          {/* Submit Button */}
          <button
            type="submit"
            disabled={isSubmitting}
            className="w-full relative inline-flex items-center justify-center gap-2.5 py-4 px-8 rounded-2xl text-sm font-bold text-white bg-zinc-950 hover:bg-zinc-800 shadow-lg shadow-zinc-950/10 transition-all duration-200 active:scale-[0.99] disabled:opacity-50 disabled:pointer-events-none"
          >
            {isSubmitting ? (
              <>
                <Loader2 className="w-5 h-5 animate-spin" />
                <span>Submitting to Database...</span>
              </>
            ) : (
              <>
                <Send className="w-5 h-5 text-amber-400" />
                <span>Submit Quote & Booking Request</span>
              </>
            )}
          </button>
        </form>
      )}
    </div>
  );
}
