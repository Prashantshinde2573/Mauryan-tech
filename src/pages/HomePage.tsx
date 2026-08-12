import React from 'react';
import { homeContent } from '../content/home';
import { Button } from '../components/common/Button';
import { TrustBar } from '../components/common/TrustBar';
import { ProblemGrid } from '../components/sections/ProblemGrid';
import { SolutionCards } from '../components/sections/SolutionCards';
import { DifferentiatorGrid } from '../components/sections/DifferentiatorGrid';
import { ProcessTimeline } from '../components/sections/ProcessTimeline';
import { PortfolioGrid } from '../components/sections/PortfolioGrid';
import { TestimonialGrid } from '../components/sections/TestimonialGrid';
import { Accordion } from '../components/common/Accordion';
import { FinalCTA } from '../components/sections/FinalCTA';
import { SEO } from '../components/common/SEO';
import './HomePage.css';

export const HomePage: React.FC = () => {
  return (
    <>
      <SEO
        title="Mauryan Technologies — Technical Partner for Non-Tech Founders"
        description="We build high-trust business websites and ecommerce solutions for growing businesses. Founder-led, structured delivery, zero buzzwords."
      />

      {/* 1. HERO SECTION (Modern Editorial Typography & Ambient Depth) */}
      <section className="wireframe-hero-section">
        {/* Subtle Ambient Radial Glow */}
        <div className="hero-ambient-glow" aria-hidden="true"></div>
        <div className="hero-floating-dot dot-1" aria-hidden="true"></div>
        <div className="hero-floating-dot dot-2" aria-hidden="true"></div>

        <div className="container hero-container-rel">
          <div className="hero-content-centered">
            <h1 className="hero-dominant-headline">
              We're the partners behind non-tech founders, helping them turn every technical challenge into{' '}
              <span className="hero-gradient-phrase">business growth</span>.
            </h1>

            <div className="hero-cta-button-group">
              <Button
                to={homeContent.hero.primaryCta.href}
                variant="primary"
                size="md"
                showArrow={false}
                className="hero-btn-primary"
              >
                {homeContent.hero.primaryCta.label}
              </Button>

              <Button
                to={homeContent.hero.secondaryCta.href}
                variant="secondary"
                size="md"
                showArrow={false}
                className="hero-btn-secondary"
              >
                {homeContent.hero.secondaryCta.label}
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* 2. TRUST STATS BAR */}
      <TrustBar stats={homeContent.trustStats} />

      {/* 3. PROBLEMS SECTION */}
      <section className="wireframe-section">
        <div className="container">
          <div className="section-title-wrap-center">
            <h2 className="wireframe-section-heading">
              {homeContent.problems.headline}
            </h2>
          </div>

          <ProblemGrid items={homeContent.problems.items} imageSrc={homeContent.problems.image} />
        </div>
      </section>

      <hr className="wireframe-divider" />

      {/* 4. SOLUTIONS SECTION */}
      <section className="wireframe-section">
        <div className="container">
          <div className="section-title-wrap-center">
            <h2 className="wireframe-section-heading">
              {homeContent.solutions.headline}
            </h2>
          </div>

          <SolutionCards items={homeContent.solutions.items} />
        </div>
      </section>

      <hr className="wireframe-divider" />

      {/* 5. DIFFERENTIATORS SECTION (Zig-Zag alternating rows) */}
      <section className="wireframe-section">
        <div className="container">
          <div className="section-title-wrap-center">
            <h2 className="wireframe-section-heading">
              {homeContent.differentiators.headline}
            </h2>
          </div>

          <DifferentiatorGrid items={homeContent.differentiators.items} />
        </div>
      </section>

      <hr className="wireframe-divider" />

      {/* 6. PROCESS SECTION (Central Spine Alternating) */}
      <section className="wireframe-section">
        <div className="container">
          <div className="section-title-wrap-center">
            <h2 className="wireframe-section-heading">
              {homeContent.process.headline}
            </h2>
          </div>

          <ProcessTimeline steps={homeContent.process.steps} />
        </div>
      </section>

      <hr className="wireframe-divider" />

      {/* 7. PORTFOLIO / DELIVERED PROOF (3 Cards Row) */}
      <section className="wireframe-section">
        <div className="container">
          <div className="section-title-wrap-center">
            <h2 className="wireframe-section-heading">
              {homeContent.portfolio.headline}
            </h2>
          </div>

          <PortfolioGrid projects={homeContent.portfolio.projects} />
        </div>
      </section>

      <hr className="wireframe-divider" />

      {/* 8. TESTIMONIALS SECTION (Carousel) */}
      <section className="wireframe-section">
        <div className="container">
          <div className="section-title-wrap-center">
            <h2 className="wireframe-section-heading">
              {homeContent.testimonials.headline}
            </h2>
          </div>

          <TestimonialGrid testimonials={homeContent.testimonials.items} />
        </div>
      </section>

      <hr className="wireframe-divider" />

      {/* 9. FAQ SECTION (Narrow Centered Accordion) */}
      <section className="wireframe-section">
        <div className="container">
          <div className="section-title-wrap-center">
            <h2 className="wireframe-section-heading">
              {homeContent.faq.headline}
            </h2>
          </div>

          <Accordion items={homeContent.faq.items} />
        </div>
      </section>

      {/* 10. FINAL CTA */}
      <FinalCTA />
    </>
  );
};
