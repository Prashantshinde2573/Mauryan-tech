import type { TrustStat, Testimonial } from '../types';

export const aboutContent = {
  hero: {
    badge: "About Mauryan",
    headline: "How a Front-End Developer Became a Technical Partner for Growing Businesses",
    subheadline: "Building software isn't just about writing code; it's about giving non-technical founders a technical partner they can trust implicitly."
  },

  story: {
    badge: "1. Story",
    headline: "How a Front-End Developer Became a Technical Partner for Growing Businesses",
    paragraphs: [
      "Mauryan Technologies started in 2020, in the middle of COVID, as a front-end development company. Over time, one pattern kept repeating: growing businesses needed real technical partners, not another freelancer to manage or an agency they couldn't afford. So the business evolved — from a development service into structured, packaged solutions built specifically for founders and teams who needed reliable, end-to-end support without the overhead."
    ]
  },

  founder: {
    badge: "2. People (Founder)",
    headline: "The Person Behind the Work",
    name: "Mukesh Maurya",
    role: "Founder & Lead Architect",
    bio: [
      "Mukesh Maurya founded Mauryan Technologies. A software developer by training, with a Bachelor's degree in Information Technology and 10+ years of experience across different companies, Mukesh leads every project personally — from strategy to hands-on delivery. When you work with us, you're working directly with the person who understands your project, not an account manager relaying messages."
    ],
    skills: [
      "Technical Strategy & Architecture",
      "Business Websites & UI Engineering",
      "Shopify & WooCommerce Systems",
      "Performance & SEO Optimization",
      "Founder-to-Founder Communication"
    ]
  },

  problemSeen: {
    badge: "3. Conflict (Why It Started)",
    headline: "The Problem We Kept Seeing",
    paragraphs: [
      "Growing businesses were stuck between two options: freelancers who were unreliable and disappeared mid-project, and agencies that were too expensive and too impersonal for a business their size. There was no real middle ground — a technical partner who was affordable, accountable, and genuinely invested in their success. That gap is why Mauryan Technologies exists."
    ]
  },

  whereWeAreToday: {
    badge: "4. Resolution (What's Been Achieved)",
    headline: "Where We Are Today",
    paragraphs: [
      "Over 5+ years, that idea turned into a structured way of working — one that's helped 20+ businesses across 10+ industries get online, sell online, and grow with technology that actually works for them, not against them."
    ],
    stats: [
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
    ] as TrustStat[]
  },

  future: {
    badge: "5. Sequel (What's Next)",
    headline: "What Comes Next",
    paragraphs: [
      "We're expanding beyond websites and ecommerce — building out more solutions and services, each backed by the same structured process, so growing businesses have one reliable technical partner for everything they need, not five different vendors to manage."
    ]
  },

  location: {
    badge: "6. Setting (Location + What It Does Now)",
    headline: "Where We're Based, and What We Do",
    paragraphs: [
      "Mauryan Technologies operates remotely from a small town near Mumbai, working with businesses across India and the US. Today, we build business websites and ecommerce solutions — with more services on the way — all guided by one principle: quality over quantity, and always delivering more value than what you paid for."
    ],
    locationDetail: "Near Mumbai, India (operating remotely)",
    remoteNote: "We work remotely with clients across India and the US.",
    quote: "Quality over quantity, more value than paid for"
  },

  testimonials: {
    headline: "What It's Like Working Directly With Us",
    items: [
      {
        id: "ab-1",
        quote: "Before working with Mauryan Technologies, we had two freelance developers disappear on us. Mukesh and his team established clear weekly checkpoints and delivered our platform exactly as scoped. For the first time, tech was not our biggest stress.",
        author: "Priya Sharma",
        role: "Founder",
        company: "Craft & Hide (D2C Brand)",
        platformTag: "Direct Communication",
        avatarText: "PS"
      },
      {
        id: "ab-2",
        quote: "Working directly with Mukesh gave our team immense confidence. As non-technical founders, having someone who explains technical architecture without jargon is rare.",
        author: "David Vance",
        role: "Founder",
        company: "Apex Advisory",
        platformTag: "Founder-Led",
        avatarText: "DV"
      }
    ] as Testimonial[]
  },

  finalCta: {
    headline: "Ready When You Are",
    supportingText: "Now that you know who you'd be working with, tell us a bit about your business — and we'll let you know honestly if this makes sense for both of us.",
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

