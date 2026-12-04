"use client";

import { useEffect, useState } from "react";
import { X, Phone, MessageCircle } from "lucide-react";
import { SDS_COMPANY, SDS_SERVICES } from "@/lib/sdsData";

export function openBookNowModal(prefill?: { service?: string; equipment?: string }) {
  window.dispatchEvent(new CustomEvent("sds:open-book-modal", { detail: prefill || {} }));
}

export default function SdsBookNowModal() {
  const [open, setOpen] = useState(false);
  const [form, setForm] = useState({
    customerName: "",
    phone: "",
    email: "",
    serviceRequired: "",
    equipmentRequired: "",
    projectLocation: "",
    requiredDate: "",
    websiteHoneypot: "",
  });
  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">("idle");
  const [feedback, setFeedback] = useState("");

  useEffect(() => {
    const onOpen = (e: Event) => {
      const detail = (e as CustomEvent<{ service?: string; equipment?: string }>).detail || {};
      setForm((prev) => ({
        ...prev,
        serviceRequired: detail.service || prev.serviceRequired,
        equipmentRequired: detail.equipment || prev.equipmentRequired,
      }));
      setStatus("idle");
      setFeedback("");
      setOpen(true);
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("sds:open-book-modal", onOpen);
    window.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener("sds:open-book-modal", onOpen);
      window.removeEventListener("keydown", onKey);
    };
  }, []);

  if (!open) return null;

  const telHref = `tel:${SDS_COMPANY.phonePrimary.replace(/[^0-9+]/g, "")}`;
  const waHref = `https://wa.me/${SDS_COMPANY.whatsappNumber}?text=${encodeURIComponent(
    SDS_COMPANY.whatsappMessage
  )}`;

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setStatus("submitting");
    setFeedback("");

    try {
      const res = await fetch("/api/sds-quote", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...form,
          email: form.email || "enquiry@sdscraneservices.in",
          serviceRequired: form.serviceRequired || "Crane Rental",
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        setStatus("error");
        setFeedback(data.error || "Please fill in your name, phone, and location.");
        return;
      }
      setStatus("success");
      setFeedback("Booking request received! We will call you shortly.");
      setForm({
        customerName: "",
        phone: "",
        email: "",
        serviceRequired: "",
        equipmentRequired: "",
        projectLocation: "",
        requiredDate: "",
        websiteHoneypot: "",
      });
    } catch {
      setStatus("error");
      setFeedback("Network error. Please call +91 7607318849.");
    }
  }

  return (
    <div
      className="fixed inset-0 z-50 bg-sds-navy/75 backdrop-blur-sm flex items-end sm:items-center justify-center p-0 sm:p-4"
      role="dialog"
      aria-modal="true"
      aria-label="Book Now"
      onClick={() => setOpen(false)}
    >
      <div
        className="relative w-full sm:max-w-md bg-white rounded-t-2xl sm:rounded-xl shadow-2xl overflow-hidden border border-sds-border max-h-[92dvh] flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="bg-sds-navy text-white px-5 py-3.5 flex items-center justify-between">
          <div>
            <h2 className="text-base font-extrabold text-white">Book Now</h2>
            <p className="text-[11px] text-white/75">
              Quick Crane &amp; JCB Booking
            </p>
          </div>
          <button
            type="button"
            onClick={() => setOpen(false)}
            className="w-8 h-8 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center text-white"
            aria-label="Close popup"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Body */}
        <div className="p-4 sm:p-5 overflow-y-auto">
          <div className="flex gap-2 mb-4">
            <a
              href={telHref}
              className="flex-1 inline-flex items-center justify-center gap-1.5 py-2.5 rounded-md bg-sds-grey text-sds-navy font-bold text-xs hover:bg-sds-yellow/25"
            >
              <Phone className="w-3.5 h-3.5" />
              Call Now
            </a>
            <a
              href={waHref}
              target="_blank"
              rel="noopener noreferrer"
              className="flex-1 inline-flex items-center justify-center gap-1.5 py-2.5 rounded-md bg-[#25D366]/15 text-[#145a32] font-bold text-xs hover:bg-[#25D366]/25"
            >
              <MessageCircle className="w-3.5 h-3.5" />
              WhatsApp
            </a>
          </div>

          <form onSubmit={handleSubmit} className="space-y-3" noValidate>
            <input
              type="text"
              tabIndex={-1}
              autoComplete="off"
              className="sr-only"
              value={form.websiteHoneypot}
              onChange={(e) => setForm({ ...form, websiteHoneypot: e.target.value })}
            />

            <input
              type="text"
              required
              placeholder="Your Name *"
              value={form.customerName}
              onChange={(e) => setForm({ ...form, customerName: e.target.value })}
              className="w-full px-3 py-2.5 rounded-md border border-sds-border text-base sm:text-sm text-sds-charcoal focus:outline-none focus:border-sds-navy"
            />

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              <input
                type="tel"
                required
                placeholder="Phone Number *"
                value={form.phone}
                onChange={(e) => setForm({ ...form, phone: e.target.value })}
                className="w-full px-3 py-2.5 rounded-md border border-sds-border text-base sm:text-sm text-sds-charcoal focus:outline-none focus:border-sds-navy"
              />
              <input
                type="email"
                placeholder="Email (optional)"
                value={form.email}
                onChange={(e) => setForm({ ...form, email: e.target.value })}
                className="w-full px-3 py-2.5 rounded-md border border-sds-border text-base sm:text-sm text-sds-charcoal focus:outline-none focus:border-sds-navy"
              />
            </div>

            <select
              value={form.serviceRequired}
              onChange={(e) => setForm({ ...form, serviceRequired: e.target.value })}
              className="w-full px-3 py-2.5 rounded-md border border-sds-border text-base sm:text-sm text-sds-charcoal bg-white focus:outline-none focus:border-sds-navy"
            >
              <option value="">Select Service</option>
              {SDS_SERVICES.map((s) => (
                <option key={s.slug} value={s.title}>
                  {s.title}
                </option>
              ))}
            </select>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              <input
                type="text"
                required
                placeholder="Location *"
                value={form.projectLocation}
                onChange={(e) => setForm({ ...form, projectLocation: e.target.value })}
                className="w-full px-3 py-2.5 rounded-md border border-sds-border text-base sm:text-sm text-sds-charcoal focus:outline-none focus:border-sds-navy"
              />
              <input
                type="date"
                value={form.requiredDate}
                onChange={(e) => setForm({ ...form, requiredDate: e.target.value })}
                className="w-full px-3 py-2.5 rounded-md border border-sds-border text-base sm:text-sm text-sds-charcoal focus:outline-none focus:border-sds-navy"
              />
            </div>

            <button
              type="submit"
              disabled={status === "submitting"}
              className="w-full py-3 rounded-md bg-sds-yellow hover:bg-sds-yellowHover text-sds-navy font-bold text-sm transition-colors disabled:opacity-60"
            >
              {status === "submitting" ? "Sending..." : "Confirm Booking Request"}
            </button>

            {feedback && (
              <p
                className={`text-xs font-semibold p-2.5 rounded ${
                  status === "success"
                    ? "bg-emerald-50 text-emerald-800"
                    : "bg-red-50 text-red-800"
                }`}
              >
                {feedback}
              </p>
            )}
          </form>
        </div>
      </div>
    </div>
  );
}
