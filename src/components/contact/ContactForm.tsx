"use client";

import { useState } from "react";
import { AlertCircle, CheckCircle2, Loader2, Phone, Mail } from "lucide-react";
import { contactConfig } from "@/config/contact";
import { companyConfig } from "@/config/company";
import { validateEmail, validatePhone } from "@/lib/validation";

export function ContactForm() {
  const [form, setForm] = useState({
    fullName: "",
    workEmail: "",
    phone: "",
    companyName: "",
    country: "",
    serviceRequired: contactConfig.serviceOptions[0] as string,
    budget: contactConfig.budgetOptions[0] as string,
    timeline: contactConfig.timelineOptions[0] as string,
    description: "",
  });

  const [errors, setErrors] = useState<Record<string, string>>({});
  const [status, setStatus] = useState<"idle" | "submitting" | "submitted" | "unconfigured" | "error">("idle");

  const validate = () => {
    const next: Record<string, string> = {};
    if (!form.fullName.trim()) next.fullName = "Full name is required.";
    if (!validateEmail(form.workEmail)) next.workEmail = "Enter a valid work email.";
    if (!validatePhone(form.phone)) next.phone = "Enter a valid phone number.";
    if (!form.country.trim()) next.country = "Country is required.";
    if (form.description.trim().length < 15) {
      next.description = "Please provide a brief project description (at least 15 characters).";
    }
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    setStatus("submitting");
    if (!contactConfig.apiEndpoint) {
      setStatus("unconfigured");
      return;
    }

    try {
      const res = await fetch(contactConfig.apiEndpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      if (!res.ok) throw new Error("Failed");
      setStatus("submitted");
    } catch {
      setStatus("error");
    }
  };

  if (status === "submitted") {
    return (
      <div className="surface-card rounded-2xl p-8 text-center">
        <CheckCircle2 className="w-10 h-10 text-[#22D3EE] mx-auto mb-3" />
        <h2 className="text-2xl font-bold text-[#F7F9FC]">Inquiry Received</h2>
        <p className="mt-2 text-sm text-[#9BA6B8]">
          Thank you for reaching out to {companyConfig.name}. Our team will review your project requirements and respond shortly.
        </p>
      </div>
    );
  }

  if (status === "unconfigured") {
    return (
      <div className="surface-card rounded-2xl p-8 space-y-4">
        <div className="flex items-center gap-2.5 text-[#22D3EE]">
          <AlertCircle className="w-5 h-5 shrink-0" />
          <h2 className="text-xl font-bold text-[#F7F9FC]">
            Frontend Preview Mode — Connect Backend Endpoint
          </h2>
        </div>
        <p className="text-sm text-[#9BA6B8] leading-relaxed">
          Your project inquiry passed all client-side validations, and no backend submission endpoint (<code className="text-xs text-[#60A5FA]">NEXT_PUBLIC_CONTACT_API_ENDPOINT</code>) is connected yet. You can send your inquiry directly via email, phone, or WhatsApp:
        </p>
        <div className="flex flex-wrap gap-3 pt-1">
          {companyConfig.emails.generalContact && (
            <a
              href={`mailto:${companyConfig.emails.generalContact}?subject=${encodeURIComponent(
                `Project Inquiry: ${form.serviceRequired} — ${form.fullName}`
              )}&body=${encodeURIComponent(
                `Name: ${form.fullName}\nCompany: ${form.companyName}\nPhone: ${form.phone}\nCountry: ${form.country}\nService: ${form.serviceRequired}\nBudget: ${form.budget}\nTimeline: ${form.timeline}\n\n${form.description}`
              )}`}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-semibold bg-[#3B82F6] text-white"
            >
              <Mail className="w-4 h-4" />
              Email {companyConfig.emails.generalContact}
            </a>
          )}
          <a
            href={companyConfig.phone.href}
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-semibold glass-button text-[#F7F9FC]"
          >
            <Phone className="w-4 h-4 text-[#22D3EE]" />
            Call {companyConfig.phone.display}
          </a>
          <a
            href={contactConfig.whatsapp.href}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-semibold border border-white/15 bg-white/[0.04] text-[#F7F9FC]"
          >
            {contactConfig.whatsapp.label}
          </a>
          <button
            type="button"
            onClick={() => setStatus("idle")}
            className="px-5 py-2.5 rounded-xl text-sm font-semibold text-[#9BA6B8] hover:text-[#F7F9FC]"
          >
            Back to Form
          </button>
        </div>
      </div>
    );
  }

  return (
    <form
      id="inquiry-form"
      onSubmit={handleSubmit}
      noValidate
      className="glass-panel rounded-2xl p-6 sm:p-8 space-y-5"
    >
      {status === "error" && (
        <div role="alert" className="rounded-xl border border-red-500/30 bg-red-500/10 p-4 text-sm text-red-300">
          Could not send your inquiry. Please call us at{" "}
          <a href={companyConfig.phone.href} className="underline">
            {companyConfig.phone.display}
          </a>
          .
        </div>
      )}

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        <div>
          <label htmlFor="c-name" className="block text-sm font-medium text-[#F7F9FC] mb-1.5">
            Full Name <span className="text-[#22D3EE]">*</span>
          </label>
          <input
            id="c-name"
            type="text"
            value={form.fullName}
            onChange={(e) => setForm({ ...form, fullName: e.target.value })}
            className="w-full px-3.5 py-2.5 rounded-xl glass-input text-sm"
            placeholder="Your full name"
          />
          {errors.fullName && <p className="mt-1 text-xs text-red-400">{errors.fullName}</p>}
        </div>

        <div>
          <label htmlFor="c-email" className="block text-sm font-medium text-[#F7F9FC] mb-1.5">
            Work Email <span className="text-[#22D3EE]">*</span>
          </label>
          <input
            id="c-email"
            type="email"
            value={form.workEmail}
            onChange={(e) => setForm({ ...form, workEmail: e.target.value })}
            className="w-full px-3.5 py-2.5 rounded-xl glass-input text-sm"
            placeholder="name@company.com"
          />
          {errors.workEmail && <p className="mt-1 text-xs text-red-400">{errors.workEmail}</p>}
        </div>

        <div>
          <label htmlFor="c-phone" className="block text-sm font-medium text-[#F7F9FC] mb-1.5">
            Phone Number <span className="text-[#22D3EE]">*</span>
          </label>
          <input
            id="c-phone"
            type="tel"
            value={form.phone}
            onChange={(e) => setForm({ ...form, phone: e.target.value })}
            className="w-full px-3.5 py-2.5 rounded-xl glass-input text-sm"
            placeholder="+91 ..."
          />
          {errors.phone && <p className="mt-1 text-xs text-red-400">{errors.phone}</p>}
        </div>

        <div>
          <label htmlFor="c-company" className="block text-sm font-medium text-[#F7F9FC] mb-1.5">
            Company Name
          </label>
          <input
            id="c-company"
            type="text"
            value={form.companyName}
            onChange={(e) => setForm({ ...form, companyName: e.target.value })}
            className="w-full px-3.5 py-2.5 rounded-xl glass-input text-sm"
            placeholder="Organization name"
          />
        </div>

        <div>
          <label htmlFor="c-country" className="block text-sm font-medium text-[#F7F9FC] mb-1.5">
            Country <span className="text-[#22D3EE]">*</span>
          </label>
          <input
            id="c-country"
            type="text"
            value={form.country}
            onChange={(e) => setForm({ ...form, country: e.target.value })}
            className="w-full px-3.5 py-2.5 rounded-xl glass-input text-sm"
            placeholder="India / UAE / USA / ..."
          />
          {errors.country && <p className="mt-1 text-xs text-red-400">{errors.country}</p>}
        </div>

        <div>
          <label htmlFor="c-service" className="block text-sm font-medium text-[#F7F9FC] mb-1.5">
            Service Required
          </label>
          <select
            id="c-service"
            value={form.serviceRequired}
            onChange={(e) => setForm({ ...form, serviceRequired: e.target.value })}
            className="w-full px-3.5 py-2.5 rounded-xl glass-input text-sm"
          >
            {contactConfig.serviceOptions.map((opt) => (
              <option key={opt} value={opt}>
                {opt}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label htmlFor="c-budget" className="block text-sm font-medium text-[#F7F9FC] mb-1.5">
            Project Budget
          </label>
          <select
            id="c-budget"
            value={form.budget}
            onChange={(e) => setForm({ ...form, budget: e.target.value })}
            className="w-full px-3.5 py-2.5 rounded-xl glass-input text-sm"
          >
            {contactConfig.budgetOptions.map((opt) => (
              <option key={opt} value={opt}>
                {opt}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label htmlFor="c-timeline" className="block text-sm font-medium text-[#F7F9FC] mb-1.5">
            Project Timeline
          </label>
          <select
            id="c-timeline"
            value={form.timeline}
            onChange={(e) => setForm({ ...form, timeline: e.target.value })}
            className="w-full px-3.5 py-2.5 rounded-xl glass-input text-sm"
          >
            {contactConfig.timelineOptions.map((opt) => (
              <option key={opt} value={opt}>
                {opt}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div>
        <label htmlFor="c-desc" className="block text-sm font-medium text-[#F7F9FC] mb-1.5">
          Project Description <span className="text-[#22D3EE]">*</span>
        </label>
        <textarea
          id="c-desc"
          rows={5}
          value={form.description}
          onChange={(e) => setForm({ ...form, description: e.target.value })}
          className="w-full px-3.5 py-2.5 rounded-xl bg-[#0B101C] border border-white/12 text-sm text-[#F7F9FC]"
          placeholder="Describe your product goals, key integrations, expected scale, or technical questions..."
        />
        {errors.description && (
          <p className="mt-1 text-xs text-red-400">{errors.description}</p>
        )}
      </div>

      {/* Spam protection integration point */}
      <div className="text-[11px] font-mono text-[#6C788E]">
        Spam-protection hook ready ({contactConfig.spamProtection.provider})
      </div>

      <button
        type="submit"
        disabled={status === "submitting"}
        className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-xl text-sm font-semibold bg-[#3B82F6] hover:bg-[#2563EB] disabled:opacity-60 text-white transition-all"
      >
        {status === "submitting" && <Loader2 className="w-4 h-4 animate-spin" />}
        Send Project Inquiry
      </button>
    </form>
  );
}
