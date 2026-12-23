import Link from "next/link";
import { ChevronRight } from "lucide-react";

export interface BreadcrumbItem {
  label: string;
  href?: string;
}

export function Breadcrumbs({ items }: { items: BreadcrumbItem[] }) {
  return (
    <nav aria-label="Breadcrumb" className="mb-6">
      <ol className="flex flex-wrap items-center gap-1.5 text-xs sm:text-sm text-[#9BA6B8]">
        <li>
          <Link href="/" className="hover:text-[#F7F9FC] transition-colors">
            Home
          </Link>
        </li>
        {items.map((item, idx) => (
          <li key={`${item.label}-${idx}`} className="inline-flex items-center gap-1.5">
            <ChevronRight className="w-3.5 h-3.5 text-[#6C788E]" aria-hidden="true" />
            {item.href ? (
              <Link href={item.href} className="hover:text-[#F7F9FC] transition-colors">
                {item.label}
              </Link>
            ) : (
              <span className="text-[#F7F9FC] font-medium" aria-current="page">
                {item.label}
              </span>
            )}
          </li>
        ))}
      </ol>
    </nav>
  );
}
