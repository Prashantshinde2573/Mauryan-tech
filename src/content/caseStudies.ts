import type { CaseStudy } from '../types';

export const caseStudiesContent: CaseStudy[] = [
  {
    slug: "craft-and-hide",
    title: "How Craft & Hide Built a Direct-to-Consumer Brand Store and Gained 100% Margin Ownership",
    client: "Craft & Hide",
    industry: "Luxury Leather Goods",
    solution: "Ecommerce Solution",
    timeline: "[X–X weeks]",
    heroImage: "/portfolio/craft-hide.svg",
    summary: "Craft & Hide was giving up 22% of gross margins to third-party marketplaces and lacked direct communication with buyers. We engineered a custom Shopify storefront with customized product embossing workflows.",
    challenge: [
      "Heavy reliance on third-party marketplaces eroded unit profit margins and prevented direct customer re-engagement.",
      "High return rates caused by unclear sizing specifications on mobile devices.",
      "Complex custom monogramming and color variations were impossible to handle on standard catalog setups."
    ],
    approach: [
      "Architected a custom Shopify theme with a visual live product preview for custom leather stamping.",
      "Engineered an optimized mobile-first checkout pipeline with Shop Pay and Apple Pay one-tap buying.",
      "Integrated Klaviyo automated post-purchase care sequences to boost customer lifetime value."
    ],
    outcome: [
      "100% customer data retention and zero third-party marketplace fees on direct store sales.",
      "+42% mobile conversion rate improvement within the first 60 days of launch.",
      "Sub-1.2s average page load speed across mobile 4G networks."
    ],
    stats: [
      { label: "Conversion Lift", value: "+42%" },
      { label: "Margin Retained", value: "100%" },
      { label: "Page Load Time", value: "1.18s" }
    ],
    testimonial: {
      quote: "Mukesh and his team gave us an independent revenue channel that we fully control. For the first time, our brand identity is reflected exactly the way we intended.",
      author: "Priya Sharma",
      role: "Founder & CEO, Craft & Hide"
    }
  },
  {
    slug: "apex-strategic-advisory",
    title: "Engineering a High-Trust Digital Flagship for Apex Advisory",
    client: "Apex Strategic Advisory",
    industry: "Management Consulting & B2B Advisory",
    solution: "Business Website",
    timeline: "[X–X weeks]",
    heroImage: "/portfolio/apex-partners.svg",
    summary: "Apex Advisory needed a modern digital presence that conveyed the high caliber of their enterprise advisory services without confusing jargon or heavy agency bloat.",
    challenge: [
      "Their dated website failed to communicate their specialized industry practice areas.",
      "Prospective enterprise clients experienced slow loading speeds and difficult mobile navigation.",
      "Inbound inquiry leads were unqualified and lacked necessary context."
    ],
    approach: [
      "Designed a clean editorial typography hierarchy emphasizing case studies and client validation.",
      "Engineered a lightweight custom frontend with sub-second page transitions and zero bloated tracking scripts.",
      "Built a multi-tier inquiry routing form that automatically qualifies prospective corporate clients."
    ],
    outcome: [
      "3.4x increase in qualified high-value inbound consulting inquiries.",
      "Perfect 100/100 Lighthouse SEO and Best Practices scores.",
      "Zero technical downtime with continuous maintenance."
    ],
    stats: [
      { label: "Inbound Inquiries", value: "3.4x" },
      { label: "Lighthouse SEO", value: "100/100" },
      { label: "Avg Session Duration", value: "+140%" }
    ],
    testimonial: {
      quote: "The website immediately elevated how prospective enterprise clients perceive us. The process was structured, clear, and on-time.",
      author: "David Vance",
      role: "Managing Partner, Apex Strategic Advisory"
    }
  },
  {
    slug: "stride-performance-wear",
    title: "Modernizing a 1,200+ SKU WooCommerce Store for High-Speed Mobile Commerce",
    client: "Stride Wear",
    industry: "Activewear & Athletic Apparel",
    solution: "Ecommerce Solution",
    timeline: "[X–X weeks]",
    heroImage: "/portfolio/stride-apparel.svg",
    summary: "Stride Wear was struggling with frequent checkout crashes and slow database response times on WooCommerce. We refactored the database architecture and streamlined checkout.",
    challenge: [
      "Over 40 third-party plugins had created massive code bloat, slowing mobile load times to over 6 seconds.",
      "Frequent database deadlocks during holiday flash sales caused failed transactions.",
      "Inconsistent inventory syncing between physical retail points of sale and the online store."
    ],
    approach: [
      "Audited and eliminated 28 unnecessary plugins, replacing them with lean native code.",
      "Refactored MySQL indexing and implemented high-performance Redis object caching.",
      "Redesigned the entire single-page checkout flow with frictionless payment gateway webhooks."
    ],
    outcome: [
      "+68% mobile checkout completion rate during major sales events.",
      "Database query execution time reduced by 78%.",
      "Flawless uptime during their highest volume holiday season."
    ],
    stats: [
      { label: "Mobile Checkout", value: "+68%" },
      { label: "Database Speed", value: "-78% ms" },
      { label: "Uptime", value: "99.99%" }
    ],
    testimonial: {
      quote: "Mauryan solved deep architectural issues that two previous agencies couldn't figure out. Our store is now lightning fast and completely stable.",
      author: "Rohit Mehta",
      role: "Director of Operations, Stride Wear"
    }
  }
];
