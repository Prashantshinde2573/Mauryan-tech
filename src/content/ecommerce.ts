import type { TrustStat, ProblemItem, ProcessStep, DifferentiatorItem, PlatformComparison, Testimonial, FAQItem } from '../types';

export const ecommerceContent = {
  hero: {
    badge: "Ecommerce Solution",
    headline: "Stop Losing Margins, Start Selling on Your Own",
    subheadline: "We build ecommerce solutions that are fast, secure, and built to scale — and help you choose the right platform for your business, not just the one that's easiest for us.",
    primaryCta: {
      label: "See If We're a Fit →",
      href: "/questionnaire"
    },
    secondaryCta: {
      label: "See Our Work →",
      href: "/case-studies"
    }
  },

  trustStats: [
    {
      value: "5+",
      label: "Years in Business",
      description: "Steady, structured delivery since 2020."
    },
    {
      value: "10+",
      label: "Industries Served",
      description: "Different Industries, one reliable process."
    },
    {
      value: "Shopify & WooCommerce",
      label: "Platforms Supported",
      description: "Unbiased technical recommendations tailored to your goals."
    }
  ] as TrustStat[],

  problems: {
    badge: "Problems You Solve",
    headline: "If This Sounds Like You, You're Not Alone",
    subheadline: "Most ecommerce businesses get held back by common architectural and platform traps that drain revenue.",
    items: [
      {
        id: "marketplace-margins",
        number: "01",
        title: "Losing Margin to Marketplaces",
        painPoint: "Commission cuts & no direct customer relationship",
        description: "You're selling through marketplaces and losing a cut of every order to commissions and fees. You built the business; someone else is taking a share of every sale."
      },
      {
        id: "poor-conversion",
        number: "02",
        title: "A Store That Doesn't Convert",
        painPoint: "High drop-off rate",
        description: "Traffic comes in, but sales don't follow. If your store's design, layout, or checkout experience isn't built to convert, you're leaving money on the table — no matter how good your product is."
      },
      {
        id: "wrong-platform",
        number: "03",
        title: "Picking the Wrong Platform",
        painPoint: "Technical uncertainty",
        description: "Everyone tells you something different, and you're stuck making a decision you don't have the technical background to evaluate confidently."
      }
    ] as ProblemItem[]
  },

  howWeFixIt: {
    badge: "What's Included",
    headline: "Here's How We Fix It",
    subheadline: "A thorough, end-to-end framework to build and launch a secure, profitable online store.",
    stages: [
      {
        step: 1,
        phase: "Stage 01",
        title: "Discovery & Platform Recommendation",
        duration: "Scope & Strategy",
        description: "We start by understanding your business, your catalog, and your goals — then recommend the right platform for you, based on your specific needs, not ours.",
        deliverable: "Platform recommendation & roadmap"
      },
      {
        step: 2,
        phase: "Stage 02",
        title: "Storefront Design",
        duration: "Design & UX",
        description: "We design a store that reflects your brand and is built to convert — clean navigation, clear product pages, and a checkout experience that doesn't lose sales.",
        deliverable: "Custom storefront design system"
      },
      {
        step: 3,
        phase: "Stage 03",
        title: "Catalog & Content Setup",
        duration: "Product Setup",
        description: "We get your products, descriptions, and content live and organized — so your store is ready to sell from day one, not half-finished at launch.",
        deliverable: "Live organized catalog structure"
      },
      {
        step: 4,
        phase: "Stage 04",
        title: "Development",
        duration: "Engineering",
        description: "We build your store on the right platform with clean, reliable code — covering payments, shipping, and everything that makes it actually function, not just look good.",
        deliverable: "Fully functional staging store"
      },
      {
        step: 5,
        phase: "Stage 05",
        title: "Testing",
        duration: "QA & Verification",
        description: "Before launch, we test everything — checkout, payments, shipping, mobile experience — so nothing breaks the moment real customers show up.",
        deliverable: "Comprehensive pre-launch QA report"
      },
      {
        step: 6,
        phase: "Stage 06",
        title: "Launch",
        duration: "Deployment",
        description: "We take your store live with a smooth, well-planned rollout — no surprises, no last-minute scrambling.",
        deliverable: "Production live store & handover"
      },
      {
        step: 7,
        phase: "Stage 07",
        title: "Ongoing Maintenance",
        duration: "Continuous",
        description: "Our work doesn't stop at launch. We stay on to maintain, update, and support your store — so it keeps running the way it should.",
        deliverable: "Dedicated ongoing technical support"
      }
    ] as ProcessStep[]
  },

  platforms: {
    badge: "Platform Fit",
    headline: "The Platforms We Build On, and Who Each One's For",
    subheadline: "The platform you choose shapes everything that comes after — your costs, your flexibility, and how much control you have over your own store. We'll help you get it right, upfront.",
    options: [
      {
        id: "shopify",
        name: "Shopify",
        badge: "Fast & Predictable",
        tagline: "Turnkey scalability with zero hosting maintenance.",
        summary: "Ideal if you want to get live quickly without managing hosting, security, or server updates yourself.",
        bestFor: [
          "You want to get live quickly, without managing hosting, security, or updates yourself",
          "You're starting fresh, or already have a Shopify store",
          "You'd rather pay a predictable monthly cost than deal with technical maintenance"
        ],
        pros: [
          "Built-in hosting, security & PCI compliance",
          "Fast checkout experience (Shop Pay)",
          "Extensive app ecosystem",
          "Predictable monthly operational overhead"
        ],
        considerations: [
          "Monthly platform and app subscription fees",
          "Transaction fee structure if not on Shopify Payments"
        ]
      },
      {
        id: "woocommerce",
        name: "WooCommerce",
        badge: "Full Control & Ownership",
        tagline: "Open-source flexibility built on WordPress.",
        summary: "Ideal if you want total ownership of your store, code, and database without recurring software platform fees.",
        bestFor: [
          "You already have a WordPress website or infrastructure in place",
          "You want full control over your store, without being tied to a subscription",
          "You're comfortable (or have support) managing hosting and updates over time"
        ],
        pros: [
          "Complete ownership of code, database, and customer data",
          "Zero platform commission fees or software lock-in",
          "Unlimited custom logic and plugin flexibility",
          "Deep integration with WordPress content & SEO"
        ],
        considerations: [
          "Requires dedicated hosting and disciplined maintenance",
          "Updates need staging verification"
        ]
      }
    ] as PlatformComparison[]
  },

  differentiators: {
    badge: "Why You / Differentiator",
    headline: "How We're Different, When It Comes to Ecommerce",
    subheadline: "We focus on real revenue metrics and sustainable operations rather than chasing flashy short-lived trends.",
    items: [
      {
        number: "01",
        title: "We Recommend, We Don't Push",
        description: "We're not tied to selling you one platform. Our recommendation is based on your business — not on which platform is easier for us to build.",
        highlight: "Unbiased platform advice tailored strictly to your ROI."
      },
      {
        number: "02",
        title: "Discovery Before Decisions",
        description: "We figure out your platform, scope, and approach before any build begins — so you don't end up mid-project realizing you picked the wrong platform or missed something important.",
        highlight: "Bulletproof planning before you spend a dime on software."
      },
      {
        number: "03",
        title: "A Small, Committed Team — Not a Revolving Door",
        description: "No bloated teams or unnecessary layers — just a focused, in-house team backed by trusted partners when specialized skills are needed.",
        highlight: "Direct technical accountability from discovery to scale."
      }
    ] as DifferentiatorItem[]
  },

  pricing: {
    badge: "Pricing Section",
    headline: "A Starting Point, Not a Final Number",
    subheadline: "Every project is different, so we don't do generic estimates.",
    explanation: "Every project is different, so we don't do generic estimates. For most projects, we start with a small, scoped Discovery process that gets you an accurate quote, not a guess. If you move forward, this cost is adjusted in your final quote, so you're not paying twice.",
    cta: {
      label: "See If We're a Fit →",
      href: "/questionnaire"
    }
  },

  testimonials: {
    headline: "Hear It From Founders Who've Sold Online With Us",
    items: [
      {
        id: "eco-1",
        quote: "Before working with Mauryan Technologies, we had two freelance developers disappear on us. Mukesh and his team established clear weekly checkpoints and delivered our platform exactly as scoped. For the first time, tech was not our biggest stress.",
        author: "Priya Sharma",
        role: "Founder",
        company: "Craft & Hide (D2C Fashion)",
        platformTag: "Built on Shopify",
        avatarText: "PS"
      },
      {
        id: "eco-2",
        quote: "Our store's checkout had broken several times during peak sales with our previous setup. Mauryan restructured our entire WooCommerce codebase and hosting. It ran flawlessly during our biggest month yet.",
        author: "Rohit Mehta",
        role: "Founder",
        company: "Stride Wear (B2B / D2C Wholesale)",
        platformTag: "Built on WooCommerce",
        avatarText: "RM"
      }
    ] as Testimonial[]
  },

  faq: {
    headline: "Questions You're Probably Asking",
    items: [
      {
        id: "eco-faq-1",
        question: "Should I choose Shopify or WooCommerce?",
        answer: "It depends on your business — your budget, technical comfort, and how much control you want. We'll walk you through this properly during Discovery, based on your specific situation, not a generic recommendation."
      },
      {
        id: "eco-faq-2",
        question: "Can you migrate my existing store?",
        answer: "Yes. We handle migrations from other platforms — including your products, customer data, order history, and URL redirects — so you don't lose what you've already built."
      },
      {
        id: "eco-faq-3",
        question: "Why do you charge for Discovery, and does it count toward the project?",
        answer: "For most projects, Discovery takes real time and expertise to scope accurately — so there's a small cost. But if you move forward with us, that cost is adjusted in your final quote — you're not paying twice."
      },
      {
        id: "eco-faq-4",
        question: "What does it cost to maintain my store after launch?",
        answer: "This depends on your platform and store complexity — Shopify and WooCommerce have different ongoing costs (subscription vs. hosting/updates). We'll lay this out clearly during Discovery, so there are no surprises later."
      },
      {
        id: "eco-faq-5",
        question: "How long does an ecommerce build take?",
        answer: "It depends on your catalog size and complexity, but most projects take a few weeks to a couple of months from Discovery to launch. We'll give you a realistic timeline once we understand your specific project."
      },
      {
        id: "eco-faq-6",
        question: "Do I need to buy a theme, or can you build something custom?",
        answer: "Both are options. Many businesses do well with a customized theme, which is faster and more cost-effective — but if your business needs something fully custom, we can build that too. We'll recommend what's right for you, not what's easiest for us."
      }
    ] as FAQItem[]
  },

  finalCta: {
    headline: "Ready When You Are",
    supportingText: "Tell us about your store — current or planned — and we'll let you know if this makes sense for both of us. No hard sell, no obligation.",
    primaryCta: {
      label: "See If We're a Fit →",
      href: "/questionnaire"
    },
    secondaryCta: {
      label: "Or, email us directly →",
      href: "/contact"
    }
  }
};

