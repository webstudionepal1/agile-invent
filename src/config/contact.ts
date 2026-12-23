import { companyConfig } from "./company";

export const contactConfig = {
  headline: "Let's Talk About What We Can Build Together.",
  supportingText:
    "Tell us about your project, business goals, or technology requirements. Our team will help you explore the right solution.",
  googleMapsUrl: `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
    companyConfig.address.mapsQuery
  )}`,
  /**
   * Configurable Google Maps Embed URL.
   * Uses the official Google Maps query embed for the exact verified address.
   */
  googleMapsEmbedUrl:
    process.env.NEXT_PUBLIC_GOOGLE_MAPS_EMBED_URL ||
    `https://maps.google.com/maps?q=${encodeURIComponent(
      companyConfig.address.mapsQuery
    )}&t=&z=15&ie=UTF8&iwloc=&output=embed`,
  whatsapp: {
    enabled: true,
    href: `https://wa.me/${companyConfig.phone.rawDigits}`,
    label: "Message on WhatsApp",
  },
  /**
   * Backend integration endpoint for project inquiries.
   * Configure NEXT_PUBLIC_CONTACT_API_ENDPOINT when connecting your backend or CRM.
   */
  apiEndpoint: process.env.NEXT_PUBLIC_CONTACT_API_ENDPOINT || "/api/contact",
  spamProtection: {
    provider: process.env.NEXT_PUBLIC_CAPTCHA_PROVIDER || "turnstile-ready",
    siteKey: process.env.NEXT_PUBLIC_CAPTCHA_SITE_KEY || "",
  },
  serviceOptions: [
    "Custom Software",
    "Web Development",
    "Mobile Development",
    "Enterprise Software",
    "CPaaS Development",
    "SMS & A2P Messaging",
    "SMS Gateway & Switching",
    "SMPP Development",
    "Voice Platform Development",
    "AI & Machine Learning",
    "Cloud & DevOps",
    "UI/UX Design",
    "Digital Marketing",
    "Other",
  ],
  budgetOptions: [
    "To be discussed",
    "Under $10,000",
    "$10,000 – $25,000",
    "$25,000 – $50,000",
    "$50,000 – $100,000",
    "$100,000+",
  ],
  timelineOptions: [
    "Flexible / Exploring",
    "Immediate (1–2 weeks)",
    "Within 1 month",
    "1–3 months",
    "3–6 months",
    "Long-term partnership",
  ],
} as const;
