export interface Seo {
  title: string;
  description: string;
  keywords: string[];
  ogImage?: string;
  canonical?: string;
}

export interface Cta {
  label: string;
  href: string;
}

export interface HeroSlide {
  image: string;
  alt: string;
  eyebrow: string;
  caption: string;
}

export interface StatItem {
  value: number;
  suffix?: string;
  label: string;
}

export interface FaqItem {
  question: string;
  answer: string;
}

export interface Testimonial {
  quote: string;
  name: string;
  role: string;
}

export interface NavLink {
  label: string;
  href: string;
}

export interface SocialLink {
  label: string;
  href: string;
}

export interface ServiceItem {
  icon: string;
  title: string;
  description: string;
  href: string;
  features: string[];
}

export interface TimelineItem {
  year: string;
  title: string;
  text: string;
}

export interface TeamMember {
  name: string;
  role: string;
  bio: string;
  image: string;
}

export interface IconTextItem {
  icon: string;
  title: string;
  description: string;
}

export interface PricingPlan {
  name: string;
  price: string;
  period?: string;
  description: string;
  features: string[];
  popular?: boolean;
}

export interface Course {
  slug: string;
  title: string;
  tagline: string;
  description: string;
  duration: string;
  mode: string;
  level: string;
  price: string;
  image: string;
  syllabus: string[];
  highlights: string[];
  batchDates: string[];
  outcomes: string[];
}

export interface BlogPost {
  slug: string;
  title: string;
  excerpt: string;
  category: string;
  date: string;
  author: string;
  readTime: string;
  image: string;
  tags: string[];
  body: { heading?: string; paragraphs: string[] }[];
}

export interface JobPosition {
  id: string;
  title: string;
  department: string;
  type: string;
  location: string;
  experience: string;
  description: string;
  responsibilities: string[];
  requirements: string[];
}

export interface ProjectItem {
  title: string;
  category: string;
  client: string;
  year: string;
  description: string;
  tags: string[];
  image: string;
  results: string[];
}
