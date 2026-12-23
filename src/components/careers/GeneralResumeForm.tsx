"use client";

import { useState } from "react";
import { AlertCircle, CheckCircle2, Loader2, Mail } from "lucide-react";
import { careersConfig } from "@/config/careers";
import { validateEmail, validatePhone, validateResumeFile } from "@/lib/validation";
import { ResumeUploadField } from "@/components/forms/ResumeUploadField";

export function GeneralResumeForm({
  defaultInterest = "Full-time / General",
}: {
  defaultInterest?: string;
}) {
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    preferredDepartment: "Software Engineering",
    interestType: defaultInterest,
    skills: "",
    experience: "",
    message: "",
    privacyConsent: false,
  });
  const [resumeFile, setResumeFile] = useState<File | null>(null);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [status, setStatus] = useState<"idle" | "submitting" | "submitted" | "unconfigured" | "error">("idle");

  const validate = () => {
    const next: Record<string, string> = {};
    if (!form.name.trim()) next.name = "Name is required.";
    if (!validateEmail(form.email)) next.email = "Enter a valid email address.";
    if (!validatePhone(form.phone)) next.phone = "Enter a valid phone number.";
    if (!form.skills.trim()) next.skills = "Please list your core skills.";
    if (!form.experience.trim()) next.experience = "Please specify your experience level.";
    const resumeCheck = validateResumeFile(resumeFile);
    if (!resumeCheck.valid) next.resume = resumeCheck.error || "Invalid resume file.";
    if (!form.privacyConsent) next.privacyConsent = "Please accept the privacy consent.";
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    setStatus("submitting");
    if (!careersConfig.generalResumeEndpoint) {
      setStatus("unconfigured");
      return;
    }

    try {
      const payload = new FormData();
      Object.entries(form).forEach(([k, v]) => payload.append(k, String(v)));
      if (resumeFile) payload.append("resume", resumeFile);

      const res = await fetch(careersConfig.generalResumeEndpoint, {
        method: "POST",
        body: payload,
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
        <h2 className="text-2xl font-bold text-[#F7F9FC]">Profile Submitted</h2>
        <p className="mt-2 text-sm text-[#9BA6B8]">
          Thank you for sharing your resume with Agile Invent&apos;s recruitment team.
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
            Frontend Integration Ready — Email Our Careers Team
          </h2>
        </div>
        <p className="text-sm text-[#9BA6B8] leading-relaxed">
          Your profile and resume (<strong className="text-[#F7F9FC]">{resumeFile?.name}</strong>) were validated locally, and no backend endpoint (<code className="text-xs text-[#60A5FA]">NEXT_PUBLIC_CAREERS_GENERAL_ENDPOINT</code>) is connected yet. To share your profile immediately, email our recruitment team directly:
        </p>
        <div className="flex flex-wrap gap-3 pt-1">
          <a
            href={`${careersConfig.recruitmentMailto}?subject=${encodeURIComponent(
              `Resume Submission: ${form.preferredDepartment} — ${form.name}`
            )}&body=${encodeURIComponent(
              `Name: ${form.name}\nPhone: ${form.phone}\nDepartment: ${form.preferredDepartment}\nExperience: ${form.experience}\nSkills: ${form.skills}\n\n${form.message}`
            )}`}
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-semibold bg-[#3B82F6] text-white"
          >
            <Mail className="w-4 h-4" />
            Send to {careersConfig.recruitmentEmail}
          </a>
          <button
            type="button"
            onClick={() => setStatus("idle")}
            className="px-5 py-2.5 rounded-xl text-sm font-semibold border border-white/15 text-[#F7F9FC]"
          >
            Back to Form
          </button>
        </div>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="glass-panel rounded-2xl p-6 sm:p-8 space-y-5">
      {status === "error" && (
        <div role="alert" className="rounded-xl border border-red-500/30 bg-red-500/10 p-4 text-sm text-red-300">
          Unable to submit right now. Please email your resume to{" "}
          <a href={careersConfig.recruitmentMailto} className="underline">
            {careersConfig.recruitmentEmail}
          </a>
          .
        </div>
      )}

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        <div>
          <label className="block text-sm font-medium text-[#F7F9FC] mb-1.5">
            Name <span className="text-[#22D3EE]">*</span>
          </label>
          <input
            type="text"
            value={form.name}
            onChange={(e) => setForm({ ...form, name: e.target.value })}
            className="w-full px-3.5 py-2.5 rounded-xl glass-input text-sm"
            placeholder="Your full name"
          />
          {errors.name && <p className="mt-1 text-xs text-red-400">{errors.name}</p>}
        </div>

        <div>
          <label className="block text-sm font-medium text-[#F7F9FC] mb-1.5">
            Email <span className="text-[#22D3EE]">*</span>
          </label>
          <input
            type="email"
            value={form.email}
            onChange={(e) => setForm({ ...form, email: e.target.value })}
            className="w-full px-3.5 py-2.5 rounded-xl glass-input text-sm"
            placeholder="you@example.com"
          />
          {errors.email && <p className="mt-1 text-xs text-red-400">{errors.email}</p>}
        </div>

        <div>
          <label className="block text-sm font-medium text-[#F7F9FC] mb-1.5">
            Phone <span className="text-[#22D3EE]">*</span>
          </label>
          <input
            type="tel"
            value={form.phone}
            onChange={(e) => setForm({ ...form, phone: e.target.value })}
            className="w-full px-3.5 py-2.5 rounded-xl glass-input text-sm"
            placeholder="+91 ..."
          />
          {errors.phone && <p className="mt-1 text-xs text-red-400">{errors.phone}</p>}
        </div>

        <div>
          <label className="block text-sm font-medium text-[#F7F9FC] mb-1.5">
            Preferred Department
          </label>
          <select
            value={form.preferredDepartment}
            onChange={(e) => setForm({ ...form, preferredDepartment: e.target.value })}
            className="w-full px-3.5 py-2.5 rounded-xl glass-input text-sm"
          >
            {careersConfig.roleCategories.map((cat) => (
              <option key={cat.department} value={cat.department}>
                {cat.department}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label className="block text-sm font-medium text-[#F7F9FC] mb-1.5">
            Opportunity Type
          </label>
          <select
            value={form.interestType}
            onChange={(e) => setForm({ ...form, interestType: e.target.value })}
            className="w-full px-3.5 py-2.5 rounded-xl glass-input text-sm"
          >
            <option value="Full-time / General">Full-time / Experienced</option>
            <option value="Fresher / Entry-level">Fresher / Entry-level</option>
            <option value="Internship Interest">Internship Interest</option>
          </select>
        </div>

        <div>
          <label className="block text-sm font-medium text-[#F7F9FC] mb-1.5">
            Experience <span className="text-[#22D3EE]">*</span>
          </label>
          <input
            type="text"
            value={form.experience}
            onChange={(e) => setForm({ ...form, experience: e.target.value })}
            className="w-full px-3.5 py-2.5 rounded-xl glass-input text-sm"
            placeholder="e.g., Fresher / 2+ years"
          />
          {errors.experience && <p className="mt-1 text-xs text-red-400">{errors.experience}</p>}
        </div>
      </div>

      <div>
        <label className="block text-sm font-medium text-[#F7F9FC] mb-1.5">
          Key Skills <span className="text-[#22D3EE]">*</span>
        </label>
        <input
          type="text"
          value={form.skills}
          onChange={(e) => setForm({ ...form, skills: e.target.value })}
          className="w-full px-3.5 py-2.5 rounded-xl bg-[#0B101C] border border-white/12 text-sm text-[#F7F9FC]"
          placeholder="e.g., React, Next.js, Node.js, Python, SMPP, UI/UX"
        />
        {errors.skills && <p className="mt-1 text-xs text-red-400">{errors.skills}</p>}
      </div>

      <ResumeUploadField
        file={resumeFile}
        onChange={setResumeFile}
        error={errors.resume}
      />

      <div>
        <label className="block text-sm font-medium text-[#F7F9FC] mb-1.5">
          Message
        </label>
        <textarea
          rows={4}
          value={form.message}
          onChange={(e) => setForm({ ...form, message: e.target.value })}
          className="w-full px-3.5 py-2.5 rounded-xl bg-[#0B101C] border border-white/12 text-sm text-[#F7F9FC]"
          placeholder="Share links to your GitHub, portfolio, or roles you're interested in..."
        />
      </div>

      <div>
        <label className="flex items-start gap-3 text-xs sm:text-sm text-[#9BA6B8] cursor-pointer">
          <input
            type="checkbox"
            checked={form.privacyConsent}
            onChange={(e) => setForm({ ...form, privacyConsent: e.target.checked })}
            className="mt-1 w-4 h-4 accent-[#3B82F6]"
          />
          <span>
            I consent to Agile Invent reviewing my profile and resume for future opportunities.
          </span>
        </label>
        {errors.privacyConsent && (
          <p className="mt-1 text-xs text-red-400">{errors.privacyConsent}</p>
        )}
      </div>

      <button
        type="submit"
        disabled={status === "submitting"}
        className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-xl text-sm font-semibold bg-[#3B82F6] hover:bg-[#2563EB] disabled:opacity-60 text-white transition-all"
      >
        {status === "submitting" && <Loader2 className="w-4 h-4 animate-spin" />}
        Submit Profile
      </button>
    </form>
  );
}
