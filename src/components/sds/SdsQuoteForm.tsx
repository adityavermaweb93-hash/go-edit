"use client";

import { useEffect, useState } from "react";
import { SDS_SERVICES } from "@/lib/sdsData";

interface SdsQuoteFormProps {
  defaultService?: string;
  defaultEquipment?: string;
}

export default function SdsQuoteForm({
  defaultService = "",
  defaultEquipment = "",
}: SdsQuoteFormProps) {
  const [form, setForm] = useState({
    customerName: "",
    companyName: "",
    phone: "",
    email: "",
    serviceRequired: defaultService,
    equipmentRequired: defaultEquipment,
    projectLocation: "",
    rentalDuration: "",
    requiredDate: "",
    projectDetails: "",
    websiteHoneypot: "",
  });

  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">("idle");
  const [feedback, setFeedback] = useState("");

  useEffect(() => {
    const handler = (e: Event) => {
      const detail = (e as CustomEvent<{ service?: string; equipment?: string }>).detail;
      if (!detail) return;
      setForm((prev) => ({
        ...prev,
        serviceRequired: detail.service ?? prev.serviceRequired,
        equipmentRequired: detail.equipment ?? prev.equipmentRequired,
      }));
    };
    window.addEventListener("sds:prefill-quote", handler);
    return () => window.removeEventListener("sds:prefill-quote", handler);
  }, []);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setStatus("submitting");
    setFeedback("");

    try {
      const res = await fetch("/api/sds-quote", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      const data = await res.json();
      if (!res.ok) {
        setStatus("error");
        setFeedback(data.error || "Please check all required fields and try again.");
        return;
      }
      setStatus("success");
      setFeedback(
        data.message ||
          "Thank you! Your quotation request has been received. Our team will contact you shortly."
      );
      setForm({
        customerName: "",
        companyName: "",
        phone: "",
        email: "",
        serviceRequired: "",
        equipmentRequired: "",
        projectLocation: "",
        rentalDuration: "",
        requiredDate: "",
        projectDetails: "",
        websiteHoneypot: "",
      });
    } catch {
      setStatus("error");
      setFeedback("Network error. Please call +91 7607318849 or try again.");
    }
  }

  return (
    <div
      id="sds-quote-form"
      className="bg-white border border-sds-border rounded-xl p-6 sm:p-8 shadow-md"
    >
      <form onSubmit={handleSubmit} className="space-y-5" noValidate>
        {/* Honeypot */}
        <div className="sr-only" aria-hidden="true">
          <label htmlFor="sds_website_hp">Website</label>
          <input
            id="sds_website_hp"
            type="text"
            tabIndex={-1}
            autoComplete="off"
            value={form.websiteHoneypot}
            onChange={(e) => setForm({ ...form, websiteHoneypot: e.target.value })}
          />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label htmlFor="sds_name" className="block text-sm font-semibold text-sds-navy mb-1.5">
              Customer Name *
            </label>
            <input
              id="sds_name"
              type="text"
              required
              placeholder="Your full name"
              value={form.customerName}
              onChange={(e) => setForm({ ...form, customerName: e.target.value })}
              className="w-full px-3.5 py-2.5 rounded-md border border-sds-border text-sds-charcoal text-sm focus:outline-none focus:border-sds-navy focus:ring-2 focus:ring-sds-yellow/40"
            />
          </div>

          <div>
            <label htmlFor="sds_company" className="block text-sm font-semibold text-sds-navy mb-1.5">
              Company Name (Optional)
            </label>
            <input
              id="sds_company"
              type="text"
              placeholder="Company or organization"
              value={form.companyName}
              onChange={(e) => setForm({ ...form, companyName: e.target.value })}
              className="w-full px-3.5 py-2.5 rounded-md border border-sds-border text-sds-charcoal text-sm focus:outline-none focus:border-sds-navy focus:ring-2 focus:ring-sds-yellow/40"
            />
          </div>

          <div>
            <label htmlFor="sds_phone" className="block text-sm font-semibold text-sds-navy mb-1.5">
              Phone Number *
            </label>
            <input
              id="sds_phone"
              type="tel"
              required
              placeholder="+91 XXXXX XXXXX"
              value={form.phone}
              onChange={(e) => setForm({ ...form, phone: e.target.value })}
              className="w-full px-3.5 py-2.5 rounded-md border border-sds-border text-sds-charcoal text-sm focus:outline-none focus:border-sds-navy focus:ring-2 focus:ring-sds-yellow/40"
            />
          </div>

          <div>
            <label htmlFor="sds_email" className="block text-sm font-semibold text-sds-navy mb-1.5">
              Email Address *
            </label>
            <input
              id="sds_email"
              type="email"
              required
              placeholder="you@company.com"
              value={form.email}
              onChange={(e) => setForm({ ...form, email: e.target.value })}
              className="w-full px-3.5 py-2.5 rounded-md border border-sds-border text-sds-charcoal text-sm focus:outline-none focus:border-sds-navy focus:ring-2 focus:ring-sds-yellow/40"
            />
          </div>

          <div>
            <label htmlFor="sds_service" className="block text-sm font-semibold text-sds-navy mb-1.5">
              Service Required *
            </label>
            <select
              id="sds_service"
              required
              value={form.serviceRequired}
              onChange={(e) => setForm({ ...form, serviceRequired: e.target.value })}
              className="w-full px-3.5 py-2.5 rounded-md border border-sds-border text-sds-charcoal text-sm bg-white focus:outline-none focus:border-sds-navy focus:ring-2 focus:ring-sds-yellow/40"
            >
              <option value="">Select a service</option>
              {SDS_SERVICES.map((s) => (
                <option key={s.slug} value={s.title}>
                  {s.title}
                </option>
              ))}
              <option value="Other Heavy Equipment">Other Heavy Equipment</option>
            </select>
          </div>

          <div>
            <label htmlFor="sds_equipment" className="block text-sm font-semibold text-sds-navy mb-1.5">
              Equipment Required
            </label>
            <input
              id="sds_equipment"
              type="text"
              placeholder="e.g., Telescopic Crane, JCB, Rough Terrain Crane"
              value={form.equipmentRequired}
              onChange={(e) => setForm({ ...form, equipmentRequired: e.target.value })}
              className="w-full px-3.5 py-2.5 rounded-md border border-sds-border text-sds-charcoal text-sm focus:outline-none focus:border-sds-navy focus:ring-2 focus:ring-sds-yellow/40"
            />
          </div>

          <div>
            <label htmlFor="sds_location" className="block text-sm font-semibold text-sds-navy mb-1.5">
              Project Location *
            </label>
            <input
              id="sds_location"
              type="text"
              required
              placeholder="City / Site address"
              value={form.projectLocation}
              onChange={(e) => setForm({ ...form, projectLocation: e.target.value })}
              className="w-full px-3.5 py-2.5 rounded-md border border-sds-border text-sds-charcoal text-sm focus:outline-none focus:border-sds-navy focus:ring-2 focus:ring-sds-yellow/40"
            />
          </div>

          <div>
            <label htmlFor="sds_duration" className="block text-sm font-semibold text-sds-navy mb-1.5">
              Rental Duration
            </label>
            <input
              id="sds_duration"
              type="text"
              placeholder="e.g., 1 Day, 1 Week, 1 Month"
              value={form.rentalDuration}
              onChange={(e) => setForm({ ...form, rentalDuration: e.target.value })}
              className="w-full px-3.5 py-2.5 rounded-md border border-sds-border text-sds-charcoal text-sm focus:outline-none focus:border-sds-navy focus:ring-2 focus:ring-sds-yellow/40"
            />
          </div>

          <div>
            <label htmlFor="sds_date" className="block text-sm font-semibold text-sds-navy mb-1.5">
              Required Date
            </label>
            <input
              id="sds_date"
              type="date"
              value={form.requiredDate}
              onChange={(e) => setForm({ ...form, requiredDate: e.target.value })}
              className="w-full px-3.5 py-2.5 rounded-md border border-sds-border text-sds-charcoal text-sm focus:outline-none focus:border-sds-navy focus:ring-2 focus:ring-sds-yellow/40"
            />
          </div>
        </div>

        <div>
          <label htmlFor="sds_details" className="block text-sm font-semibold text-sds-navy mb-1.5">
            Project Details
          </label>
          <textarea
            id="sds_details"
            rows={4}
            placeholder="Share lifting weight, site conditions, or fabrication scope..."
            value={form.projectDetails}
            onChange={(e) => setForm({ ...form, projectDetails: e.target.value })}
            className="w-full px-3.5 py-2.5 rounded-md border border-sds-border text-sds-charcoal text-sm focus:outline-none focus:border-sds-navy focus:ring-2 focus:ring-sds-yellow/40"
          />
        </div>

        <button
          type="submit"
          disabled={status === "submitting"}
          className="inline-flex items-center justify-center px-7 py-3.5 rounded-md bg-sds-yellow hover:bg-sds-yellowHover text-sds-navy font-bold text-base transition-all shadow-sm disabled:opacity-60"
        >
          {status === "submitting" ? "Sending..." : "Request a Quote"}
        </button>

        {feedback && (
          <div
            role={status === "error" ? "alert" : "status"}
            className={`p-3.5 rounded-md text-sm font-semibold ${
              status === "success"
                ? "bg-emerald-50 text-emerald-900 border border-emerald-200"
                : "bg-red-50 text-red-900 border border-red-200"
            }`}
          >
            {feedback}
          </div>
        )}
      </form>
    </div>
  );
}
