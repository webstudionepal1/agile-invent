"use client";

import { useRef, useState } from "react";
import { UploadCloud, FileText, X, RefreshCw, AlertCircle, CheckCircle2 } from "lucide-react";
import { careersConfig } from "@/config/careers";
import { validateResumeFile } from "@/lib/validation";

interface ResumeUploadFieldProps {
  file: File | null;
  onChange: (file: File | null) => void;
  error?: string;
}

export function ResumeUploadField({
  file,
  onChange,
  error: externalError,
}: ResumeUploadFieldProps) {
  const inputRef = useRef<HTMLInputElement>(null);
  const [localError, setLocalError] = useState<string>("");
  const [progress, setProgress] = useState<number>(0);

  const error = externalError || localError;

  const handleFileSelected = (selected: File | null) => {
    setLocalError("");
    if (!selected) {
      onChange(null);
      setProgress(0);
      return;
    }

    const validation = validateResumeFile(selected);
    if (!validation.valid) {
      setLocalError(validation.error || "Invalid resume file.");
      onChange(null);
      setProgress(0);
      if (inputRef.current) inputRef.current.value = "";
      return;
    }

    // Simulate client-side file staging progress (ready for signed storage upload)
    setProgress(25);
    onChange(selected);
    setTimeout(() => setProgress(70), 120);
    setTimeout(() => setProgress(100), 260);
  };

  const handleRemove = () => {
    onChange(null);
    setLocalError("");
    setProgress(0);
    if (inputRef.current) inputRef.current.value = "";
  };

  return (
    <div>
      <label className="block text-sm font-medium text-[#F7F9FC] mb-2">
        Resume / CV <span className="text-[#22D3EE]">*</span>
      </label>

      <input
        ref={inputRef}
        type="file"
        accept=".pdf,.doc,.docx,application/pdf,application/msword,application/vnd.openxmlformats-officedocument.wordprocessingml.document"
        onChange={(e) => handleFileSelected(e.target.files?.[0] ?? null)}
        className="sr-only"
        id="resume-file-input"
      />

      {!file ? (
        <label
          htmlFor="resume-file-input"
          className="flex flex-col items-center justify-center rounded-xl border border-dashed border-white/25 glass hover:border-[#3B82F6]/65 px-6 py-8 text-center cursor-pointer transition-colors"
        >
          <UploadCloud className="w-8 h-8 text-[#60A5FA] mb-2.5" aria-hidden="true" />
          <span className="text-sm font-medium text-[#F7F9FC]">
            Click to upload your resume
          </span>
          <span className="text-xs text-[#9BA6B8] mt-1">
            Accepted formats: PDF, DOC, DOCX (max {careersConfig.maxResumeSizeMb} MB)
          </span>
        </label>
      ) : (
        <div className="rounded-xl glass-card p-4">
          <div className="flex items-start justify-between gap-3">
            <div className="flex items-center gap-3 min-w-0">
              <div className="w-10 h-10 rounded-lg bg-blue-500/15 border border-blue-500/25 flex items-center justify-center shrink-0">
                <FileText className="w-5 h-5 text-[#60A5FA]" aria-hidden="true" />
              </div>
              <div className="min-w-0">
                <p className="text-sm font-semibold text-[#F7F9FC] truncate">
                  {file.name}
                </p>
                <p className="text-xs text-[#9BA6B8]">
                  {(file.size / 1024 / 1024).toFixed(2)} MB
                </p>
              </div>
            </div>

            <div className="flex items-center gap-2 shrink-0">
              <button
                type="button"
                onClick={() => inputRef.current?.click()}
                aria-label="Replace resume"
                className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg text-xs font-medium border border-white/10 bg-white/[0.04] text-[#F7F9FC] hover:bg-white/[0.09]"
              >
                <RefreshCw className="w-3.5 h-3.5" aria-hidden="true" />
                Replace
              </button>
              <button
                type="button"
                onClick={handleRemove}
                aria-label="Remove resume"
                className="inline-flex items-center justify-center w-8 h-8 rounded-lg border border-white/10 bg-white/[0.04] text-[#9BA6B8] hover:text-red-400"
              >
                <X className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>
          </div>

          {/* Progress UI */}
          <div className="mt-3">
            <div className="h-1.5 w-full rounded-full bg-white/10 overflow-hidden">
              <div
                className="h-full bg-gradient-to-r from-[#3B82F6] to-[#22D3EE] transition-all duration-200"
                style={{ width: `${progress}%` }}
              />
            </div>
            <div className="mt-1.5 flex items-center gap-1.5 text-[11px] text-[#22D3EE]">
              <CheckCircle2 className="w-3.5 h-3.5" aria-hidden="true" />
              <span>
                {progress < 100 ? "Validating file..." : "File validated & ready for secure upload"}
              </span>
            </div>
          </div>
        </div>
      )}

      {error && (
        <p role="alert" className="mt-2 inline-flex items-center gap-1.5 text-xs text-red-400">
          <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
          <span>{error}</span>
        </p>
      )}
    </div>
  );
}
