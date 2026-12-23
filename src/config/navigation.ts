export interface NavLinkItem {
  label: string;
  href: string;
  description?: string;
}

export interface MegaMenuGroup {
  title: string;
  accent?: "blue" | "cyan" | "violet";
  items: NavLinkItem[];
}

export interface TopNavItem {
  label: string;
  href: string;
  megaMenu?: {
    headline: string;
    description: string;
    ctaLabel: string;
    ctaHref: string;
    groups: MegaMenuGroup[];
  };
}

export const navigationConfig: {
  main: TopNavItem[];
  footer: {
    company: NavLinkItem[];
    services: NavLinkItem[];
    solutions: NavLinkItem[];
    legal: NavLinkItem[];
  };
} = {
  main: [
    { label: "Home", href: "/" },
    {
      label: "Services",
      href: "/services",
      megaMenu: {
        headline: "Engineering Capabilities",
        description:
          "Full-lifecycle software, telecom messaging infrastructure, and intelligent AI systems built for scale.",
        ctaLabel: "View All 21 Services",
        ctaHref: "/services",
        groups: [
          {
            title: "Digital Engineering",
            accent: "blue",
            items: [
              {
                label: "Custom Software Development",
                href: "/services/custom-software-development",
                description: "Bespoke systems engineered around your workflows",
              },
              {
                label: "Web Development",
                href: "/services/web-development",
                description: "High-speed Next.js websites & web applications",
              },
              {
                label: "Mobile App Development",
                href: "/services/mobile-app-development",
                description: "iOS, Android & cross-platform mobile products",
              },
              {
                label: "Enterprise Software",
                href: "/services/enterprise-software-development",
                description: "Mission-critical internal & multi-tenant systems",
              },
              {
                label: "SaaS Development",
                href: "/services/saas-development",
                description: "Multi-tenant cloud platforms from MVP to scale",
              },
              {
                label: "Cloud & DevOps",
                href: "/services/cloud-devops",
                description: "AWS, containers, CI/CD & observability",
              },
            ],
          },
          {
            title: "Telecom & Communication",
            accent: "cyan",
            items: [
              {
                label: "CPaaS Development",
                href: "/services/cpaas-development",
                description: "Unified messaging, voice & programmable APIs",
              },
              {
                label: "SMS Software Development",
                href: "/services/sms-software-development",
                description: "Carrier-grade bulk & transactional SMS platforms",
              },
              {
                label: "A2P Messaging Development",
                href: "/services/a2p-messaging-development",
                description: "High-throughput OTP, alerts & campaign delivery",
              },
              {
                label: "SMS Gateway Development",
                href: "/services/sms-gateway-development",
                description: "Protocol translation, queuing & DLR pipelines",
              },
              {
                label: "SMS Switching Development",
                href: "/services/sms-switching-development",
                description: "Intelligent multi-supplier routing & failover",
              },
              {
                label: "SMPP & Voice Platforms",
                href: "/services/smpp-development",
                description: "SMPP v3.4/5.0 binds, SIP trunks & IVR systems",
              },
            ],
          },
          {
            title: "AI, Design & Growth",
            accent: "violet",
            items: [
              {
                label: "AI & ML Development",
                href: "/services/ai-ml-development",
                description: "Predictive models, anomaly detection & automation",
              },
              {
                label: "Generative AI Development",
                href: "/services/generative-ai-development",
                description: "Agentic workflows, RAG & enterprise assistants",
              },
              {
                label: "UI/UX Design",
                href: "/services/ui-ux-design",
                description: "Design systems, research & product interfaces",
              },
              {
                label: "E-commerce Development",
                href: "/services/ecommerce-development",
                description: "Custom storefronts, checkout & inventory systems",
              },
              {
                label: "Blockchain & Digital Marketing",
                href: "/services/blockchain-development",
                description: "Web3 engineering, SEO & growth campaigns",
              },
              {
                label: "Dedicated Developer Hiring",
                href: "/services/dedicated-developer-hiring",
                description: "Embedded engineering talent for your roadmap",
              },
            ],
          },
        ],
      },
    },
    {
      label: "Solutions",
      href: "/solutions",
      megaMenu: {
        headline: "Platform Solutions",
        description:
          "Architected blueprints for enterprise software, telecom messaging, SaaS, and AI automation.",
        ctaLabel: "Explore All Solutions",
        ctaHref: "/solutions",
        groups: [
          {
            title: "Telecom & Messaging",
            accent: "cyan",
            items: [
              {
                label: "CPaaS Platform",
                href: "/solutions/cpaas-platform",
                description: "Omnichannel APIs, billing & tenant management",
              },
              {
                label: "A2P Messaging",
                href: "/solutions/a2p-messaging",
                description: "Enterprise OTP & transactional delivery",
              },
              {
                label: "Bulk SMS Platform",
                href: "/solutions/bulk-sms-platform",
                description: "High-volume campaign & API dispatch",
              },
              {
                label: "SMS Switching",
                href: "/solutions/sms-switching",
                description: "LCR, smart routing & vendor failover",
              },
              {
                label: "Voice Communication",
                href: "/solutions/voice-communication",
                description: "SIP, IVR & programmable voice routing",
              },
            ],
          },
          {
            title: "Enterprise & Intelligence",
            accent: "blue",
            items: [
              {
                label: "Enterprise Software",
                href: "/solutions/enterprise-software",
                description: "Core operational & ERP-grade platforms",
              },
              {
                label: "SaaS Platform",
                href: "/solutions/saas-platform",
                description: "Multi-tenant architecture, metering & SSO",
              },
              {
                label: "AI Automation",
                href: "/solutions/ai-automation",
                description: "Agentic pipelines & RAG knowledge systems",
              },
              {
                label: "Digital Transformation",
                href: "/solutions/digital-transformation",
                description: "Legacy modernization & cloud migration",
              },
            ],
          },
        ],
      },
    },
    {
      label: "Industries",
      href: "/industries",
      megaMenu: {
        headline: "Industries We Engineer For",
        description:
          "Domain-aware software architectures tailored to regulatory, throughput, and operational realities.",
        ctaLabel: "All Industries",
        ctaHref: "/industries",
        groups: [
          {
            title: "Core Sectors",
            accent: "blue",
            items: [
              { label: "Telecommunications", href: "/industries/telecom" },
              { label: "Fintech", href: "/industries/fintech" },
              { label: "Healthcare", href: "/industries/healthcare" },
              { label: "E-commerce", href: "/industries/ecommerce" },
              { label: "SaaS", href: "/industries/saas" },
            ],
          },
          {
            title: "Growth & Enterprise",
            accent: "violet",
            items: [
              { label: "Education", href: "/industries/education" },
              { label: "Real Estate", href: "/industries/real-estate" },
              { label: "Logistics", href: "/industries/logistics" },
              { label: "Enterprise", href: "/industries/enterprise" },
            ],
          },
        ],
      },
    },
    { label: "Technologies", href: "/technologies" },
    { label: "Portfolio", href: "/portfolio" },
    { label: "Company", href: "/about" },
    { label: "Careers", href: "/careers" },
    { label: "Insights", href: "/insights" },
    { label: "Contact", href: "/contact" },
  ],
  footer: {
    company: [
      { label: "About Us", href: "/about" },
      { label: "Our Approach", href: "/our-approach" },
      { label: "Our Process", href: "/our-process" },
      { label: "Portfolio", href: "/portfolio" },
      { label: "Careers", href: "/careers" },
      { label: "Contact", href: "/contact" },
    ],
    services: [
      {
        label: "Software Development",
        href: "/services/custom-software-development",
      },
      { label: "Web Development", href: "/services/web-development" },
      { label: "Mobile Development", href: "/services/mobile-app-development" },
      { label: "CPaaS", href: "/services/cpaas-development" },
      { label: "SMS Software", href: "/services/sms-software-development" },
      { label: "AI Development", href: "/services/ai-ml-development" },
      { label: "Cloud & DevOps", href: "/services/cloud-devops" },
      { label: "Digital Marketing", href: "/services/digital-marketing" },
    ],
    solutions: [
      { label: "Enterprise Software", href: "/solutions/enterprise-software" },
      { label: "A2P Messaging", href: "/solutions/a2p-messaging" },
      { label: "SMS Gateway", href: "/solutions/bulk-sms-platform" },
      { label: "Voice Platforms", href: "/solutions/voice-communication" },
      { label: "SaaS Platforms", href: "/solutions/saas-platform" },
      { label: "AI Automation", href: "/solutions/ai-automation" },
    ],
    legal: [
      { label: "Privacy Policy", href: "/privacy-policy" },
      { label: "Terms & Conditions", href: "/terms-and-conditions" },
      { label: "Cookie Policy", href: "/cookie-policy" },
      { label: "Cookie Preferences", href: "/cookie-preferences" },
    ],
  },
};
