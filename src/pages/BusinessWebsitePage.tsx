import React from 'react';
import { businessWebsiteContent } from '../content/businessWebsite';
import { Button } from '../components/common/Button';
import { SectionHeader } from '../components/common/SectionHeader';
import { TrustBar } from '../components/common/TrustBar';
import { ProblemGrid } from '../components/sections/ProblemGrid';
import { DifferentiatorGrid } from '../components/sections/DifferentiatorGrid';
import { ProcessTimeline } from '../components/sections/ProcessTimeline';
import { TestimonialGrid } from '../components/sections/TestimonialGrid';
import { Accordion } from '../components/common/Accordion';
import { FinalCTA } from '../components/sections/FinalCTA';
import { SEO } from '../components/common/SEO';
import { CheckIcon } from '../components/common/Icons';
import './BusinessWebsitePage.css';

export const BusinessWebsitePage: React.FC = () => {
  const { hero, trustStats, problems, howWeHelp, process, differentiators, pricing, testimonials, faq, finalCta } = businessWebsiteContent;

  return (
    <>
      <SEO
        title="Business Websites — Built to Build Trust and Generate Leads"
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

      {/* How We Fix It (6 Pillars) */}
      <section className="section section-subtle">
        <div className="container">
          <SectionHeader
            badge={howWeHelp.badge}
            title={howWeHelp.headline}
            description={howWeHelp.subheadline}
            align="center"
          />

          <div className="pillars-grid">
            {howWeHelp.pillars.map((pillar) => (
              <div key={pillar.number} className="pillar-card">
                <div className="pillar-top-row">
                  <span className="pillar-num">{pillar.number}</span>
                  <div className="pillar-check" aria-hidden="true">
                    <CheckIcon size={16} />
                  </div>
                </div>
                <h3 className="pillar-title">{pillar.title}</h3>
                <p className="pillar-desc">{pillar.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 7-Step Website Process */}
      <section className="section">
        <div className="container">
          <SectionHeader
            badge={process.badge}
            title={process.headline}
            description={process.subheadline}
            align="center"
          />
          <ProcessTimeline steps={process.steps} />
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

