import { createElement } from "react";
import type { Metadata } from "next";
import type { Seo } from "@/src/lib/types";

export const SITE_URL = "https://www.rxsquare.in";
export const SITE_NAME = "RX Square";
export const DEFAULT_OG_IMAGE = "/logo.webp";

export function buildMetadata(seo: Seo, path: string): Metadata {
  const canonical = seo.canonical ?? `${SITE_URL}${path}`;
  const ogImage = seo.ogImage ?? DEFAULT_OG_IMAGE;
  return {
    title: seo.title,
    description: seo.description,
    keywords: seo.keywords,
    alternates: { canonical },
    openGraph: {
      title: seo.title,
      description: seo.description,
      url: canonical,
      siteName: SITE_NAME,
      type: "website",
      images: [{ url: ogImage, width: 1200, height: 630, alt: SITE_NAME }],
    },
    twitter: {
      card: "summary_large_image",
      title: seo.title,
      description: seo.description,
      images: [ogImage],
    },
  };
}

export function organizationJsonLd(org: {
  name: string;
  url: string;
  logo: string;
  phone: string;
  email: string;
  address: string;
  foundingDate: string;
  socials: { href: string }[];
}) {
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: org.name,
    url: org.url,
    logo: `${org.url}${org.logo}`,
    telephone: org.phone,
    email: org.email,
    foundingDate: org.foundingDate,
    address: { "@type": "PostalAddress", streetAddress: org.address },
    sameAs: org.socials.map((s) => s.href),
  };
}

export function localBusinessJsonLd(org: {
  name: string;
  url: string;
  phone: string;
  email: string;
  address: string;
  image: string;
}) {
  return {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    name: org.name,
    url: org.url,
    telephone: org.phone,
    email: org.email,
    image: `${org.url}${org.image}`,
    address: { "@type": "PostalAddress", streetAddress: org.address },
    priceRange: "₹₹",
  };
}

export function faqJsonLd(items: { question: string; answer: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: { "@type": "Answer", text: item.answer },
    })),
  };
}

export function courseJsonLd(course: {
  title: string;
  description: string;
  provider: string;
  url: string;
}) {
  return {
    "@context": "https://schema.org",
    "@type": "Course",
    name: course.title,
    description: course.description,
    provider: { "@type": "Organization", name: course.provider },
    url: course.url,
  };
}

export function breadcrumbJsonLd(items: { name: string; path: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: item.name,
      item: `${SITE_URL}${item.path}`,
    })),
  };
}

export function articleJsonLd(post: {
  title: string;
  description: string;
  author: string;
  date: string;
  url: string;
  image: string;
}) {
  return {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: post.title,
    description: post.description,
    author: { "@type": "Person", name: post.author },
    datePublished: post.date,
    image: post.image,
    mainEntityOfPage: post.url,
  };
}

export function JsonLd({ data }: { data: object }) {
  return createElement("script", {
    type: "application/ld+json",
    dangerouslySetInnerHTML: { __html: JSON.stringify(data) },
  });
}
