import type { TrustStat, ProblemItem, ProcessStep, DifferentiatorItem, Testimonial, FAQItem } from '../types';

export const businessWebsiteContent = {
  hero: {
    badge: "Business Website",
    headline: "A Website That Builds Trust, Not Just Exists",
    subheadline: "We build professional websites that reflect your business, improve credibility, and actually bring in leads.",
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
      value: "15+",
      label: "Business Websites Launched",
      description: "Custom business websites engineered for credibility and conversion."
    },
    {
      value: "5+",
      label: "Years in Business",
      description: "Steady, structured delivery since 2020."
    },
    {
      value: "10+",
      label: "Industries Served",
      description: "Different Industries, one reliable process."
    }
  ] as TrustStat[],

  problems: {
    badge: "Problem You Solve",
    headline: "Here's What We Hear From Businesses Like Yours",
    subheadline: "A website shouldn't just be an expensive online brochure that sits untouched and unnoticed.",
    items: [
      {
        id: "slow-site",
        number: "01",
        title: "Your Site Is Slowing You Down",
        painPoint: "High bounce rates",
        description: "A slow, outdated, or hard-to-navigate website quietly pushes potential leads away before they even read what you offer."
      },
      {
        id: "lack-of-trust",
        number: "02",
        title: "People Can't Find You (Or Don't Trust What They See)",
        painPoint: "Damaged credibility",
        description: "An unsecured or poorly optimized website is harder to trust and harder to find, both cost you leads without you realizing it."
      },
      {
        id: "abandoned-maintenance",
        number: "03",
        title: "No One's Really Looking After It",
        painPoint: "Unmaintained infrastructure",
        description: "Without reliable maintenance or a clear plan for growth, small updates get delayed and your website falls further behind."
      }
    ] as ProblemItem[]
  },

  howWeHelp: {
    badge: "How We Help",
    headline: "Here's How We Fix It",
    subheadline: "Every business website we deliver is built on structured engineering and design principles.",
    pillars: [
      {
        number: "01",
        title: "A Site Built Around Your Audience, Not a Template",
        description: "We start with real discovery, understanding your business and who you're trying to reach, so your website is built to speak to your target audience, not adapted from a generic starting point."
      },
      {
        number: "02",
        title: "A Site That's Actually Easy to Use",
        description: "Thoughtful design means visitors find what they need and take action, instead of leaving confused or unconvinced."
      },
      {
        number: "03",
        title: "Content That Says What You Actually Do",
        description: "No more guessing what to write. We plan and create content that clearly explains your business and why it matters to the people reading it."
      },
      {
        number: "04",
        title: "Built to Perform, Not Just Look Good",
        description: "Fast, secure, and reliable, your site works the way it should, on every device, every time."
      },
      {
        number: "05",
        title: "A Smooth Launch, No Surprises",
        description: "We test thoroughly and manage the rollout carefully, so your site goes live without last-minute issues."
      },
      {
        number: "06",
        title: "Support That Doesn't End at Launch",
        description: "We stay on to maintain and update your site, so it keeps working, and you're never stuck waiting on a developer who's disappeared."
      }
    ]
  },

  process: {
    badge: "Our Process",
    headline: "A clear, structured process from first conversation to launch, and beyond.",
    subheadline: "Predictable milestones with zero ambiguity at every step of the journey.",
    steps: [
      {
        step: 1,
        phase: "Step 01",
        title: "Discovery",
        duration: "Initial Scope",
        description: "We start by understanding your business, your goals, and the people you're trying to reach, before any design work begins.",
        deliverable: "Strategic discovery roadmap"
      },
      {
        step: 2,
        phase: "Step 02",
        title: "Design",
        duration: "Architecture",
        description: "We map out how your site should look, feel, and function, with your input at every step, not just a final reveal.",
        deliverable: "Interactive design layout"
      },
      {
        step: 3,
        phase: "Step 03",
        title: "Content",
        duration: "Copy & Messaging",
        description: "We plan and write content that clearly explains what you do, so nothing is left to guesswork.",
        deliverable: "Integrated clear messaging"
      },
      {
        step: 4,
        phase: "Step 04",
        title: "Development",
        duration: "Engineering",
        description: "Our team builds your site with clean, reliable code, focused on speed, security, and performance.",
        deliverable: "Clean, robust codebase"
      },
      {
        step: 5,
        phase: "Step 05",
        title: "Testing",
        duration: "QA & Verification",
        description: "Before launch, we test everything, forms, speed, mobile experience, so nothing breaks the moment visitors arrive.",
        deliverable: "Pre-launch verification report"
      },
      {
        step: 6,
        phase: "Step 06",
        title: "Launch",
        duration: "Deployment",
        description: "We manage a smooth, well-planned rollout, so your site goes live without last-minute surprises.",
        deliverable: "Production live deployment"
      },
      {
        step: 7,
        phase: "Step 07",
        title: "Maintenance",
        duration: "Continuous",
        description: "Our work doesn't stop at launch. We stay on to maintain and support your site, so it keeps working the way it should.",
        deliverable: "Ongoing maintenance & support"
      }
    ] as ProcessStep[]
  },

  differentiators: {
    badge: "Why You / Differentiator",
    headline: "How We're Different, When It Comes to Your Website",
    subheadline: "We treat your digital presence as a core business asset, not just a design project.",
    items: [
      {
        number: "01",
        title: "Discovery Before Design",
        description: "We understand your business and audience before any design work starts, so you don't end up mid-project realizing something important was missed.",
        highlight: "Form follows function and business utility."
      },
      {
        number: "02",
        title: "Content, Handled",
        description: "You're never stuck staring at a blank page wondering what to write. We plan and create your content as part of the process, not as an afterthought you're left to figure out.",
        highlight: "Structured messaging that articulates your real value."
      },
      {
        number: "03",
        title: "A Small, Committed Team, Not a Revolving Door",
        description: "Your project is handled by a small, in-house team, not passed around between departments or juniors learning on your dime. When specialized expertise is needed, we bring in trusted partners we've worked with for years.",
        highlight: "Consistent technical partnership without agency handoffs."
      }
    ] as DifferentiatorItem[]
  },

  pricing: {
    badge: "Pricing — Business Website Solution",
    headline: "How much does it cost?",
    subheadline: "A Starting Point, Not a Final Number",
    explanation: "Every website is different, so we don't do generic estimates. For most projects, we start with a small, scoped Discovery process that gets you an accurate quote, not a guess. If you move forward, this cost is adjusted in your final quote, so you're not paying twice.",
    cta: {
      label: "See If We're a Fit",
      href: "/questionnaire"
    }
  },

  testimonials: {
    headline: "Hear It From Businesses We've Built Websites For",
    items: [
      {
        id: "bw-1",
        quote: "Our new corporate website generated more qualified client inquiries in three months than our previous site did all of last year. Mauryan delivered a site that truly reflects our caliber.",
        author: "David Vance",
        role: "Founder",
        company: "Apex Advisory",
        platformTag: "Business Website",
        avatarText: "DV"
      },
      {
        id: "bw-2",
        quote: "Working directly with Mukesh gave us immense confidence. No sales pitch, no fluff — just high-caliber technical execution that launched right on schedule.",
        author: "Sarah Lin",
        role: "Founder",
        company: "Summit Legal Group",
        platformTag: "Business Website",
        avatarText: "SL"
      }
    ] as Testimonial[]
  },

  faq: {
    headline: "Questions You're Probably Asking",
    items: [
      {
        id: "bw-faq-1",
        question: "Do you write the content, or do we need to provide it?",
        answer: "We handle it. As part of the process, we plan and create your content, so you're not stuck figuring out what to write or handing us a blank page."
      },
      {
        id: "bw-faq-2",
        question: "How long does a business website project take?",
        answer: "It depends on the scope and number of pages, but we'll give you a realistic timeline once we understand your specific project during Discovery."
      },
      {
        id: "bw-faq-3",
        question: "Can you redesign our existing site without starting from scratch?",
        answer: "Yes. We can work with what you already have, content, structure, branding, and rebuild or refresh it, rather than starting completely over."
      },
      {
        id: "bw-faq-4",
        question: "Do you offer ongoing maintenance after launch?",
        answer: "Yes. Once your site is live, we offer ongoing maintenance for a monthly cost, so you're never stuck waiting on a developer who's disappeared, and your site stays updated and supported."
      },
      {
        id: "bw-faq-5",
        question: "Why do you charge for Discovery, and does it count toward the project?",
        answer: "For most projects, Discovery takes real time and expertise to scope accurately, so there's a small cost. But if you move forward with us, that cost is adjusted in your final quote, you're not paying twice."
      }
    ] as FAQItem[]
  },

  finalCta: {
    headline: "Ready When You Are",
    supportingText: "Tell us about your business and your website goals, and we'll let you know honestly if this makes sense for both of us. No hard sell, no obligation.",
    primaryCta: {
      label: "See If We're a Fit",
      href: "/questionnaire"
    },
    secondaryCta: {
      label: "Or, email us directly →",
      href: "/contact"
    }
  }
};

