import Link from "next/link";
import { Mail, Phone, MapPin } from "lucide-react";
import { companyConfig } from "@/config/company";
import { navigationConfig } from "@/config/navigation";
import { getActiveSocialLinks } from "@/config/social";
import { BrandLogo } from "@/components/ui/BrandLogo";
import { BackToTopButton } from "./BackToTopButton";

export function Footer() {
  const socialLinks = getActiveSocialLinks();

  return (
    <footer className="border-t border-white/10 bg-[#060911] text-[#9BA6B8]">
      <div className="max-w-[1680px] mx-auto px-4 sm:px-6 lg:px-10 xl:px-14 py-14 lg:py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 pb-12 border-b border-white/10">
          {/* Brand Summary */}
          <div className="lg:col-span-4 space-y-4">
            <Link href="/" className="inline-block">
              <BrandLogo />
            </Link>
            <p className="text-sm leading-relaxed text-[#9BA6B8] max-w-sm">
              {companyConfig.description}
            </p>
            <div className="flex flex-wrap gap-2 pt-1">
              <span className="text-[11px] font-medium px-2.5 py-1 rounded-full bg-blue-500/10 text-[#60A5FA] border border-blue-500/20">
                Digital Engineering
              </span>
              <span className="text-[11px] font-medium px-2.5 py-1 rounded-full bg-cyan-500/10 text-[#22D3EE] border border-cyan-500/20">
                Telecom & CPaaS
              </span>
              <span className="text-[11px] font-medium px-2.5 py-1 rounded-full bg-violet-500/10 text-[#A78BFA] border border-violet-500/20">
                AI & Systems
              </span>
            </div>
          </div>

          {/* Column 1: Company */}
          <div className="lg:col-span-2">
            <h3 className="text-xs font-semibold uppercase tracking-[0.18em] text-[#F7F9FC] mb-4">
              Company
            </h3>
            <ul className="space-y-2.5 text-sm">
              {navigationConfig.footer.company.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="hover:text-[#F7F9FC] transition-colors"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 2: Services */}
          <div className="lg:col-span-2">
            <h3 className="text-xs font-semibold uppercase tracking-[0.18em] text-[#F7F9FC] mb-4">
              Services
            </h3>
            <ul className="space-y-2.5 text-sm">
              {navigationConfig.footer.services.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="hover:text-[#F7F9FC] transition-colors"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Solutions */}
          <div className="lg:col-span-2">
            <h3 className="text-xs font-semibold uppercase tracking-[0.18em] text-[#F7F9FC] mb-4">
              Solutions
            </h3>
            <ul className="space-y-2.5 text-sm">
              {navigationConfig.footer.solutions.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="hover:text-[#F7F9FC] transition-colors"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 4: Contact */}
          <div className="lg:col-span-2 space-y-3 text-sm">
            <h3 className="text-xs font-semibold uppercase tracking-[0.18em] text-[#F7F9FC] mb-4">
              Contact
            </h3>
            <p className="font-semibold text-[#F7F9FC]">{companyConfig.name}</p>
            <div className="flex items-start gap-2">
              <MapPin className="w-4 h-4 text-[#60A5FA] shrink-0 mt-0.5" aria-hidden="true" />
              <address className="not-italic leading-relaxed text-xs">
                {companyConfig.address.line1}
                <br />
                {companyConfig.address.line2}
                <br />
                {companyConfig.address.cityStatePostal}
                <br />
                {companyConfig.address.country}
              </address>
            </div>
            <div className="flex items-center gap-2">
              <Phone className="w-4 h-4 text-[#22D3EE] shrink-0" aria-hidden="true" />
              <a
                href={companyConfig.phone.href}
                className="text-xs hover:text-[#F7F9FC] transition-colors"
              >
                {companyConfig.phone.display}
              </a>
            </div>
            {companyConfig.emails.generalContact && (
              <div className="flex items-center gap-2">
                <Mail className="w-4 h-4 text-[#60A5FA] shrink-0" aria-hidden="true" />
                <a
                  href={`mailto:${companyConfig.emails.generalContact}`}
                  className="text-xs hover:text-[#F7F9FC] transition-colors"
                >
                  {companyConfig.emails.generalContact}
                </a>
              </div>
            )}
            <div className="flex items-center gap-2">
              <Mail className="w-4 h-4 text-[#A78BFA] shrink-0" aria-hidden="true" />
              <a
                href={`mailto:${companyConfig.emails.careers}`}
                className="text-xs hover:text-[#F7F9FC] transition-colors"
              >
                {companyConfig.emails.careers} (Careers)
              </a>
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs">
          <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
            <span>
              © 2026 {companyConfig.name}. All rights reserved.
            </span>
            {navigationConfig.footer.legal.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="hover:text-[#F7F9FC] transition-colors"
              >
                {item.label}
              </Link>
            ))}
          </div>

          <div className="flex items-center gap-4">
            {socialLinks.length > 0 && (
              <div className="flex items-center gap-3">
                {socialLinks.map((social) => (
                  <a
                    key={social.key}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-[#F7F9FC] transition-colors"
                  >
                    {social.label}
                  </a>
                ))}
              </div>
            )}

            <BackToTopButton />
          </div>
        </div>
      </div>
    </footer>
  );
}
