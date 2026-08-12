import React from 'react';
import { ecommerceContent } from '../content/ecommerce';
import { Button } from '../components/common/Button';
import { SectionHeader } from '../components/common/SectionHeader';
import { TrustBar } from '../components/common/TrustBar';
import { ProblemGrid } from '../components/sections/ProblemGrid';
import { DifferentiatorGrid } from '../components/sections/DifferentiatorGrid';
import { ProcessTimeline } from '../components/sections/ProcessTimeline';
import { PlatformFit } from '../components/sections/PlatformFit';
import { TestimonialGrid } from '../components/sections/TestimonialGrid';
import { Accordion } from '../components/common/Accordion';
import { FinalCTA } from '../components/sections/FinalCTA';
import { SEO } from '../components/common/SEO';
import './EcommercePage.css';

export const EcommercePage: React.FC = () => {
  const { hero, trustStats, problems, howWeFixIt, platforms, differentiators, pricing, testimonials, faq, finalCta } = ecommerceContent;

  return (
    <>
      <SEO
        title="Ecommerce Solutions — Shopify & WooCommerce Engineering"
        description={hero.subheadline}
      />

      {/* Hero Section */}
      <section className="solution-hero">
        <div className="container">
          <div className="solution-hero-content">
            <span className="eyebrow-badge">{hero.badge}</span>
            <h1 className="solution-hero-title">{hero.headline}</h1>
            <p className="solution-hero-subtitle">{hero.subheadline}</p>

            <div className="hero-cta-group">
              <Button to={hero.primaryCta.href} variant="primary" size="lg">
                {hero.primaryCta.label}
              </Button>
              <Button to={hero.secondaryCta.href} variant="secondary" size="lg">
                {hero.secondaryCta.label}
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Trust Bar */}
      <TrustBar stats={trustStats} />

      {/* Problems */}
      <section className="section">
        <div className="container">
          <SectionHeader
            badge={problems.badge}
            title={problems.headline}
            description={problems.subheadline}
            align="left"
          />
          <ProblemGrid items={problems.items} />
        </div>
      </section>

      {/* How We Fix It (7 Stages) */}
      <section className="section section-subtle">
        <div className="container">
          <SectionHeader
            badge={howWeFixIt.badge}
            title={howWeFixIt.headline}
            description={howWeFixIt.subheadline}
            align="center"
          />
          <ProcessTimeline steps={howWeFixIt.stages} />
        </div>
      </section>

      {/* Platform Fit (Shopify vs WooCommerce) */}
      <section className="section">
        <div className="container">
          <SectionHeader
            badge={platforms.badge}
            title={platforms.headline}
            description={platforms.subheadline}
            align="center"
          />
          <PlatformFit platforms={platforms.options} />
        </div>
      </section>

      {/* Differentiators */}
      <section className="section section-subtle">
        <div className="container">
          <SectionHeader
            badge={differentiators.badge}
            title={differentiators.headline}
            description={differentiators.subheadline}
            align="left"
          />
          <DifferentiatorGrid items={differentiators.items} />
        </div>
      </section>

      {/* Discovery Pricing Explanation */}
      <section className="section pricing-callout-section">
        <div className="container">
          <div className="pricing-card">
            <span className="eyebrow-badge">{pricing.badge}</span>
            <h2 className="pricing-title">{pricing.headline}</h2>
            <p className="pricing-subtitle">{pricing.subheadline}</p>
            <div className="pricing-body">
              <p>{pricing.explanation}</p>
            </div>
            <div className="pricing-cta-wrap">
              <Button to={pricing.cta.href} variant="primary" size="lg">
                {pricing.cta.label}
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="section section-subtle">
        <div className="container">
          <SectionHeader
            badge="Testimonials"
            title={testimonials.headline}
            align="center"
          />
          <TestimonialGrid testimonials={testimonials.items} />
        </div>
      </section>

      {/* FAQ */}
      {faq && (
        <section className="section">
          <div className="container">
            <SectionHeader
              badge="FAQ"
              title={faq.headline}
              align="center"
            />
            <Accordion items={faq.items} />
          </div>
        </section>
      )}

      {/* Final CTA */}
      <FinalCTA
        headline={finalCta.headline}
        supportingText={finalCta.supportingText}
        primaryCtaLabel={finalCta.primaryCta.label}
        primaryCtaHref={finalCta.primaryCta.href}
        secondaryCtaLabel={finalCta.secondaryCta.label}
        secondaryCtaHref={finalCta.secondaryCta.href}
      />
    </>
  );
};

