import type { TrustStat, Testimonial } from '../types';

export const contactContent = {
  hero: {
    badge: "Contact Us",
    headline: "Every Project Starts With One Message.",
    subheadline: "Fill out the form and we'll get back to you within 1 business day — no automated runaround, just a real reply from a real person."
  },

  form: {
    fields: [
      { name: "name", label: "Your Full Name", placeholder: "e.g. Jane Doe", type: "text", required: true },
      { name: "email", label: "Email Address", placeholder: "e.g. jane@yourcompany.com", type: "email", required: true },
      { name: "phone", label: "Phone Number (Optional)", placeholder: "e.g. +1 (555) 000-0000", type: "tel", required: false },
      {
        name: "purpose",
        label: "What can we help you with?",
        type: "select",
        required: true,
        options: [
          { value: "business-website", label: "Business Website" },
          { value: "ecommerce-store", label: "Ecommerce Solution" },
          { value: "ongoing-maintenance", label: "Website Maintenance & Support" },
          { value: "general-inquiry", label: "General Technical Inquiry" }
        ]
      },
      { name: "message", label: "Tell us a bit about your business and goals", placeholder: "What are you looking to achieve? Any existing website URL or specific timeline?", type: "textarea", required: true }
    ],
    submitButton: "Send Message",
    submittingButton: "Sending...",
    successMessage: "Thank you for reaching out! Mukesh will review your details and respond within 1 business day."
  },

  otherWays: {
    badge: "2. More Info",
    headline: "Other Ways to Reach Us",
    location: {
      label: "Location",
      value: "Near Mumbai, India (operating remotely)"
    },
    phone: {
      label: "Phone",
      value: "+91 (Available upon inquiry)"
    },
    email: {
      label: "Email",
      value: "hello@mauryan.co"
    },
    remoteNote: "We work remotely with clients across India and the US."
  },

  trustBuilders: {
    headline: "Not Sure Yet? Here's Why Founders Trust Us",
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
        id: "ct-1",
        quote: "Before working with Mauryan Technologies, we had two freelance developers disappear on us. Mukesh and his team established clear weekly checkpoints and delivered our platform exactly as scoped.",
        author: "Priya Sharma",
        role: "Founder",
        company: "Craft & Hide",
        platformTag: "Built on Shopify",
        avatarText: "PS"
      }
    ] as Testimonial[]
  },

  fastTrackCta: {
    badge: "4. CTA — Redirect to Questionnaire",
    headline: "Prefer to Just Get Started?",
    supportingCopy: "If you already know you'd like to work with us, skip the wait — fill out our quick questionnaire instead, and we'll take it from there.",
    ctaLabel: "See If We're a Fit →",
    ctaHref: "/questionnaire"
  }
};

