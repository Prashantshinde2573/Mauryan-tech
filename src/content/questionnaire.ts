import type { TrustStat, Testimonial } from '../types';

export interface QuestionnaireStep {
  id: string;
  stepNumber: number;
  title: string;
  subtitle: string;
  fields: {
    name: string;
    label: string;
    type: 'text' | 'email' | 'tel' | 'textarea' | 'radio' | 'checkbox' | 'select';
    options?: { label: string; value: string; desc?: string }[];
    placeholder?: string;
    required?: boolean;
  }[];
}

export const questionnaireContent = {
  hero: {
    badge: "Fit Assessment",
    headline: "You're One Step Closer to Sorting This Out",
    subheading: "This takes about 3 minutes. Answer a few honest questions about your business, and we'll get back to you within 1 business day to let you know if we're the right fit — no sales pitch, no spam. Your information is only used to understand your project and is never shared or sold."
  },

  steps: [
    {
      id: "project-type",
      stepNumber: 1,
      title: "What are you looking to build or improve?",
      subtitle: "Select the core solution that matches your business focus.",
      fields: [
        {
          name: "solutionType",
          label: "Primary Goal",
          type: "radio",
          required: true,
          options: [
            {
              value: "business-website",
              label: "Business Website",
              desc: "Get a professional website that represents your business the way it deserves, built right."
            },
            {
              value: "ecommerce-store",
              label: "Ecommerce Solution",
              desc: "A complete online store, built to sell, secure, and scale with your business."
            },
            {
              value: "ongoing-partner",
              label: "Website Maintenance & Support",
              desc: "Ongoing technical support, maintenance, updates, and performance monitoring."
            }
          ]
        }
      ]
    },
    {
      id: "current-status",
      stepNumber: 2,
      title: "Tell us about your current digital setup",
      subtitle: "Where are you starting from?",
      fields: [
        {
          name: "currentSetup",
          label: "Current Status",
          type: "radio",
          required: true,
          options: [
            { value: "starting-fresh", label: "Starting completely fresh (no live website or store yet)" },
            { value: "existing-needs-rebuild", label: "Have an existing site/store, but it needs a rebuild or refresh" },
            { value: "existing-needs-speed", label: "Existing platform works, but has bugs or slow performance" },
            { value: "marketplace-migration", label: "Selling on marketplaces, want our own independent store" }
          ]
        },
        {
          name: "existingUrl",
          label: "Current Website URL (if any)",
          type: "text",
          placeholder: "https://yourcurrentsite.com",
          required: false
        }
      ]
    },
    {
      id: "timeline-budget",
      stepNumber: 3,
      title: "Timeline and scope expectations",
      subtitle: "This helps us schedule Discovery and allocate senior developer capacity.",
      fields: [
        {
          name: "timeline",
          label: "Ideal Target Launch Date",
          type: "radio",
          required: true,
          options: [
            { value: "urgent", label: "As soon as possible" },
            { value: "quarter", label: "Within the next 1–2 months" },
            { value: "flexible", label: "Flexible — quality and correctness come first" },
            { value: "exploring", label: "Just exploring options for later" }
          ]
        },
        {
          name: "primaryObstacle",
          label: "What has been your biggest frustration with tech so far?",
          type: "textarea",
          placeholder: "e.g., Unreliable developers, confusing jargon, slow site speed, fear of picking the wrong platform...",
          required: false
        }
      ]
    },
    {
      id: "contact-info",
      stepNumber: 4,
      title: "Where should we send our honest fit evaluation?",
      subtitle: "A real person will review your responses and reply directly.",
      fields: [
        { name: "fullName", label: "Your Full Name", type: "text", placeholder: "e.g. Alex Morgan", required: true },
        { name: "workEmail", label: "Work Email Address", type: "email", placeholder: "alex@company.com", required: true },
        { name: "companyName", label: "Company / Brand Name", type: "text", placeholder: "e.g. Morgan Advisory", required: true },
        { name: "phone", label: "Phone Number (Optional)", type: "tel", placeholder: "+1 (555) 000-0000", required: false }
      ]
    }
  ] as QuestionnaireStep[],

  afterSubmission: {
    badge: "3. Process — What Happens After You Submit",
    headline: "Here's What Happens Next",
    steps: [
      {
        step: 1,
        title: "You Submit the Form",
        description: "Just a few honest answers about your business and what you're looking for — nothing lengthy."
      },
      {
        step: 2,
        title: "We Review Your Answers",
        description: "We take a look and figure out if we're genuinely the right fit for your project — not just chasing every lead."
      },
      {
        step: 3,
        title: "We Reach Out",
        description: "If it looks like a good fit, we'll contact you within 1 business day to talk next steps — including how our Discovery process works."
      },
      {
        step: 4,
        title: "No Fit? We'll Still Tell You",
        description: "If we're not the right fit, we'll let you know honestly, instead of leaving you waiting."
      }
    ]
  },

  trustSection: {
    headline: "Still on the Fence? Here's Why Founders Trust Us",
    reassurance: "No pressure, no obligation — just an honest conversation about whether we can help.",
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
    ] as TrustStat[],
    testimonials: [
      {
        id: "qt-1",
        quote: "Before working with Mauryan Technologies, we had two freelance developers disappear on us. Mukesh and his team established clear weekly checkpoints and delivered our platform exactly as scoped.",
        author: "Priya Sharma",
        role: "Founder",
        company: "Craft & Hide",
        platformTag: "Built on Shopify",
        avatarText: "PS"
      }
    ] as Testimonial[],
    ctaLabel: "Fill Out the Form →"
  }
};

