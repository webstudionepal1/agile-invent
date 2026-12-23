import Image from "next/image";
import { technologiesData } from "@/data/technologies";
import { ServiceIcon } from "@/components/ui/ServiceIcon";

interface TechLogoGridProps {
  showRoleDetails?: boolean;
}

export function TechLogoGrid({ showRoleDetails = false }: TechLogoGridProps) {
  return (
    <div className="space-y-8">
      {technologiesData.map((category) => (
        <div key={category.id} className="surface-card rounded-2xl p-6 sm:p-7">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-5 pb-4 border-b border-white/[0.08]">
            <div>
              <span className="text-[11px] font-mono uppercase tracking-[0.18em] text-[#22D3EE]">
                {category.division}
              </span>
              <h3 className="text-xl font-bold text-[#F7F9FC] mt-0.5">
                {category.name}
              </h3>
            </div>
            <p className="text-xs sm:text-sm text-[#9BA6B8] max-w-md">
              {category.description}
            </p>
          </div>

          <div
            className={
              category.items.length === 8 || category.items.length === 4
                ? "grid grid-cols-2 sm:grid-cols-4 gap-3.5"
                : category.items.length === 5
                ? "grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3.5"
                : "grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3.5"
            }
          >
            {category.items.map((item) => (
              <div
                key={item.name}
                className="group rounded-xl border border-white/10 bg-[#0B111E]/90 hover:border-blue-500/40 hover:bg-[#10182A] p-4 flex flex-col items-center text-center transition-all duration-200 hover:-translate-y-0.5"
              >
                <div className="w-11 h-11 rounded-xl bg-white/[0.04] border border-white/[0.08] flex items-center justify-center mb-3 p-2 group-hover:scale-105 transition-transform">
                  {item.logoSrc ? (
                    <Image
                      src={item.logoSrc}
                      alt={`${item.name} logo`}
                      width={28}
                      height={28}
                      className="w-7 h-7 object-contain"
                    />
                  ) : (
                    <ServiceIcon
                      name={item.iconName || "Radio"}
                      className="w-5 h-5 text-[#22D3EE]"
                    />
                  )}
                </div>
                <span className="text-xs sm:text-sm font-semibold text-[#F7F9FC]">
                  {item.name}
                </span>
                {showRoleDetails && (
                  <span className="text-[11px] text-[#9BA6B8] mt-1 leading-snug">
                    {item.role}
                  </span>
                )}
              </div>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}
