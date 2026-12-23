"use client";

import { useState } from "react";
import { AlertCircle, CheckCircle2, Loader2, Mail } from "lucide-react";
import { careersConfig } from "@/config/careers";
import { validateEmail, validatePhone, validateUrl, validateResumeFile } from "@/lib/validation";
import { ResumeUploadField } from "@/components/forms/ResumeUploadField";

interface JobApplicationFormProps {
  positionTitle: string;
  slug: string;
}

export function JobApplicationForm({
  positionTitle,
  slug,
}: JobApplicationFormProps) {
  const [form, setForm] = useState({
    fullName: "",
    email: "",
    phone: "",
    currentLocation: "",
    positionAppliedFor: positionTitle,
    totalExperience: "",
    relevantExperience: "",
    employmentStatus: "Employed",
    linkedinUrl: "",
    portfolioUrl: "",
    expectedSalary: "",
    noticePeriod: "",
    coverLetter: "",
    additionalInfo: "",
    privacyConsent: false,
  });

  const [resumeFile, setResumeFile] = useState<File | null>(null);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [status, setStatus] = useState<"idle" | "submitting" | "submitted" | "unconfigured" | "error">("idle");
  const [referenceId, setReferenceId] = useState<string>("");
  const [errorMessage, setErrorMessage] = useState<string>("");

  const validate = () => {
    const next: Record<string, string> = {};
    if (!form.fullName.trim()) next.fullName = "Full name is required.";
    if (!validateEmail(form.email)) next.email = "Enter a valid email address.";
    if (!validatePhone(form.phone)) next.phone = "Enter a valid phone number.";
    if (!form.currentLocation.trim()) next.currentLocation = "Current location is required.";
    if (!form.totalExperience.trim()) next.totalExperience = "Total experience is required.";
    if (!form.relevantExperience.trim()) next.relevantExperience = "Relevant experience is required.";
    if (!form.noticePeriod.trim()) next.noticePeriod = "Notice period is required.";
    if (!validateUrl(form.linkedinUrl)) next.linkedinUrl = "Enter a valid URL starting with http(s)://.";
    if (!validateUrl(form.portfolioUrl)) next.portfolioUrl = "Enter a valid URL starting with http(s)://.";
    const resumeCheck = validateResumeFile(resumeFile);
    if (!resumeCheck.valid) next.resume = resumeCheck.error || "Invalid resume.";
    if (!form.privacyConsent) next.privacyConsent = "Please accept the privacy consent to proceed.";

    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    setStatus("submitting");
    setErrorMessage("");

    // Frontend-only mode guard: do not fabricate backend submission success
    if (!careersConfig.applicationEndpoint) {
      setReferenceId(`DRAFT-${slug.toUpperCase()}-${Date.now().toString().slice(-6)}`);
      setStatus("unconfigured");
      return;
    }

    try {
      const payload = new FormData();
      Object.entries(form).forEach(([k, v]) => payload.append(k, String(v)));
      if (resumeFile) payload.append("resume", resumeFile);

      const res = await fetch(careersConfig.applicationEndpoint, {
        method: "POST",
        body: payload,
      });

      if (!res.ok) throw new Error("Application submission failed.");
      const data = await res.json().catch(() => ({}));
      setReferenceId(data.referenceId || `APP-${Date.now().toString().slice(-6)}`);
      setStatus("submitted");
    } catch {
      setErrorMessage(
        `We could not reach the application server. Please email your resume directly to ${careersConfig.recruitmentEmail}.`
      );
      setStatus("error");
    }
  };

  if (status === "submitted") {
    return (
      <div className="surface-card rounded-2xl p-8 text-center">
        <CheckCircle2 className="w-10 h-10 text-[#22D3EE] mx-auto mb-3" />
        <h2 className="text-2xl font-bold text-[#F7F9FC]">Application Received</h2>
        <p className="mt-2 text-sm text-[#9BA6B8]">
          Your application for <strong className="text-[#F7F9FC]">{form.positionAppliedFor}</strong> has been submitted.
        </p>
        <p className="mt-2 text-xs font-mono text-[#60A5FA]">
          Reference ID: {referenceId}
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
            Frontend Preview Mode — Backend Endpoint Not Connected
          </h2>
        </div>
        <p className="text-sm text-[#9BA6B8] leading-relaxed">
          Your application details and resume (<strong className="text-[#F7F9FC]">{resumeFile?.name}</strong>) passed validation, but no live backend storage endpoint (<code className="text-xs text-[#60A5FA]">NEXT_PUBLIC_CAREERS_APPLY_ENDPOINT</code>) is configured yet. No data was transmitted.
        </p>
        <p className="text-xs font-mono text-[#9BA6B8]">
          Local Reference Placeholder: {referenceId}
        </p>
        <div className="pt-2 flex flex-wrap gap-3">
          <a
            href={`${careersConfig.recruitmentMailto}?subject=${encodeURIComponent(
              `Application: ${form.positionAppliedFor} — ${form.fullName}`
            )}`}
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-semibold bg-[#3B82F6] text-white"
          >
            <Mail className="w-4 h-4" />
            Email {careersConfig.recruitmentEmail} Directly
          </a>
          <button
            type="button"
            onClick={() => setStatus("idle")}
            className="px-5 py-2.5 rounded-xl text-sm font-semibold border border-white/15 text-[#F7F9FC]"
          >
            Edit Form
          </button>
        </div>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="glass-panel rounded-2xl p-6 sm:p-8 space-y-6">
      {status === "error" && (
        <div role="alert" className="rounded-xl border border-red-500/30 bg-red-500/10 p-4 text-sm text-red-300 flex items-start gap-2.5">
          <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
          <span>{errorMessage}</span>
        </div>
      )}

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        <Field label="Full Name" required error={errors.fullName}>
          <input
            type="text"
            value={form.fullName}
            onChange={(e) => setForm({ ...form, fullName: e.target.value })}
            className="form-input"
            placeholder="Your full name"
          />
        </Field>

        <Field label="Email Address" required error={errors.email}>
          <input
            type="email"
            value={form.email}
            onChange={(e) => setForm({ ...form, email: e.target.value })}
            className="form-input"
            placeholder="you@example.com"
          />
        </Field>

        <Field label="Phone Number" required error={errors.phone}>
          <input
            type="tel"
            value={form.phone}
            onChange={(e) => setForm({ ...form, phone: e.target.value })}
            className="form-input"
            placeholder="+91 ..."
          />
        </Field>

        <Field label="Current Location" required error={errors.currentLocation}>
          <input
            type="text"
            value={form.currentLocation}
            onChange={(e) => setForm({ ...form, currentLocation: e.target.value })}
            className="form-input"
            placeholder="City, Country"
          />
        </Field>

        <Field label="Position Applied For" required>
          <input
            type="text"
            value={form.positionAppliedFor}
            onChange={(e) => setForm({ ...form, positionAppliedFor: e.target.value })}
            className="form-input"
          />
        </Field>

        <Field label="Current Employment Status">
          <select
            value={form.employmentStatus}
            onChange={(e) => setForm({ ...form, employmentStatus: e.target.value })}
            className="form-input"
          >
            <option value="Employed">Employed</option>
            <option value="Notice Period">Serving Notice Period</option>
            <option value="Immediate Joiner">Immediately Available</option>
            <option value="Freelance">Freelance / Consultant</option>
            <option value="Student / Fresher">Student / Fresher</option>
          </select>
        </Field>

        <Field label="Total Experience" required error={errors.totalExperience}>
          <input
            type="text"
            value={form.totalExperience}
            onChange={(e) => setForm({ ...form, totalExperience: e.target.value })}
            className="form-input"
            placeholder="e.g., 3 years"
          />
        </Field>

        <Field label="Relevant Experience" required error={errors.relevantExperience}>
          <input
            type="text"
            value={form.relevantExperience}
            onChange={(e) => setForm({ ...form, relevantExperience: e.target.value })}
            className="form-input"
            placeholder="e.g., 2 years in Next.js"
          />
        </Field>

        <Field label="LinkedIn Profile" error={errors.linkedinUrl}>
          <input
            type="url"
            value={form.linkedinUrl}
            onChange={(e) => setForm({ ...form, linkedinUrl: e.target.value })}
            className="form-input"
            placeholder="https://linkedin.com/in/..."
          />
        </Field>

        <Field label="Portfolio / GitHub URL" error={errors.portfolioUrl}>
          <input
            type="url"
            value={form.portfolioUrl}
            onChange={(e) => setForm({ ...form, portfolioUrl: e.target.value })}
            className="form-input"
            placeholder="https://github.com/..."
          />
        </Field>

        <Field label="Expected Salary (Optional)">
          <input
            type="text"
            value={form.expectedSalary}
            onChange={(e) => setForm({ ...form, expectedSalary: e.target.value })}
            className="form-input"
            placeholder="Annual CTC / Monthly"
          />
        </Field>

        <Field label="Notice Period" required error={errors.noticePeriod}>
          <input
            type="text"
            value={form.noticePeriod}
            onChange={(e) => setForm({ ...form, noticePeriod: e.target.value })}
            className="form-input"
            placeholder="e.g., Immediate / 30 days"
          />
        </Field>
      </div>

      <ResumeUploadField
        file={resumeFile}
        onChange={setResumeFile}
        error={errors.resume}
      />

      <Field label="Cover Letter">
        <textarea
          rows={4}
          value={form.coverLetter}
          onChange={(e) => setForm({ ...form, coverLetter: e.target.value })}
          className="form-input"
          placeholder="Tell us why you're interested in this role..."
        />
      </Field>

      <Field label="Additional Information">
        <textarea
          rows={3}
          value={form.additionalInfo}
          onChange={(e) => setForm({ ...form, additionalInfo: e.target.value })}
          className="form-input"
          placeholder="Anything else you'd like our recruitment team to know..."
        />
      </Field>

      <div>
        <label className="flex items-start gap-3 text-xs sm:text-sm text-[#9BA6B8] cursor-pointer">
          <input
            type="checkbox"
            checked={form.privacyConsent}
            onChange={(e) => setForm({ ...form, privacyConsent: e.target.checked })}
            className="mt-1 w-4 h-4 accent-[#3B82F6]"
          />
          <span>
            I consent to Agile Invent processing my application data and resume for recruitment evaluation.
          </span>
        </label>
        {errors.privacyConsent && (
          <p className="mt-1.5 text-xs text-red-400">{errors.privacyConsent}</p>
        )}
      </div>

      <button
        type="submit"
        disabled={status === "submitting"}
        className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-xl text-sm font-semibold bg-[#3B82F6] hover:bg-[#2563EB] disabled:opacity-60 text-white transition-all"
      >
        {status === "submitting" && <Loader2 className="w-4 h-4 animate-spin" />}
        Submit Application
      </button>

      <style jsx>{`
        .form-input {
          width: 100%;
          padding: 0.65rem 0.9rem;
          border-radius: 0.75rem;
          background: var(--glass-input-bg);
          backdrop-filter: blur(8px);
          border: 1px solid rgba(255, 255, 255, 0.14);
          color: #f7f9fc;
          font-size: 0.875rem;
          transition: border-color 0.2s ease, box-shadow 0.2s ease;
        }
        .form-input:focus {
          outline: none;
          border-color: #3b82f6;
          box-shadow: 0 0 0 2px rgba(59, 130, 246, 0.25);
        }
      `}</style>
    </form>
  );
}

function Field({
  label,
  required,
  error,
  children,
}: {
  label: string;
  required?: boolean;
  error?: string;
  children: React.ReactNode;
}) {
  return (
    <div>
      <label className="block text-sm font-medium text-[#F7F9FC] mb-1.5">
        {label} {required && <span className="text-[#22D3EE]">*</span>}
      </label>
      {children}
      {error && <p className="mt-1 text-xs text-red-400">{error}</p>}
    </div>
  );
}
