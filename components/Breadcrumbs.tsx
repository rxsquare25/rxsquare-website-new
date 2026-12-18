import Link from "next/link";
import { ChevronRight } from "lucide-react";

export interface BreadcrumbItem {
  name: string;
  path?: string;
}

export function Breadcrumbs({
  items,
  dark = true,
}: {
  items: BreadcrumbItem[];
  dark?: boolean;
}) {
  return (
    <nav aria-label="Breadcrumb" className="mb-5">
      <ol
        className={`flex flex-wrap items-center gap-1.5 text-xs font-medium ${
          dark ? "text-white/65" : "text-navy/60"
        }`}
      >
        {items.map((item, idx) => {
          const isLast = idx === items.length - 1;
          return (
            <li key={`${item.name}-${idx}`} className="inline-flex items-center gap-1.5">
              {idx > 0 && (
                <ChevronRight className="h-3.5 w-3.5 opacity-60" aria-hidden="true" />
              )}
              {item.path && !isLast ? (
                <Link
                  href={item.path}
                  className={`transition-colors focus-ring rounded ${
                    dark ? "hover:text-gold" : "hover:text-navy"
                  }`}
                >
                  {item.name}
                </Link>
              ) : (
                <span className={dark ? "text-gold" : "text-navy font-semibold"}>
                  {item.name}
                </span>
              )}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
