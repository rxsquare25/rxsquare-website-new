"use client";

import { useState } from "react";
import { Check } from "lucide-react";
import { GlassCard } from "@/components/GlassCard";
import { SmartImage } from "@/components/SmartImage";
import type { ProjectItem } from "@/src/lib/types";
import { cn } from "@/lib/utils";

export function ProjectsClient({
  filters,
  projects,
}: {
  filters: string[];
  projects: ProjectItem[];
}) {
  const [activeFilter, setActiveFilter] = useState(filters[0] ?? "All");

  const visible =
    activeFilter === "All"
      ? projects
      : projects.filter((p) => p.category === activeFilter);

  return (
    <div>
      {/* Segmented filter tabs */}
      <div
        role="tablist"
        aria-label="Filter projects by category"
        className="inline-flex flex-wrap items-center gap-1.5 rounded-xl bg-navy/5 p-1.5 mb-10"
      >
        {filters.map((cat) => (
          <button
            key={cat}
            type="button"
            role="tab"
            aria-selected={activeFilter === cat}
            onClick={() => setActiveFilter(cat)}
            className={cn(
              "px-4 py-2 text-sm font-medium rounded-lg transition-colors whitespace-nowrap shrink-0 focus-ring",
              activeFilter === cat
                ? "bg-white text-navy shadow-sm"
                : "text-navy/65 hover:text-navy",
            )}
          >
            {cat}
          </button>
        ))}
      </div>

      <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
        {visible.map((project) => (
          <GlassCard
            key={project.title}
            noPadding
            className="h-full flex flex-col"
          >
            <div className="relative h-52 w-full overflow-hidden rounded-t-2xl">
              <SmartImage
                src={project.image}
                alt={project.title}
                className="h-full w-full"
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-navy/60 via-transparent to-transparent"
              />
            </div>

            <div className="p-6 flex-1 flex flex-col justify-between space-y-5">
              <div>
                <div className="flex flex-wrap items-center gap-2 text-xs font-medium text-navy/60 tabular-nums">
                  <span className="text-teal font-semibold">{project.category}</span>
                  <span aria-hidden="true">·</span>
                  <span>{project.client}</span>
                  <span aria-hidden="true">·</span>
                  <span>{project.year}</span>
                </div>

                <h2 className="mt-2 font-display text-xl font-bold text-navy">
                  {project.title}
                </h2>
                <p className="mt-2 text-sm text-navy/75 leading-relaxed">
                  {project.description}
                </p>

                <ul className="mt-4 space-y-1.5 text-sm text-navy/85">
                  {project.results.map((res) => (
                    <li key={res} className="flex items-start gap-2">
                      <Check
                        className="h-4 w-4 text-teal shrink-0 mt-0.5"
                        aria-hidden="true"
                      />
                      <span>{res}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="pt-4 border-t border-navy/10 text-xs text-navy/55">
                {project.tags.join(" · ")}
              </div>
            </div>
          </GlassCard>
        ))}
      </div>
    </div>
  );
}
