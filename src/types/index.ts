export interface NavItem {
  label: string;
  href: string;
  children?: {
    label: string;
    description: string;
    href: string;
    badge?: string;
  }[];
}

export interface TrustStat {
  value: string;
  label: string;
  description: string;
}

export interface ProblemItem {
  id: string;
  number: string;
  title: string;
  description: string;
  painPoint: string;
}

export interface SolutionItem {
  id: string;
  badge: string;
  title: string;
  description: string;
  deliverables: string[];
  ctaLabel: string;
  ctaHref: string;
  accentNote?: string;
}

export interface DifferentiatorItem {
  number: string;
  title: string;
  description: string;
  highlight?: string;
}

export interface ProcessStep {
  step: number;
  phase: string;
  title: string;
  duration?: string;
  description: string;
  deliverable: string;
}

export interface PortfolioProject {
  id: string;
  title: string;
  client: string;
  solutionType: 'Business Website' | 'Ecommerce Solution';
  description: string;
  tagline: string;
  impactMetrics: string[];
  technologies: string[];
  liveUrl?: string;
  image: string;
  featured?: boolean;
}

export interface Testimonial {
  id: string;
  quote: string;
  author: string;
  role: string;
  company: string;
  platformTag?: string;
  avatarText?: string;
}

export interface FAQItem {
  id: string;
  question: string;
  answer: string;
  category?: string;
}

export interface PlatformComparison {
  id: 'shopify' | 'woocommerce';
  name: string;
  badge: string;
  tagline: string;
  summary: string;
  bestFor: string[];
  pros: string[];
  considerations: string[];
}

export interface CaseStudy {
  slug: string;
  title: string;
  client: string;
  industry: string;
  solution: 'Business Website' | 'Ecommerce Solution';
  timeline: string;
  heroImage: string;
  summary: string;
  challenge: string[];
  approach: string[];
  outcome: string[];
  stats: { label: string; value: string }[];
  testimonial?: {
    quote: string;
    author: string;
    role: string;
  };
}

export interface BlogPost {
  slug: string;
  title: string;
  excerpt: string;
  publishedAt: string;
  readTime: string;
  category: string;
  content: string[];
}

export interface LegalDocument {
  id: string;
  slug: string;
  title: string;
  lastUpdated: string;
  notice: string;
  sections: {
    heading: string;
    paragraphs: string[];
    list?: string[];
  }[];
}
