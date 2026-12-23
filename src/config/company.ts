export const companyConfig = {
  name: "Agile Invent",
  legalName: "Agile Invent",
  officialWebsite: "https://agileinvent.com",
  tagline: "Engineering Digital Solutions for a Smarter, Connected Future.",
  supportingHeadline:
    "Software Engineering • Cloud Infrastructure • AI & Telecom Systems",
  description:
    "Agile Invent works at the intersection of software engineering, digital innovation and business technology. We help organizations transform ideas and operational requirements into dependable digital products and technology infrastructure.",
  heroDescription:
    "Agile Invent is a software engineering and technology company helping businesses build scalable applications, intelligent AI solutions, modern cloud infrastructure and connected digital platforms. We turn complex business requirements into practical, reliable technology.",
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
