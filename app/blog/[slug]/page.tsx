import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight } from "lucide-react";
import blogData from "@/src/content/blog.json";
import {
  articleJsonLd,
  breadcrumbJsonLd,
  buildMetadata,
  JsonLd,
  SITE_URL,
} from "@/src/lib/seo";
import { PageHero } from "@/components/PageHero";
import { Section } from "@/components/Section";
import { GlassCard } from "@/components/GlassCard";
import { SmartImage } from "@/components/SmartImage";
import { NeoButton } from "@/components/NeoButton";

export function generateStaticParams() {
  return blogData.posts.map((post) => ({
    slug: post.slug,
  }));
}

export function generateMetadata({
  params,
}: {
  params: { slug: string };
}): Metadata {
  const post = blogData.posts.find((p) => p.slug === params.slug);
  if (!post) {
    return { title: "Article Not Found | RX Square" };
  }
  return buildMetadata(
    {
      title: `${post.title} | RX Square Blog`,
      description: post.excerpt,
      keywords: post.tags,
      ogImage: post.image,
      canonical: `${SITE_URL}/blog/${post.slug}`,
    },
    `/blog/${post.slug}`,
  );
}

export default function BlogPostPage({
  params,
}: {
  params: { slug: string };
}) {
  const post = blogData.posts.find((p) => p.slug === params.slug);
  if (!post) notFound();

  const related = blogData.posts
    .filter((p) => p.slug !== post.slug)
    .slice(0, 3);

  const crumbs = [
    { name: "Home", path: "/" },
    { name: "Blog", path: "/blog" },
    { name: post.title, path: `/blog/${post.slug}` },
  ];

  return (
    <>
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Blog", path: "/blog" },
          { name: post.title, path: `/blog/${post.slug}` },
        ])}
      />
      <JsonLd
        data={articleJsonLd({
          title: post.title,
          description: post.excerpt,
          author: post.author,
          date: post.date,
          url: `${SITE_URL}/blog/${post.slug}`,
          image: `${SITE_URL}${post.image}`,
        })}
      />

      <PageHero
        eyebrow={`${post.category} · ${post.date} · ${post.readTime}`}
        title={post.title}
        subtitle={post.excerpt}
        breadcrumbs={crumbs}
      >
        <p className="text-sm font-medium text-navy/70">
          Written by <span className="text-blue font-semibold">{post.author}</span>
        </p>
      </PageHero>

      <Section variant="light">
        <div className="max-w-3xl mx-auto">
          <div className="mb-8">
            <Link
              href="/blog"
              className="inline-flex items-center gap-2 text-sm font-medium text-navy/70 hover:text-navy transition-colors focus-ring rounded"
            >
              <ArrowLeft className="h-4 w-4" aria-hidden="true" />
              Back to all articles
            </Link>
          </div>

          <div className="relative h-64 sm:h-96 w-full rounded-3xl overflow-hidden mb-10 border border-navy/10 shadow-lg">
            <SmartImage
              src={post.image}
              alt={post.title}
              priority
              className="h-full w-full"
            />
          </div>

          <article className="space-y-8">
            {post.body.map((section, idx) => (
              <div key={idx} className="space-y-4">
                {section.heading && (
                  <h2 className="font-display text-2xl font-bold text-navy pt-2">
                    {section.heading}
                  </h2>
                )}
                {section.paragraphs.map((p, pIdx) => (
                  <p
                    key={pIdx}
                    className="text-base sm:text-lg text-navy/80 leading-relaxed"
                  >
                    {p}
                  </p>
                ))}
              </div>
            ))}
          </article>

          <div className="mt-10 pt-6 border-t border-navy/10 flex flex-wrap items-center justify-between gap-4">
            <p className="text-xs font-medium text-navy/60">
              Topics: {post.tags.join(" · ")}
            </p>
            <NeoButton href="/enquiry" variant="gold" size="sm">
              Talk to Our Team
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </NeoButton>
          </div>
        </div>
      </Section>

      {/* Related posts */}
      <Section variant="muted">
        <div className="flex items-center justify-between gap-4 mb-8">
          <h2 className="font-display text-2xl font-bold text-navy">
            More from the RX Square blog
          </h2>
          <Link
            href="/blog"
            className="text-sm font-semibold text-navy hover:text-teal transition-colors focus-ring rounded"
          >
            View all
          </Link>
        </div>

        <div className="grid gap-6 md:grid-cols-3">
          {related.map((item) => (
            <GlassCard key={item.slug} className="flex flex-col justify-between">
              <div>
                <div className="text-xs font-medium text-navy/60 tabular-nums">
                  <span className="text-teal font-semibold">{item.category}</span>
                  {" · "}
                  <span>{item.readTime}</span>
                </div>
                <h3 className="mt-2 font-display text-lg font-bold text-navy">
                  <Link
                    href={`/blog/${item.slug}`}
                    className="hover:text-teal transition-colors focus-ring rounded"
                  >
                    {item.title}
                  </Link>
                </h3>
              </div>
              <div className="mt-4 pt-3 border-t border-navy/10">
                <Link
                  href={`/blog/${item.slug}`}
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-navy hover:text-teal transition-colors focus-ring rounded"
                >
                  Read
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </Link>
              </div>
            </GlassCard>
          ))}
        </div>
      </Section>
    </>
  );
}
