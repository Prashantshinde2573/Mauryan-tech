import type { TrustStat, ProblemItem, SolutionItem, DifferentiatorItem, ProcessStep, PortfolioProject, Testimonial, FAQItem } from '../types';

export interface WireframeDifferentiator extends DifferentiatorItem {
  image: string;
}

export interface WireframeProcessStep extends ProcessStep {
  image: string;
}

export const homeContent = {
  hero: {
    headline: "We're the partners behind non-tech founders, helping them turn every technical challenge into business growth.",
    subheadline: "",
    primaryCta: {
      label: "See If We're a Fit",
      href: "/questionnaire"
    },
    secondaryCta: {
      label: "See Our Work",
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
      value: "20+",
      label: "Projects Delivered",
      description: "From first launches to full platform rebuilds."
    },
    {
      value: "10+",
      label: "Industries Served",
      description: "Different Industries, one reliable process."
    }
  ] as TrustStat[],

  problems: {
    headline: "Running a business is hard enough. Tech shouldn't be what's holding you back.",
    image: "/illustrations/problems-visual.svg",
    items: [
      {
        id: "dev-velocity",
        number: "01",
        title: "You don't know if your developer is doing a good job, or just taking longer than they should.",
        painPoint: "Lack of transparency",
        description: "Without technical knowledge, it's hard to tell if a delay is genuine or avoidable, or if you're getting quality work for what you're paying."
      },
      {
        id: "freelancers-ghosting",
        number: "02",
        title: "Freelancers disappear mid-project, leaving you stuck.",
        painPoint: "Delivery risk",
        description: "No documentation, no handover, and now you're starting over again."
      },
      {
        id: "managing-team",
        number: "03",
        title: "You're scaling, but your tech isn't.",
        painPoint: "Scaling bottleneck",
        description: "What worked at ₹1 Cr doesn't hold up at ₹5 Cr. Your systems need to grow with you, not become the bottleneck."
      },
      {
        id: "scaling-bottleneck",
        number: "04",
        title: "You don't have the time (or expertise) to manage a tech team.",
        painPoint: "Operational burden",
        description: "Hiring, vetting, and managing developers is a full-time job you didn't sign up for."
      }
    ] as ProblemItem[]
  },

  solutions: {
    headline: "Two core solutions. Everything you need to launch, run, and grow your business online.",
    items: [
      {
        id: "business-website",
        badge: "Business Website",
        title: "Business Website",
        description: "Get a professional website that represents your business the way it deserves, built right, from strategy to launch.",
        deliverables: [
          "Business Discovery",
          "Website Design",
          "Website Development",
          "Content Creation",
          "Website Maintenance"
        ],
        ctaLabel: "Explore →",
        ctaHref: "/solutions/business-websites"
      },
      {
        id: "ecommerce-solution",
        badge: "Ecommerce Solution",
        title: "Ecommerce Solution",
        description: "A complete online store, built to sell, secure, and scale with your business.",
        deliverables: [
          "Business Discovery",
          "Storefront Design & Development",
          "Backend and Admin",
          "Payments and Shipping",
          "Security & Technical Infrastructure",
          "Maintenance"
        ],
        ctaLabel: "Explore →",
        ctaHref: "/solutions/ecommerce"
      }
    ] as SolutionItem[]
  },

  differentiators: {
    headline: "What Makes Us Different, In Practice",
    items: [
      {
        number: "01",
        title: "Founder-Led, Not Outsourced",
        description: "You're not passed off to a junior account manager. Our founder, with 10+ years of experience across multiple clients and industries, is directly involved in understanding your business and guiding the work.",
        image: "/illustrations/diff-founder.svg"
      },
      {
        number: "02",
        title: "Lean by Design, Not by Accident",
        description: "We keep our core team small and in-house on purpose, so every project gets real attention, not divided across a dozen accounts. When specialized expertise is needed, we bring in trusted partners we've worked with for years, not random freelancers.",
        image: "/illustrations/diff-lean.svg"
      },
      {
        number: "03",
        title: "Advice, Not Assumptions",
        description: "Every business has a different problem, even if the solution looks similar on paper. We take the time to understand your specific situation before recommending an approach, not just assuming what worked for someone else will work for you.",
        image: "/illustrations/diff-advice.svg"
      }
    ] as WireframeDifferentiator[]
  },

  process: {
    headline: "A clear, step-by-step process, so you always know what's next.",
    intro: "A clear, step-by-step process — so you always know what's happening and what's next.",
    steps: [
      {
        step: 1,
        phase: "Step 1",
        title: "Discovery",
        duration: "Initial Scope",
        description: "We start by understanding your business, your goals, and the problem you're trying to solve, before any design or development begins.",
        deliverable: "Business & technical roadmap",
        image: "/illustrations/process-discovery.svg"
      },
      {
        step: 2,
        phase: "Step 2",
        title: "Design",
        duration: "Architecture",
        description: "We map out how it should look, feel, and function, with your input at every step, not just a final reveal.",
        deliverable: "Interactive user experience",
        image: "/illustrations/process-design.svg"
      },
      {
        step: 3,
        phase: "Step 3",
        title: "Development",
        duration: "Engineering",
        description: "Our team builds it with the right technology and infrastructure, focused on performance, security, and scalability from day one.",
        deliverable: "Clean, robust codebase",
        image: "/illustrations/process-development.svg"
      },
      {
        step: 4,
        phase: "Step 4",
        title: "Launch",
        duration: "Deployment",
        description: "We test thoroughly, fine-tune the details, and take your project live, with a smooth, well-planned rollout.",
        deliverable: "Production release & handover",
        image: "/illustrations/process-launch.svg"
      },
      {
        step: 5,
        phase: "Step 5",
        title: "Ongoing Support",
        duration: "Continuous",
        description: "Our work doesn't stop at launch. We stay on to maintain, monitor, and support what we've built, so it keeps running the way it should.",
        deliverable: "Dedicated technical maintenance",
        image: "/illustrations/process-support.svg"
      }
    ] as WireframeProcessStep[]
  },

  portfolio: {
    headline: "Proof, not promises. See what we've actually delivered.",
    projects: [
      {
        id: "lux-craft-co",
        title: "Craft & Hide",
        client: "Craft & Hide",
        solutionType: "Ecommerce Solution",
        tagline: "Custom Shopify Storefront",
        description: "A complete online store built to sell, secure, and scale with full-grain heritage leather goods.",
        impactMetrics: ["+42% Conversion Rate", "100% Margin Retention"],
        technologies: ["Shopify Liquid", "Custom UI", "Stripe"],
        image: "/portfolio/craft-hide.svg",
        featured: true
      },
      {
        id: "apex-consulting",
        title: "Apex Strategic Advisory",
        client: "Apex Partners",
        solutionType: "Business Website",
        tagline: "High-Trust Corporate Flagship",
        description: "Professional website that represents the firm, built right, from strategy to launch.",
        impactMetrics: ["3.4x Inbound Inquiries", "100/100 Lighthouse SEO"],
        technologies: ["React", "Custom CSS", "Sanity CMS"],
        image: "/portfolio/apex-partners.svg",
        featured: true
      },
      {
        id: "stride-athletica",
        title: "Stride Wear",
        client: "Stride Wear",
        solutionType: "Ecommerce Solution",
        tagline: "High-Volume WooCommerce Store",
        description: "High-performance WooCommerce store built for fast checkout, custom catalog navigation, and scalable infrastructure.",
        impactMetrics: ["+68% Mobile Checkout", "Zero Plugin Bloat"],
        technologies: ["WooCommerce", "WordPress", "Custom PHP/JS"],
        image: "/portfolio/stride-apparel.svg",
        featured: true
      }
    ] as PortfolioProject[]
  },

  testimonials: {
    headline: "Hear It From the Founders We've Worked With",
    items: [
      {
        id: "t1",
        quote: "Before working with Mauryan Technologies, we had two freelance developers disappear on us. Mukesh and his team established clear weekly checkpoints and delivered our platform exactly as scoped. For the first time, tech was not our biggest stress.",
        author: "Priya Sharma",
        role: "Founder",
        company: "Craft & Hide (D2C Brand)",
        platformTag: "Built on Shopify",
        avatarText: "PS"
      },
      {
        id: "t2",
        quote: "As a non-technical founder, finding someone who explains technical architecture without jargon is rare. They told us what we didn't need just as clearly as what we did, saving us substantial initial costs.",
        author: "David Vance",
        role: "Founder",
        company: "Apex Advisory",
        platformTag: "Business Website",
        avatarText: "DV"
      },
      {
        id: "t3",
        quote: "Our store's checkout had broken several times during peak sales with our previous setup. Mauryan restructured our entire WooCommerce codebase and hosting. It ran flawlessly during our biggest month yet.",
        author: "Rohit Mehta",
        role: "Founder",
        company: "Stride Wear",
        platformTag: "Built on WooCommerce",
        avatarText: "RM"
      }
    ] as Testimonial[]
  },

  faq: {
    headline: "Questions You Might Be Asking",
    items: [
      {
        id: "faq-1",
        question: "I'm not technical at all, will I be able to understand what's happening?",
        answer: "Yes. We explain everything in plain language, not jargon. You'll always know what we're doing and why, no need to just trust us blindly."
      },
      {
        id: "faq-2",
        question: "How long does a typical project take?",
        answer: "It depends on scope, but most Business Website projects take 2–4 weeks, and Ecommerce Solutions take 4–8 weeks. We'll give you a clear timeline upfront, before any work begins."
      },
      {
        id: "faq-3",
        question: "Do I own the website/store once it's built?",
        answer: "Yes. Once the project is complete and paid for, the website, store, and all associated assets belong to you, not us."
      },
      {
        id: "faq-4",
        question: "What if I need changes after launch?",
        answer: "That's what our Maintenance & Support covers. Whether it's small updates or bigger changes down the line, we're still here, you're not on your own after launch."
      },
      {
        id: "faq-5",
        question: "What happens if I want to switch developers or teams later?",
        answer: "You're free to do so. We hand over clean documentation and access to everything (code, hosting, domains), no lock-in, no gatekeeping."
      },
      {
        id: "faq-6",
        question: "How much does it cost?",
        answer: "Every project is scoped based on your specific needs, so pricing varies. The best way to get an accurate estimate is through our quick fit-check questionnaire, no obligation, just clarity."
      },
      {
        id: "faq-7",
        question: "I've been burned by freelancers before. How is this different?",
        answer: "We're not a freelancer, we're an accountable team with a defined process, documentation, and ongoing support. You'll have a clear point of contact throughout, not radio silence after payment."
      },
      {
        id: "faq-8",
        question: "Do you only work with businesses in India, or the US too?",
        answer: "We work with founders in both the US and India, and we're set up to handle time zones, currencies, and communication smoothly across both."
      }
    ] as FAQItem[]
  },

  finalCta: {
    headline: "Ready When You Are",
    supportingText: "Tell us a bit about your business, and we'll let you know honestly if we're the right fit, no hard sell, no obligation.",
    primaryCta: {
      label: "See If We're a Fit →",
      href: "/questionnaire"
    },
    secondaryCta: {
      label: "Or, email us directly →",
      href: "/contact"
    }
  },

  footer: {
    description: "A founder-led technical partner helping non-tech founders turn every technical challenge into business growth."
  },

  newsletter: {
    headline: "Stay in the Loop",
    subheadline: "New blog posts, case studies, and solutions, sent your way as they launch. No spam, unsubscribe anytime.",
    placeholder: "Enter your email",
    buttonText: "Subscribe",
    microcopy: "We respect your inbox. No spam, ever.",
    successMessage: "You're in! We'll keep it useful, and only when there's something worth sharing."
  }
};

