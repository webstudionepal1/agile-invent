import { careersConfig } from "@/config/careers";

export function validateEmail(email: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim());
}

export function validatePhone(phone: string): boolean {
  const digits = phone.replace(/[^\d+]/g, "");
  return digits.length >= 7 && digits.length <= 16;
}

export function validateUrl(url: string): boolean {
  if (!url.trim()) return true;
  try {
    const parsed = new URL(url.trim());
    return parsed.protocol === "http:" || parsed.protocol === "https:";
  } catch {
    return false;
  }
}

export interface ResumeValidationResult {
  valid: boolean;
  error?: string;
}

export function validateResumeFile(file: File | null): ResumeValidationResult {
  if (!file) {
    return { valid: false, error: "Please attach your resume (PDF, DOC, or DOCX)." };
  }

  const fileNameLower = file.name.toLowerCase();
  const hasValidExt = careersConfig.acceptedResumeExtensions.some((ext) =>
    fileNameLower.endsWith(ext)
  );
  const hasValidMime =
    file.type === "" ||
    (careersConfig.acceptedResumeMimeTypes as readonly string[]).includes(
      file.type
    );

  if (!hasValidExt || !hasValidMime) {
    return {
      valid: false,
      error: "Invalid file format. Only PDF, DOC, and DOCX files are accepted.",
    };
  }

  if (file.size > careersConfig.maxResumeSizeBytes) {
    return {
      valid: false,
      error: `File size exceeds ${careersConfig.maxResumeSizeMb} MB limit.`,
    };
  }

  if (file.size === 0) {
    return { valid: false, error: "The selected file appears to be empty." };
  }

  return { valid: true };
}
