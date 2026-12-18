"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { ArrowRight, Search } from "lucide-react";
import { GlassCard } from "@/components/GlassCard";
import { SmartImage } from "@/components/SmartImage";
import type { BlogPost } from "@/src/lib/types";
import { cn } from "@/lib/utils";

export function BlogListClient({ posts }: { posts: BlogPost[] }) {
  const categories = useMemo(
    () => ["All", ...Array.from(new Set(posts.map((p) => p.category)))],
    [posts],
  );
  const [category, setCategory] = useState("All");
  const [query, setQuery] = useState("");

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return posts.filter((p) => {
      const catMatch = category === "All" || p.category === category;
      const textMatch =
        !q ||
        p.title.toLowerCase().includes(q) ||
        p.excerpt.toLowerCase().includes(q) ||
        p.tags.some((t) => t.toLowerCase().includes(q));
      return catMatch && textMatch;
    });
  }, [posts, category, query]);

  return (
    <div className="space-y-10">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div
          role="tablist"
          aria-label="Filter articles by category"
          className="inline-flex flex-wrap items-center gap-1.5 rounded-xl bg-navy/5 p-1.5"
        >
          {categories.map((cat) => (
            <button
              key={cat}
              type="button"
              role="tab"
              aria-selected={category === cat}
              onClick={() => setCategory(cat)}
              className={cn(
                "px-3.5 py-2 text-sm font-medium rounded-lg transition-colors whitespace-nowrap shrink-0 focus-ring",
                category === cat
                  ? "bg-white text-navy shadow-sm"
                  : "text-navy/65 hover:text-navy",
              )}
            >
              {cat}
            </button>
          ))}
        </div>

        <div className="relative w-full md:w-72">
          <Search
            className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-navy/45"
            aria-hidden="true"
          />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search articles..."
            aria-label="Search blog articles"
            className="w-full rounded-xl border border-navy/15 bg-white/90 pl-10 pr-4 py-2.5 text-sm text-navy placeholder:text-navy/45 focus:border-gold focus:outline-none focus:ring-2 focus:ring-gold/30"
          />
        </div>
      </div>

      {filtered.length === 0 ? (
        <GlassCard hover={false} className="text-center py-12">
          <p className="font-display text-lg font-bold text-navy">
            No articles matched &ldquo;{query}&rdquo;
          </p>
          <p className="mt-2 text-sm text-navy/65">
            Try clearing your search or switching to All categories.
          </p>
        </GlassCard>
      ) : (
        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {filtered.map((post) => (
            <GlassCard
              key={post.slug}
              noPadding
              className="h-full flex flex-col"
            >
              <Link
                href={`/blog/${post.slug}`}
                className="relative h-48 w-full overflow-hidden rounded-t-2xl block focus-ring"
              >
                <SmartImage
                  src={post.image}
                  alt={post.title}
                  className="h-full w-full transition-transform duration-300 hover:scale-105"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-t from-navy/55 via-transparent to-transparent"
                />
              </Link>

              <div className="p-6 flex-1 flex flex-col justify-between">
                <div>
                  <div className="flex flex-wrap items-center gap-2 text-xs font-medium text-navy/60 tabular-nums">
                    <span className="text-teal font-semibold">{post.category}</span>
                    <span aria-hidden="true">·</span>
                    <span>{post.date}</span>
                    <span aria-hidden="true">·</span>
                    <span>{post.readTime}</span>
                  </div>

                  <h2 className="mt-2.5 font-display text-xl font-bold text-navy leading-snug">
                    <Link
                      href={`/blog/${post.slug}`}
                      className="hover:text-teal transition-colors focus-ring rounded"
                    >
                      {post.title}
                    </Link>
                  </h2>
                  <p className="mt-2.5 text-sm text-navy/75 leading-relaxed">
                    {post.excerpt}
                  </p>
                </div>

                <div className="mt-5 pt-4 border-t border-navy/10 flex items-center justify-between gap-3">
                  <span className="text-xs font-medium text-navy/60">
                    By {post.author}
                  </span>
                  <Link
                    href={`/blog/${post.slug}`}
                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-navy hover:text-teal transition-colors focus-ring rounded"
                  >
                    Read article
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                </div>
              </div>
            </GlassCard>
          ))}
        </div>
      )}
    </div>
  );
}
