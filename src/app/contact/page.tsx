import { MapPin, Phone, Mail, Navigation, MessageCircle } from "lucide-react";
import { companyConfig } from "@/config/company";
import { contactConfig } from "@/config/contact";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { ContactForm } from "@/components/contact/ContactForm";
import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "Contact Agile Invent — Start a Project",
  description:
    "Contact Agile Invent in Rohini, Delhi, India. Call +91 70048 97106 or submit your software, CPaaS, or AI project requirements.",
  path: "/contact",
});

export default function ContactPage() {
  return (
    <div className="pt-28 pb-20">
      <div className="max-w-[1680px] mx-auto px-4 sm:px-6 lg:px-10 xl:px-14">
        <Breadcrumbs items={[{ label: "Contact" }]} />

        <div className="max-w-3xl mb-12">
          <p className="text-xs font-mono uppercase tracking-[0.2em] text-[#22D3EE] mb-3">
            Contact Us
          </p>
          <h1 className="text-4xl sm:text-5xl font-extrabold text-[#F7F9FC] tracking-tight">
            {contactConfig.headline}
          </h1>
          <p className="mt-4 text-base sm:text-lg text-[#9BA6B8] leading-relaxed">
            {contactConfig.supportingText}
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 mb-14">
          {/* Left: Company Contact Info */}
          <div className="lg:col-span-5 space-y-5">
            <div className="surface-card rounded-2xl p-7 space-y-5">
              <div>
                <span className="text-xs font-mono uppercase tracking-[0.18em] text-[#60A5FA]">
                  Official Office
                </span>
                <h2 className="text-xl font-bold text-[#F7F9FC] mt-1">
                  {companyConfig.name}
                </h2>
              </div>

              <div className="flex items-start gap-3 text-sm text-[#9BA6B8]">
                <MapPin className="w-5 h-5 text-[#60A5FA] shrink-0 mt-0.5" />
                <address className="not-italic leading-relaxed">
                  {companyConfig.address.line1}
                  <br />
                  {companyConfig.address.line2}
                  <br />
                  {companyConfig.address.cityStatePostal}
                  <br />
                  {companyConfig.address.country}
                </address>
              </div>

              <div className="flex items-center gap-3 text-sm">
                <Phone className="w-5 h-5 text-[#22D3EE] shrink-0" />
                <a
                  href={companyConfig.phone.href}
                  className="text-[#F7F9FC] font-medium hover:text-[#60A5FA]"
                >
                  {companyConfig.phone.display}
                </a>
              </div>

              <div className="flex items-center gap-3 text-sm">
                <Mail className="w-5 h-5 text-[#A78BFA] shrink-0" />
                <div>
                  <span className="text-xs text-[#9BA6B8] block">
                    Careers &amp; Recruitment
                  </span>
                  <a
                    href={`mailto:${companyConfig.emails.careers}`}
                    className="text-[#F7F9FC] font-medium hover:text-[#60A5FA]"
                  >
                    {companyConfig.emails.careers}
                  </a>
                </div>
              </div>

              {companyConfig.emails.generalContact && (
                <div className="flex items-center gap-3 text-sm">
                  <Mail className="w-5 h-5 text-[#60A5FA] shrink-0" />
                  <div>
                    <span className="text-xs text-[#9BA6B8] block">
                      Business Inquiries
                    </span>
                    <a
                      href={`mailto:${companyConfig.emails.generalContact}`}
                      className="text-[#F7F9FC] font-medium hover:text-[#60A5FA]"
                    >
                      {companyConfig.emails.generalContact}
                    </a>
                  </div>
                </div>
              )}

              <div className="pt-3 flex flex-wrap gap-3">
                {companyConfig.emails.generalContact && (
                  <a
                    href={`mailto:${companyConfig.emails.generalContact}`}
                    className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-semibold bg-[#3B82F6] hover:bg-[#2563EB] text-white"
                  >
                    <Mail className="w-3.5 h-3.5" />
                    Email Us
                  </a>
                )}
                <a
                  href={companyConfig.phone.href}
                  className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-semibold glass-button text-[#F7F9FC]"
                >
                  <Phone className="w-3.5 h-3.5 text-[#22D3EE]" />
                  Call Us
                </a>
                <a
                  href={contactConfig.googleMapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-semibold border border-white/15 bg-white/[0.04] hover:bg-white/[0.09] text-[#F7F9FC]"
                >
                  <Navigation className="w-3.5 h-3.5 text-[#22D3EE]" />
                  Get Directions
                </a>
                {contactConfig.whatsapp.enabled && (
                  <a
                    href={contactConfig.whatsapp.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-semibold border border-white/15 bg-white/[0.04] hover:bg-white/[0.09] text-[#F7F9FC]"
                  >
                    <MessageCircle className="w-3.5 h-3.5 text-[#22D3EE]" />
                    WhatsApp
                  </a>
                )}
              </div>
            </div>
          </div>

          {/* Right: Inquiry Form */}
          <div className="lg:col-span-7">
            <ContactForm />
          </div>
        </div>

        {/* Office Location Map Section */}
        <section className="surface-card rounded-3xl overflow-hidden">
          <div className="p-6 sm:p-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-white/10">
            <div>
              <h2 className="text-xl font-bold text-[#F7F9FC]">
                Office Location — Rohini, Delhi
              </h2>
              <p className="text-sm text-[#9BA6B8] mt-1">
                {companyConfig.address.full}
              </p>
            </div>
            <div className="flex flex-wrap gap-3">
              <a
                href={contactConfig.googleMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-semibold bg-white/[0.06] hover:bg-white/[0.12] text-[#F7F9FC]"
              >
                <Navigation className="w-3.5 h-3.5 text-[#22D3EE]" />
                Get Directions
              </a>
              <a
                href={companyConfig.phone.href}
                className="inline-flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-semibold bg-[#3B82F6] text-white"
              >
                <Phone className="w-3.5 h-3.5" />
                Call Us
              </a>
            </div>
          </div>

          <div className="h-[360px] w-full bg-[#0A0F1C]">
            <iframe
              title="Agile Invent Office Location Map"
              src={contactConfig.googleMapsEmbedUrl}
              className="w-full h-full border-0 grayscale contrast-110 invert-[0.9] hue-rotate-180"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        </section>
      </div>
    </div>
  );
}
