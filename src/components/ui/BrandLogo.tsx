import Image from "next/image";
import { companyConfig } from "@/config/company";

interface BrandLogoProps {
  className?: string;
}

export function BrandLogo({ className = "" }: BrandLogoProps) {
  if (companyConfig.brandLogo.customImageSrc) {
    return (
      <span className={`inline-flex items-center gap-3 select-none whitespace-nowrap shrink-0 ${className}`}>
        <Image
          src={companyConfig.brandLogo.customImageSrc}
          alt={`${companyConfig.name} Logo`}
          width={40}
          height={40}
          className="h-10 w-10 object-contain shrink-0 drop-shadow-[0_0_12px_rgba(34,211,238,0.22)]"
          priority
        />
        <span className="flex flex-col leading-none">
          <span className="font-display text-[17px] font-bold tracking-tight text-[#F7F9FC]">
            Agile{" "}
            <span className="bg-gradient-to-r from-[#22D3EE] via-[#3B82F6] to-[#A855F7] bg-clip-text text-transparent">
              Invent
            </span>
          </span>
          <span className="text-[9px] uppercase tracking-[0.24em] text-[#9BA6B8] font-medium mt-1">
            Engineering
          </span>
        </span>
      </span>
    );
  }

  return (
    <span className={`inline-flex items-center gap-2.5 select-none ${className}`}>
      <svg
        width="32"
        height="32"
        viewBox="0 0 36 36"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        className="shrink-0"
      >
        <defs>
          <linearGradient id="ai-brand-grad" x1="2" y1="2" x2="34" y2="34" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#3B82F6" />
            <stop offset="50%" stopColor="#06B6D4" />
            <stop offset="100%" stopColor="#8B5CF6" />
          </linearGradient>
        </defs>
        <rect
          x="2"
          y="2"
          width="32"
          height="32"
          rx="9"
          fill="#101522"
          stroke="url(#ai-brand-grad)"
          strokeWidth="1.75"
        />
        <path
          d="M18 8L27 26H22.6L18 16.4L13.4 26H9L18 8Z"
          fill="url(#ai-brand-grad)"
        />
        <circle cx="18" cy="23.5" r="2.2" fill="#22D3EE" />
      </svg>
      <span className="flex flex-col leading-none">
        <span className="font-display text-base font-bold tracking-tight text-[#F7F9FC]">
          Agile <span className="text-[#60A5FA]">Invent</span>
        </span>
        <span className="text-[9px] uppercase tracking-[0.22em] text-[#9BA6B8] font-medium mt-0.5">
          Engineering
        </span>
      </span>
    </span>
  );
}
