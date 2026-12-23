"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState, useEffect, useRef } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  ChevronDown,
  Menu,
  X,
  ArrowRight,
  ArrowUpRight,
} from "lucide-react";
import { navigationConfig, type TopNavItem } from "@/config/navigation";
import { BrandLogo } from "@/components/ui/BrandLogo";
import { cn } from "@/lib/utils";

export function Header() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [activeMega, setActiveMega] = useState<string | null>(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileExpanded, setMobileExpanded] = useState<string | null>(null);
  const headerRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 24);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setActiveMega(null);
    setMobileOpen(false);
  }, [pathname]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setActiveMega(null);
        setMobileOpen(false);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  const isActiveLink = (href: string) => {
    if (href === "/") return pathname === "/";
    return pathname === href || pathname.startsWith(`${href}/`);
  };

  const activeMegaItem: TopNavItem | undefined = navigationConfig.main.find(
    (item) => item.label === activeMega && item.megaMenu
  );

  return (
    <header
      ref={headerRef}
      onMouseLeave={() => setActiveMega(null)}
      className={cn(
        "fixed top-0 left-0 right-0 z-40 transition-all duration-300",
        scrolled || activeMega || mobileOpen
          ? "glass-navbar"
          : "bg-transparent border-b border-transparent"
      )}
    >
      <div className="max-w-[1680px] mx-auto px-4 sm:px-6 lg:px-10 xl:px-14">
        <div className="h-[72px] flex items-center justify-between gap-4">
          <Link
            href="/"
            aria-label="Agile Invent Home"
            className="shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3B82F6] rounded-lg"
          >
            <BrandLogo />
          </Link>

          {/* Desktop Navigation */}
          <nav
            aria-label="Main Navigation"
            className="hidden xl:flex items-center gap-0.5"
          >
            {navigationConfig.main.map((item) => {
              const active = isActiveLink(item.href);
              const hasMega = Boolean(item.megaMenu);

              return (
                <div
                  key={item.label}
                  className="relative"
                  onMouseEnter={() =>
                    setActiveMega(hasMega ? item.label : null)
                  }
                >
                  <Link
                    href={item.href}
                    onFocus={() =>
                      setActiveMega(hasMega ? item.label : null)
                    }
                    aria-expanded={hasMega ? activeMega === item.label : undefined}
                    className={cn(
                      "relative inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg text-[13px] font-medium whitespace-nowrap transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3B82F6]",
                      active
                        ? "text-[#F7F9FC]"
                        : "text-[#9BA6B8] hover:text-[#F7F9FC] hover:bg-white/[0.05]"
                    )}
                  >
                    {active && (
                      <motion.span
                        layoutId="nav-active-pill"
                        transition={{ type: "spring", stiffness: 380, damping: 32 }}
                        className="absolute inset-0 rounded-lg bg-white/[0.1] border border-white/[0.14] shadow-[inset_0_1px_0_rgba(255,255,255,0.12)] -z-10"
                      />
                    )}
                    <span>{item.label}</span>
                    {hasMega && (
                      <ChevronDown
                        className={cn(
                          "w-3.5 h-3.5 transition-transform duration-200",
                          activeMega === item.label && "rotate-180 text-[#22D3EE]"
                        )}
                        aria-hidden="true"
                      />
                    )}
                  </Link>
                </div>
              );
            })}
          </nav>

          {/* Right CTA & Mobile Trigger */}
          <div className="flex items-center gap-3 shrink-0">
            <Link
              href="/contact"
              className="hidden sm:inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-[13px] font-semibold whitespace-nowrap shrink-0 bg-[#3B82F6] hover:bg-[#2563EB] text-white transition-all shadow-[0_0_24px_rgba(59,130,246,0.35)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#60A5FA]"
            >
              Start a Project
              <ArrowUpRight className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
            </Link>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
              aria-expanded={mobileOpen}
              className="xl:hidden inline-flex items-center justify-center w-10 h-10 rounded-lg glass-button text-[#F7F9FC] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3B82F6]"
            >
              {mobileOpen ? (
                <X className="w-5 h-5" aria-hidden="true" />
              ) : (
                <Menu className="w-5 h-5" aria-hidden="true" />
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Desktop Mega Menu */}
      <AnimatePresence>
        {activeMegaItem?.megaMenu && (
          <motion.div
            key={activeMegaItem.label}
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.18, ease: "easeOut" }}
            className="hidden xl:block glass-dropdown"
          >
            <div className="max-w-[1680px] mx-auto px-6 lg:px-8 py-8">
              <div className="grid grid-cols-12 gap-8">
                <div className="col-span-3 pr-4 border-r border-white/10 flex flex-col justify-between">
                  <div>
                    <p className="text-xs uppercase tracking-[0.2em] text-[#22D3EE] font-semibold mb-2">
                      {activeMegaItem.label}
                    </p>
                    <h3 className="text-xl font-bold text-[#F7F9FC] mb-2">
                      {activeMegaItem.megaMenu.headline}
                    </h3>
                    <p className="text-sm text-[#9BA6B8] leading-relaxed">
                      {activeMegaItem.megaMenu.description}
                    </p>
                  </div>
                  <Link
                    href={activeMegaItem.megaMenu.ctaHref}
                    className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-[#60A5FA] hover:text-[#22D3EE] transition-colors"
                  >
                    {activeMegaItem.megaMenu.ctaLabel}
                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </Link>
                </div>

                <div
                  className={cn(
                    "col-span-9 grid gap-6",
                    activeMegaItem.megaMenu.groups.length === 3
                      ? "grid-cols-3"
                      : "grid-cols-2"
                  )}
                >
                  {activeMegaItem.megaMenu.groups.map((group) => (
                    <div key={group.title}>
                      <h4
                        className={cn(
                          "text-xs uppercase tracking-[0.16em] font-semibold mb-3",
                          group.accent === "cyan"
                            ? "text-[#22D3EE]"
                            : group.accent === "violet"
                            ? "text-[#A78BFA]"
                            : "text-[#60A5FA]"
                        )}
                      >
                        {group.title}
                      </h4>
                      <ul className="space-y-1.5">
                        {group.items.map((subItem) => (
                          <li key={subItem.href}>
                            <Link
                              href={subItem.href}
                              onClick={() => setActiveMega(null)}
                              className="group block rounded-lg p-2 -mx-2 hover:bg-white/[0.05] transition-colors"
                            >
                              <div className="text-sm font-medium text-[#F7F9FC] group-hover:text-[#60A5FA] transition-colors">
                                {subItem.label}
                              </div>
                              {subItem.description && (
                                <div className="text-xs text-[#9BA6B8] mt-0.5 line-clamp-1">
                                  {subItem.description}
                                </div>
                              )}
                            </Link>
                          </li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Mobile Navigation Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.22 }}
            className="xl:hidden glass-dropdown max-h-[calc(100vh-4.5rem)] overflow-y-auto"
          >
            <nav aria-label="Mobile Navigation" className="px-4 py-5 space-y-2">
              {navigationConfig.main.map((item) => {
                const hasMega = Boolean(item.megaMenu);
                const isExpanded = mobileExpanded === item.label;

                return (
                  <div
                    key={item.label}
                    className="border-b border-white/[0.06] pb-2"
                  >
                    <div className="flex items-center justify-between">
                      <Link
                        href={item.href}
                        className={cn(
                          "flex-1 py-2.5 text-base font-medium",
                          isActiveLink(item.href)
                            ? "text-[#60A5FA]"
                            : "text-[#F7F9FC]"
                        )}
                      >
                        {item.label}
                      </Link>
                      {hasMega && (
                        <button
                          type="button"
                          onClick={() =>
                            setMobileExpanded(isExpanded ? null : item.label)
                          }
                          aria-label={`Toggle ${item.label} submenu`}
                          aria-expanded={isExpanded}
                          className="p-2 text-[#9BA6B8] hover:text-white"
                        >
                          <ChevronDown
                            className={cn(
                              "w-4 h-4 transition-transform",
                              isExpanded && "rotate-180"
                            )}
                          />
                        </button>
                      )}
                    </div>

                    {hasMega && isExpanded && item.megaMenu && (
                      <div className="pl-3 pb-3 space-y-4">
                        {item.megaMenu.groups.map((group) => (
                          <div key={group.title}>
                            <p className="text-[11px] uppercase tracking-[0.15em] text-[#22D3EE] font-semibold mb-1.5">
                              {group.title}
                            </p>
                            <ul className="space-y-1">
                              {group.items.map((sub) => (
                                <li key={sub.href}>
                                  <Link
                                    href={sub.href}
                                    className="block py-1.5 text-sm text-[#9BA6B8] hover:text-[#F7F9FC]"
                                  >
                                    {sub.label}
                                  </Link>
                                </li>
                              ))}
                            </ul>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                );
              })}

              <div className="pt-3 flex flex-col gap-2.5">
                <Link
                  href="/contact"
                  className="w-full inline-flex items-center justify-center gap-2 px-4 py-3 rounded-xl text-sm font-semibold bg-[#3B82F6] text-white"
                >
                  Start a Project
                  <ArrowUpRight className="w-4 h-4" />
                </Link>
                <Link
                  href="/careers"
                  className="w-full inline-flex items-center justify-center gap-2 px-4 py-3 rounded-xl text-sm font-semibold border border-white/15 bg-white/[0.04] text-[#F7F9FC]"
                >
                  Explore Careers
                </Link>
              </div>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
