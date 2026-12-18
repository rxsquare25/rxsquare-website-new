import type { Metadata } from "next";
import blogData from "@/src/content/blog.json";
import { breadcrumbJsonLd, buildMetadata, JsonLd } from "@/src/lib/seo";
import { PageHero } from "@/components/PageHero";
import { Section } from "@/components/Section";
import { BlogListClient } from "@/components/BlogListClient";

export const metadata: Metadata = buildMetadata(blogData.seo, "/blog");

export default function BlogPage() {
  const crumbs = [
    { name: "Home", path: "/" },
    { name: "Blog", path: "/blog" },
  ];

  return (
    <>
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Blog", path: "/blog" },
        ])}
      />

      <PageHero
        eyebrow={blogData.hero.eyebrow}
        title={blogData.hero.title}
        subtitle={blogData.hero.subtitle}
        breadcrumbs={crumbs}
      />

      <Section variant="mesh">
        <BlogListClient posts={blogData.posts} />
      </Section>
    </>
  );
}
