import type { LegalDocument } from '../types';

export const legalNotice = "This is a template draft. It has not been reviewed by a lawyer and should be reviewed by qualified legal counsel before publishing.";

export const cookieBannerCopy = {
  text: "We use cookies to make our Website work properly and understand how it's used. You can accept all cookies, reject non-essential ones, or manage your preferences. See our [Cookie Policy] for details.",
  acceptAllBtn: "Accept All",
  rejectNonEssentialBtn: "Reject Non-Essential",
  managePreferencesBtn: "Manage Preferences"
};

export const legalDocuments: Record<string, LegalDocument> = {
  'disclaimer': {
    id: 'disclaimer',
    slug: 'disclaimer',
    title: 'Disclaimer',
    lastUpdated: '[Insert Date]',
    notice: "This is a template draft. It has not been reviewed by a lawyer and should be reviewed by qualified legal counsel before publishing.",
    sections: [
      {
        heading: 'Preamble & Scope',
        paragraphs: [
          'Effective Date: [Insert Date] | Last Updated: [Insert Date]',
          'This Disclaimer applies to [website URL] (the "Website") and all content, services, and communications provided by Mauryan Technologies ("we," "us," "our," "the Company"). By using our Website or engaging our services, you acknowledge and agree to the terms of this Disclaimer.'
        ]
      },
      {
        heading: '1. General Information Only',
        paragraphs: [
          'The content on our Website — including text, case studies, blog posts, and any advice or guidance shared — is provided for general informational purposes only. It does not constitute professional, legal, financial, or technical advice specific to your business, and should not be relied upon as such. You should seek independent professional advice before making business decisions.'
        ]
      },
      {
        heading: '2. No Guarantee of Results',
        paragraphs: [
          'While we bring 5+ years of experience and a structured process to every project, we do not guarantee specific business outcomes, including but not limited to: sales figures, lead volume, conversion rates, search engine rankings, or revenue growth. Results depend on many factors outside our control, including market conditions, your industry, your marketing efforts, and how your business operates.',
          'Any figures, timelines, or examples referenced on our Website (including in case studies or testimonials) reflect specific client experiences and are not guarantees of similar results for your business.'
        ]
      },
      {
        heading: '3. Timelines and Estimates',
        paragraphs: [
          'Project timelines, cost estimates, and Discovery outcomes shared on our Website or in early conversations are indicative only. Actual timelines and costs are confirmed following our Discovery process and are subject to the specific scope, complexity, and requirements of your project.'
        ]
      },
      {
        heading: '4. Third-Party Platforms and Trademarks',
        paragraphs: [
          'We build on and integrate with third-party platforms (such as Shopify, WooCommerce, WordPress, payment gateways, and other tools). All trademarks, logos, and brand names referenced on our Website belong to their respective owners. Our reference to these platforms indicates that we work with them — it does not imply endorsement, partnership, or affiliation unless explicitly stated.',
          'We are not responsible for the performance, availability, pricing changes, or policies of third-party platforms, apps, or plugins used as part of your project. Where such tools involve ongoing subscription or licensing costs, these are separate from our fees and are your responsibility as the account holder, unless otherwise agreed.'
        ]
      },
      {
        heading: '5. Testimonials and Case Studies',
        paragraphs: [
          'Testimonials and case studies published on our Website reflect the genuine experiences of specific clients. They are individual results and are not intended to represent guaranteed or typical outcomes for every business. Your results may vary based on your specific circumstances.'
        ]
      },
      {
        heading: '6. External Links',
        paragraphs: [
          'Our Website may contain links to third-party websites for your convenience or reference. We do not control and are not responsible for the content, accuracy, or practices of external websites. Visiting linked websites is at your own risk and subject to their own terms and privacy policies.'
        ]
      },
      {
        heading: '7. Accuracy of Information',
        paragraphs: [
          'We make reasonable efforts to keep information on our Website accurate and up to date, but we make no warranties or representations, express or implied, about the completeness, accuracy, or reliability of any content on our Website. Information may be updated or changed without prior notice.'
        ]
      },
      {
        heading: '8. Limitation of Liability',
        paragraphs: [
          'This Disclaimer should be read alongside our Terms and Conditions, which sets out the limits of our liability in connection with our Website and services. To the maximum extent permitted by law, Mauryan Technologies is not liable for any loss or damage arising from reliance on information provided on our Website.'
        ]
      },
      {
        heading: '9. Changes to This Disclaimer',
        paragraphs: [
          'We may update this Disclaimer from time to time. Changes will be posted on this page with an updated "Last Updated" date.'
        ]
      },
      {
        heading: '10. Contact Us',
        paragraphs: [
          'If you have questions about this Disclaimer, contact us at:',
          'Mauryan Technologies | Email: [Insert Email] | Phone: [Insert Phone] | Location: [Insert Location/Address], near Mumbai, India'
        ]
      }
    ]
  },

  'cookie-policy': {
    id: 'cookie-policy',
    slug: 'cookie-policy',
    title: 'Cookie Policy',
    lastUpdated: '[Insert Date]',
    notice: "This is a template draft. It has not been reviewed by a lawyer. The specific cookies listed below are illustrative — replace with the actual cookies your Website uses once your analytics, hosting, and form tools are finalized.",
    sections: [
      {
        heading: 'Preamble & Scope',
        paragraphs: [
          'Effective Date: [Insert Date] | Last Updated: [Insert Date]',
          'This Cookie Policy explains how Mauryan Technologies ("we," "us," "our") uses cookies and similar technologies on [website URL] (the "Website"), and the choices available to you.'
        ]
      },
      {
        heading: '1. What Are Cookies?',
        paragraphs: [
          'Cookies are small text files placed on your device when you visit a website. They help the website function properly, remember your preferences, and understand how visitors use the site.'
        ]
      },
      {
        heading: '2. Types of Cookies We Use',
        paragraphs: [
          'We do not use cookies for advertising or to sell your data to third parties. We categorize the cookies we use as follows:'
        ],
        list: [
          'a) Essential Cookies: Necessary for the Website to function — for example, enabling form submissions or basic navigation. These cannot be switched off, as the Website would not work properly without them.',
          'b) Analytics Cookies: Help us understand how visitors use our Website (e.g., which pages are viewed, how long visitors stay) so we can improve it. These are optional, and you can decline them without affecting core Website functionality.',
          'c) Functionality Cookies (if applicable): Remember choices you\'ve made (e.g., form progress) to improve your experience on return visits.'
        ]
      },
      {
        heading: '3. Third-Party Cookies',
        paragraphs: [
          'Some cookies may be set by third-party services we use to operate the Website, such as analytics providers (e.g., Google Analytics) or form/communication tools. These third parties may collect information according to their own privacy and cookie policies. We recommend reviewing their policies for further detail. [List specific third-party tools once finalized.]'
        ]
      },
      {
        heading: '4. Managing Your Cookie Preferences',
        paragraphs: [
          'You can manage or withdraw your cookie consent at any time by:',
          '• Using the "Manage Preferences" option in our cookie banner',
          '• Adjusting your browser settings to block or delete cookies',
          'Please note that blocking essential cookies may affect how parts of the Website function.'
        ]
      },
      {
        heading: '5. Changes to This Policy',
        paragraphs: [
          'We may update this Cookie Policy from time to time to reflect changes in the cookies we use or for legal/regulatory reasons. Changes will be posted on this page with an updated "Last Updated" date.'
        ]
      },
      {
        heading: '6. Contact Us',
        paragraphs: [
          'If you have questions about this Cookie Policy, contact us at:',
          'Mauryan Technologies | Email: [Insert Email] | Phone: [Insert Phone] | Location: [Insert Location/Address], near Mumbai, India'
        ]
      }
    ]
  },

  'privacy-policy': {
    id: 'privacy-policy',
    slug: 'privacy-policy',
    title: 'Privacy Policy',
    lastUpdated: '[Insert Date]',
    notice: "This is a template draft. It has not been reviewed by a lawyer and should be reviewed by qualified legal counsel — particularly for compliance with India's Digital Personal Data Protection Act (DPDP Act) and any applicable US state privacy laws — before publishing.",
    sections: [
      {
        heading: 'Preamble & Scope',
        paragraphs: [
          'Effective Date: [Insert Date] | Last Updated: [Insert Date]',
          'Mauryan Technologies ("we," "us," "our," "the Company") respects your privacy and is committed to protecting the personal information you share with us. This Privacy Policy explains what information we collect, how we use it, who we share it with, and the choices and rights available to you.',
          'This policy applies to visitors and users of [website URL] (the "Website") and anyone who contacts us via our forms, email, or phone.'
        ]
      },
      {
        heading: '1. Information We Collect',
        paragraphs: [
          'We collect information in the following ways:'
        ],
        list: [
          'a) Information you provide directly: When you fill out our Contact form, Questionnaire, or otherwise reach out to us, we may collect: Name, Email address, Phone number, Business/company name (where provided), Purpose/subject of your inquiry, and Any details you share in your message, including information about your business, project, budget, or timeline.',
          'b) Information collected automatically: When you visit our Website, we may automatically collect limited technical information, such as your IP address, browser type, device type, and pages visited, typically through cookies or similar technologies. See our Cookie Policy for details.',
          'c) Information from the course of our engagement: If you become a client, we may collect additional information necessary to deliver our services — for example, business details, brand assets, product/catalog data, payment information (processed via third-party payment providers, not stored directly by us), and access credentials you choose to share for the purpose of the project.'
        ]
      },
      {
        heading: '2. How We Use Your Information',
        paragraphs: [
          'We use the information we collect to:',
          '• Respond to your inquiries and evaluate whether we\'re a good fit for your project',
          '• Communicate with you about our services, proposals, and ongoing projects',
          '• Deliver, maintain, and support the services you\'ve engaged us for',
          '• Improve our Website and services',
          '• Meet legal, accounting, or regulatory requirements',
          'We do not sell your personal information. We do not use your information for advertising or share it with advertisers.'
        ]
      },
      {
        heading: '3. How We Share Your Information',
        paragraphs: [
          'We may share your information with:',
          '• Service providers who help us operate our business (e.g., hosting providers, email/communication tools, payment processors, project management tools) — solely to the extent needed to provide their service to us',
          '• Legal authorities, where required by law, regulation, or valid legal process',
          '• A successor entity, in the event of a merger, acquisition, or sale of business assets, subject to the same privacy commitments described here',
          'We do not share your information with third parties for their own marketing purposes.'
        ]
      },
      {
        heading: '4. International Data Transfers',
        paragraphs: [
          'We are based in India and work with clients in both India and the United States. If you are located outside India, your information may be transferred to, stored, and processed in India or other countries where our service providers operate. We take reasonable steps to ensure your information receives an adequate level of protection wherever it is processed.'
        ]
      },
      {
        heading: '5. Data Retention',
        paragraphs: [
          'We retain personal information for as long as necessary to fulfill the purposes described in this policy — including the duration of any client engagement — and thereafter for as long as needed to comply with legal, accounting, or reporting obligations. Inquiry data from visitors who do not become clients is retained only as long as reasonably necessary to respond to the inquiry, unless you ask us to delete it sooner.'
        ]
      },
      {
        heading: '6. Your Rights and Choices',
        paragraphs: [
          'Depending on your location, you may have rights regarding your personal information, which may include the right to:',
          '• Access the personal information we hold about you',
          '• Request correction of inaccurate information',
          '• Request deletion of your information',
          '• Withdraw consent where processing is based on consent',
          '• Object to certain uses of your information',
          'To exercise any of these rights, contact us at [privacy email address]. We will respond within a reasonable timeframe and in accordance with applicable law.'
        ]
      },
      {
        heading: '7. Data Security',
        paragraphs: [
          'We take reasonable technical and organizational measures to protect your information from unauthorized access, loss, misuse, or alteration. However, no method of transmission or storage is completely secure, and we cannot guarantee absolute security.'
        ]
      },
      {
        heading: '8. Children\'s Privacy',
        paragraphs: [
          'Our Website and services are intended for businesses and professionals. We do not knowingly collect personal information from individuals under the age of 18.'
        ]
      },
      {
        heading: '9. Changes to This Policy',
        paragraphs: [
          'We may update this Privacy Policy from time to time. Changes will be posted on this page with an updated "Last Updated" date. We encourage you to review this page periodically.'
        ]
      },
      {
        heading: '10. Contact Us',
        paragraphs: [
          'If you have questions about this Privacy Policy or how your information is handled, contact us at:',
          'Mauryan Technologies | Email: [Insert Email] | Phone: [Insert Phone] | Location: [Insert Location/Address], near Mumbai, India'
        ]
      }
    ]
  },

  'terms': {
    id: 'terms',
    slug: 'terms',
    title: 'Terms and Conditions',
    lastUpdated: '[Insert Date]',
    notice: "This is a template draft. It has not been reviewed by a lawyer and should be reviewed by qualified legal counsel before publishing — particularly the sections on liability, payment terms, and governing law, given the Company's cross-border engagements with clients in India and the United States.",
    sections: [
      {
        heading: 'Preamble & Scope',
        paragraphs: [
          'Effective Date: [Insert Date] | Last Updated: [Insert Date]',
          'These Terms and Conditions ("Terms") govern your use of [website URL] (the "Website") and any services provided by Mauryan Technologies ("we," "us," "our," "the Company"). By using our Website or engaging our services, you agree to these Terms.'
        ]
      },
      {
        heading: '1. About Us',
        paragraphs: [
          'Mauryan Technologies is a technical partner providing business website and ecommerce solutions, along with related services, to growing businesses in India, the United States, and other markets. We are based near Mumbai, India, and operate remotely.'
        ]
      },
      {
        heading: '2. Use of This Website',
        paragraphs: [
          'You may use this Website for lawful purposes only. You agree not to:',
          '• Use the Website in any way that could damage, disable, or impair it',
          '• Attempt to gain unauthorized access to any part of the Website or its systems',
          '• Use any automated system (bots, scrapers, etc.) to access the Website without our permission',
          '• Submit false or misleading information through our forms'
        ]
      },
      {
        heading: '3. Our Services',
        paragraphs: [
          'We provide business website development, ecommerce solutions, and related services as described on our Website. Specific scope, deliverables, timelines, and pricing for any project are agreed separately in writing (e.g., via a proposal, quote, or service agreement) before work begins. These Terms apply in addition to, and do not replace, any signed project-specific agreement.'
        ]
      },
      {
        heading: '4. Discovery Process and Fees',
        paragraphs: [
          'For most projects, we begin with a scoped Discovery process to accurately understand your requirements before providing a project quote. Where a Discovery fee applies:',
          '• The fee will be communicated to you before Discovery begins',
          '• If you proceed with the project following Discovery, the Discovery fee is adjusted against your final project quote',
          '• If you do not proceed with the project, the Discovery fee is non-refundable, as it compensates for the time and expertise involved in scoping your project',
          '• Specific terms (fee amount, validity period for crediting, etc.) will be confirmed with you directly and, where applicable, documented in a separate Discovery engagement agreement'
        ]
      },
      {
        heading: '5. Payment Terms',
        paragraphs: [
          'Payment terms (amounts, schedule, accepted payment methods) will be specified in your project proposal or agreement. Unless otherwise agreed in writing:',
          '• Invoices are due upon the terms stated on the invoice',
          '• Late payments may result in a pause of ongoing work until payment is received',
          '• Prices are quoted exclusive of applicable taxes unless stated otherwise'
        ]
      },
      {
        heading: '6. Intellectual Property and Ownership',
        paragraphs: [
          'a) Your content and assets: Any content, branding, or materials you provide to us remain your property.',
          'b) Deliverables: Upon full payment for a completed project, ownership of the final website, store, or other agreed deliverables transfers to you, including source code and assets created specifically for your project, except for:',
          '• Any third-party software, plugins, themes, licenses, or tools used in the build, which remain subject to their own licensing terms',
          '• Our own pre-existing tools, frameworks, or proprietary methods used to deliver the work, which we retain rights to',
          'c) Portfolio use: Unless you request otherwise in writing, we may reference completed projects (including screenshots and general project descriptions) in our portfolio, case studies, and marketing materials.'
        ]
      },
      {
        heading: '7. Client Responsibilities',
        paragraphs: [
          'To deliver our services effectively, we rely on you to:',
          '• Provide timely, accurate information, content, and feedback',
          '• Provide necessary access to existing systems, accounts, or platforms where required',
          '• Review and approve deliverables within agreed timeframes',
          'Delays in the above may affect project timelines.'
        ]
      },
      {
        heading: '8. Maintenance and Ongoing Services',
        paragraphs: [
          'Where ongoing maintenance or support services are provided, these are subject to separate terms (including applicable fees, typically billed monthly) as agreed between you and us.'
        ]
      },
      {
        heading: '9. Limitation of Liability',
        paragraphs: [
          'To the maximum extent permitted by law, Mauryan Technologies shall not be liable for any indirect, incidental, special, or consequential damages arising from your use of our Website or services. Our total liability for any claim arising from a project shall not exceed the total amount paid by you for that specific project.',
          'Nothing in these Terms limits liability that cannot legally be limited under applicable law.'
        ]
      },
      {
        heading: '10. Disclaimer',
        paragraphs: [
          'Our Website and general content are provided for informational purposes and do not constitute professional, legal, or financial advice. While we strive for accuracy, we make no warranties regarding the completeness or reliability of information on our Website.'
        ]
      },
      {
        heading: '11. Termination',
        paragraphs: [
          'Either party may terminate an ongoing project engagement as set out in the specific project agreement. Fees for work completed up to the point of termination remain payable.'
        ]
      },
      {
        heading: '12. Governing Law',
        paragraphs: [
          'These Terms are governed by the laws of India. For clients based in the United States or other jurisdictions, specific governing law and dispute resolution terms for a given engagement may be addressed separately in the project agreement.',
          '[Note: This clause should be reviewed carefully by legal counsel given your cross-border client base — you may want jurisdiction-specific terms depending on where a client is based.]'
        ]
      },
      {
        heading: '13. Changes to These Terms',
        paragraphs: [
          'We may update these Terms from time to time. Changes will be posted on this page with an updated "Last Updated" date. Continued use of our Website or services after changes constitutes acceptance of the updated Terms.'
        ]
      },
      {
        heading: '14. Contact Us',
        paragraphs: [
          'For questions about these Terms, contact us at:',
          'Mauryan Technologies | Email: [Insert Email] | Phone: [Insert Phone] | Location: [Insert Location/Address], near Mumbai, India'
        ]
      }
    ]
  }
};
