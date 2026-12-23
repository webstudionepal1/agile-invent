export const companyConfig = {
  name: "Agile Invent",
  legalName: "Agile Invent",
  officialWebsite: "https://agileinvent.com",
  tagline: "Engineering What's Next.",
  supportingHeadline:
    "Building Intelligent Software. Connecting Businesses. Enabling Innovation.",
  description:
    "Agile Invent transforms ambitious ideas into powerful digital products. We help startups, growing businesses, and enterprises design, develop, and scale modern software applications, intelligent platforms, and advanced communication infrastructure.",
  heroDescription:
    "We build intelligent software, powerful digital products, and scalable communication platforms that move businesses forward.",
  address: {
    line1: "House No. 19, First Floor,",
    line2: "Pocket 14, Sector 24,",
    cityStatePostal: "Rohini, Delhi – 110085,",
    country: "India",
    full: "House No. 19, First Floor, Pocket 14, Sector 24, Rohini, Delhi – 110085, India.",
    mapsQuery:
      "House No. 19, First Floor, Pocket 14, Sector 24, Rohini, Delhi 110085, India",
  },
  phone: {
    display: "+91 70048 97106",
    href: "tel:+917004897106",
    rawDigits: "917004897106",
  },
  emails: {
    careers: "jobs@agileinvent.com",
    /**
     * Verified general business contact email.
     */
    generalContact:
      process.env.NEXT_PUBLIC_COMPANY_CONTACT_EMAIL || "connect@agileinvent.com",
  },
  divisions: [
    {
      id: "digital-engineering" as const,
      code: "Division 01",
      title: "Digital Engineering",
      summary:
        "Custom software, web applications, mobile applications, enterprise systems, SaaS and e-commerce.",
      accent: "blue" as const,
    },
    {
      id: "telecom-engineering" as const,
      code: "Division 02",
      title: "Telecom & Communication Engineering",
      summary:
        "CPaaS, A2P messaging, SMS gateways, SMPP, SMS switching platforms, voice platforms and communication APIs.",
      accent: "cyan" as const,
    },
    {
      id: "ai-systems" as const,
      code: "Division 03",
      title: "AI & Intelligent Systems",
      summary:
        "Generative AI, agentic AI, machine learning, RAG, automation and intelligent business solutions.",
      accent: "violet" as const,
    },
  ],
  brandLogo: {
    /**
     * Approved Agile Invent brand mark cropped from official brand asset.
     */
    customImageSrc: "/brand/agile-invent-mark.png" as string | null,
  },
} as const;
