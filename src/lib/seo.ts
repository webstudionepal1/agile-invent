import type { Metadata } from "next";
import { companyConfig } from "@/config/company";

interface BuildMetadataOptions {
  title: string;
  description: string;
  path: string;
  keywords?: string[];
  type?: "website" | "article";
}

export function buildMetadata({
  title,
  description,
  path,
  keywords = [],
  type = "website",
}: BuildMetadataOptions): Metadata {
  const url = `${companyConfig.officialWebsite}${path === "/" ? "" : path}`;
  const fullTitle = title.includes(companyConfig.name)
    ? title
    : `${title} | ${companyConfig.name}`;

  return {
    title: fullTitle,
    description,
    keywords: [
      "Agile Invent",
      "Software Development Company",
      "Custom Software Development",
      "CPaaS Development",
      "AI Development",
      ...keywords,
    ],
    alternates: {
      canonical: url,
    },
    openGraph: {
      title: fullTitle,
      description,
      url,
      siteName: companyConfig.name,
      type,
      locale: "en_IN",
    },
    twitter: {
      card: "summary_large_image",
      title: fullTitle,
      description,
    },
  };
}

export function getOrganizationSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: companyConfig.name,
    url: companyConfig.officialWebsite,
    email: companyConfig.emails.generalContact,
    telephone: companyConfig.phone.display,
    address: {
      "@type": "PostalAddress",
      streetAddress: `${companyConfig.address.line1} ${companyConfig.address.line2}`,
      addressLocality: "Rohini, Delhi",
      postalCode: "110085",
      addressCountry: "IN",
    },
    contactPoint: [
      {
        "@type": "ContactPoint",
        telephone: companyConfig.phone.display,
        email: companyConfig.emails.generalContact,
        contactType: "customer service",
        availableLanguage: ["English", "Hindi"],
      },
      {
        "@type": "ContactPoint",
        email: companyConfig.emails.careers,
        contactType: "recruitment",
      },
    ],
  };
}

export function getLocalBusinessSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "ProfessionalService",
    name: companyConfig.name,
    url: companyConfig.officialWebsite,
    email: companyConfig.emails.generalContact,
    telephone: companyConfig.phone.display,
    address: {
      "@type": "PostalAddress",
      streetAddress: `${companyConfig.address.line1} ${companyConfig.address.line2}`,
      addressLocality: "Rohini, New Delhi",
      addressRegion: "Delhi",
      postalCode: "110085",
      addressCountry: "IN",
    },
  };
}
