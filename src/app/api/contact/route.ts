import { NextResponse } from "next/server";
import nodemailer from "nodemailer";
import { companyConfig } from "@/config/company";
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

    const body = await req.json().catch(() => null);
    if (!body || typeof body !== "object") {
      return NextResponse.json(
        { error: "Invalid request payload." },
        { status: 400 }
      );
    }

    const fullName = String(body.fullName || "").trim();
    const workEmail = String(body.workEmail || "").trim();
    const phone = String(body.phone || "").trim();
    const companyName = String(body.companyName || "").trim();
    const country = String(body.country || "").trim();
    const serviceRequired = String(body.serviceRequired || "").trim();
    const budget = String(body.budget || "").trim();
    const timeline = String(body.timeline || "").trim();
    const description = String(body.description || "").trim();

    if (
      !fullName ||
      !validateEmail(workEmail) ||
      !validatePhone(phone) ||
      !country ||
      description.length < 15
    ) {
      return NextResponse.json(
        { error: "Please complete all required project inquiry fields." },
        { status: 400 }
      );
    }

    const referenceId = `AI-INQ-${Date.now().toString().slice(-6)}`;
    const recipient = companyConfig.emails.generalContact || "connect@agileinvent.com";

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
      ["Full Name", fullName],
      ["Work Email", workEmail],
      ["Phone Number", phone],
      ["Company Name", companyName],
      ["Country", country],
      ["Service Required", serviceRequired],
      ["Project Budget", budget],
      ["Project Timeline", timeline],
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
        <h2 style="margin:0 0 12px;">New Project Inquiry — ${escapeHtml(
          serviceRequired || "General Inquiry"
        )}</h2>
        <table style="border-collapse:collapse;width:100%;max-width:680px;font-size:14px;">
          ${htmlRows}
        </table>
        <h3 style="margin:18px 0 6px;">Project Description</h3>
        <p style="white-space:pre-wrap;background:#f8fafc;padding:12px;border:1px solid #e2e8f0;">${escapeHtml(
          description
        )}</p>
      </div>
    `;

    // Strictly send ONLY to connect@agileinvent.com (no email sent to the user)
    await transporter.sendMail({
      from: `"Agile Invent Website" <${gmailUser}>`,
      to: recipient,
      replyTo: workEmail,
      subject: `[Inquiry] ${serviceRequired || "Project"} — ${fullName} (${referenceId})`,
      html: htmlBody,
    });

    return NextResponse.json({ ok: true, referenceId });
  } catch (error) {
    console.error("Contact inquiry email error:", error);
    return NextResponse.json(
      { error: "Failed to send inquiry. Please email connect@agileinvent.com directly." },
      { status: 500 }
    );
  }
}
