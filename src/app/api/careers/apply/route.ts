import { NextResponse } from "next/server";
import nodemailer from "nodemailer";
import { companyConfig } from "@/config/company";
import { careersConfig } from "@/config/careers";
import { validateEmail, validatePhone } from "@/lib/validation";

export const runtime = "nodejs";

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

export async function POST(req: Request) {
  try {
    const gmailUser = process.env.GMAIL_USER;
    const gmailPass = process.env.GMAIL_APP_PASSWORD;

    if (!gmailUser || !gmailPass) {
      return NextResponse.json(
        { error: "Email service credentials are not configured on the server." },
        { status: 500 }
      );
    }

    const formData = await req.formData();

    const fullName = String(
      formData.get("fullName") || formData.get("name") || ""
    ).trim();
    const email = String(formData.get("email") || "").trim();
    const phone = String(formData.get("phone") || "").trim();
    const positionAppliedFor = String(
      formData.get("positionAppliedFor") ||
        formData.get("interestType") ||
        "General Application"
    ).trim();
    const preferredDepartment = String(
      formData.get("preferredDepartment") || ""
    ).trim();
    const currentLocation = String(
      formData.get("currentLocation") || ""
    ).trim();
    const totalExperience = String(
      formData.get("totalExperience") || formData.get("experience") || ""
    ).trim();
    const relevantExperience = String(
      formData.get("relevantExperience") || ""
    ).trim();
    const employmentStatus = String(
      formData.get("employmentStatus") || ""
    ).trim();
    const linkedinUrl = String(formData.get("linkedinUrl") || "").trim();
    const portfolioUrl = String(formData.get("portfolioUrl") || "").trim();
    const expectedSalary = String(formData.get("expectedSalary") || "").trim();
    const noticePeriod = String(formData.get("noticePeriod") || "").trim();
    const skills = String(formData.get("skills") || "").trim();
    const coverLetter = String(
      formData.get("coverLetter") || formData.get("message") || ""
    ).trim();
    const additionalInfo = String(formData.get("additionalInfo") || "").trim();

    if (!fullName || !validateEmail(email) || !validatePhone(phone)) {
      return NextResponse.json(
        { error: "Please provide a valid full name, email address, and phone number." },
        { status: 400 }
      );
    }

    const resumeEntry = formData.get("resume");
    if (!(resumeEntry instanceof File) || resumeEntry.size === 0) {
      return NextResponse.json(
        { error: "Please attach a valid resume file (PDF, DOC, or DOCX)." },
        { status: 400 }
      );
    }

    const fileNameLower = resumeEntry.name.toLowerCase();
    const validExt = careersConfig.acceptedResumeExtensions.some((ext) =>
      fileNameLower.endsWith(ext)
    );
    if (!validExt || resumeEntry.size > careersConfig.maxResumeSizeBytes) {
      return NextResponse.json(
        {
          error: `Resume must be PDF, DOC, or DOCX and under ${careersConfig.maxResumeSizeMb} MB.`,
        },
        { status: 400 }
      );
    }

    const resumeBuffer = Buffer.from(await resumeEntry.arrayBuffer());
    const referenceId = `AI-JOB-${Date.now().toString().slice(-6)}`;

    const transporter = nodemailer.createTransport({
      host: "smtp.gmail.com",
      port: 465,
      secure: true,
      auth: {
        user: gmailUser,
        pass: gmailPass,
      },
    });

    const rows = [
      ["Reference ID", referenceId],
      ["Position / Type", positionAppliedFor],
      ["Department", preferredDepartment],
      ["Full Name", fullName],
      ["Email", email],
      ["Phone", phone],
      ["Current Location", currentLocation],
      ["Total Experience", totalExperience],
      ["Relevant Experience", relevantExperience],
      ["Employment Status", employmentStatus],
      ["Notice Period", noticePeriod],
      ["Expected Salary", expectedSalary],
      ["Skills", skills],
      ["LinkedIn", linkedinUrl],
      ["Portfolio / GitHub", portfolioUrl],
    ].filter(([, val]) => Boolean(val));

    const htmlRows = rows
      .map(
        ([label, val]) =>
          `<tr><td style="padding:6px 12px;border:1px solid #e2e8f0;font-weight:600;background:#f8fafc;">${escapeHtml(
            label
          )}</td><td style="padding:6px 12px;border:1px solid #e2e8f0;">${escapeHtml(
            val
          )}</td></tr>`
      )
      .join("");

    const htmlBody = `
      <div style="font-family:Arial,sans-serif;color:#0f172a;line-height:1.5;">
        <h2 style="margin:0 0 12px;">New Career Application — ${escapeHtml(
          positionAppliedFor
        )}</h2>
        <table style="border-collapse:collapse;width:100%;max-width:680px;font-size:14px;">
          ${htmlRows}
        </table>
        ${
          coverLetter
            ? `<h3 style="margin:18px 0 6px;">Cover Letter / Message</h3><p style="white-space:pre-wrap;background:#f8fafc;padding:12px;border:1px solid #e2e8f0;">${escapeHtml(
                coverLetter
              )}</p>`
            : ""
        }
        ${
          additionalInfo
            ? `<h3 style="margin:18px 0 6px;">Additional Information</h3><p style="white-space:pre-wrap;background:#f8fafc;padding:12px;border:1px solid #e2e8f0;">${escapeHtml(
                additionalInfo
              )}</p>`
            : ""
        }
      </div>
    `;

    // Strictly send ONLY to jobs@agileinvent.com
    await transporter.sendMail({
      from: `"Agile Invent Careers" <${gmailUser}>`,
      to: companyConfig.emails.careers,
      replyTo: email,
      subject: `[Careers] ${positionAppliedFor} — ${fullName} (${referenceId})`,
      html: htmlBody,
      attachments: [
        {
          filename: resumeEntry.name,
          content: resumeBuffer,
        },
      ],
    });

    return NextResponse.json({ ok: true, referenceId });
  } catch (error) {
    console.error("Careers application email error:", error);
    return NextResponse.json(
      { error: "Failed to send application email. Please try again or email jobs@agileinvent.com directly." },
      { status: 500 }
    );
  }
}
