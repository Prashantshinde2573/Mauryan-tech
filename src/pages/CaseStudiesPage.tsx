import React from 'react';
import { Link } from 'react-router-dom';
import { caseStudiesContent } from '../content/caseStudies';
import { FinalCTA } from '../components/sections/FinalCTA';
import { SEO } from '../components/common/SEO';
import { ArrowRight } from '../components/common/Icons';
import './CaseStudies.css';

export const CaseStudiesPage: React.FC = () => {
  return (
    <>
      <SEO
        title="Case Studies &amp; Proof — Technical Results for Growing Businesses"
        description="Explore how Mauryan Technologies helps non-technical founders overcome technical roadblocks, increase conversion, and scale with confidence."
      />

      {/* Hero */}
      <section className="case-studies-hero">
        <div className="container container-narrow">
          <span className="eyebrow-badge">Delivered Proof</span>
          <h1 className="case-studies-hero-title">Proof, Not Promises.</h1>
          <p className="case-studies-hero-subtitle">
            Detailed breakdowns of how we diagnose technical bottlenecks, architect robust solutions, and deliver measurable business outcomes.
          </p>
        </div>
      </section>

      {/* Case Studies List */}
      <section className="section">
        <div className="container">
          <div className="case-studies-grid">
            {caseStudiesContent.map((cs) => (
              <article key={cs.slug} className="case-study-card">
                <div className="case-study-media">
                  <img
                    src={cs.heroImage}
                    alt={`${cs.client} platform architecture`}
                    className="case-study-img"
                    loading="lazy"
                  />
                  <div className="case-study-overlay-tag">
                    <span>{cs.solution}</span>
                  </div>
                </div>

                <div className="case-study-body">
                  <div className="case-study-meta">
                    <span className="case-study-client">{cs.client}</span>
                    <span className="case-study-industry">{cs.industry}</span>
                  </div>

                  <h2 className="case-study-title">
                    <Link to={`/case-studies/${cs.slug}`}>{cs.title}</Link>
                  </h2>

                  <p className="case-study-summary">{cs.summary}</p>

                  {/* Impact Stats */}
                  <div className="case-study-stats-row">
                    {cs.stats.map((stat, idx) => (
                      <div key={idx} className="case-stat-item">
                        <span className="case-stat-val">{stat.value}</span>
                        <span className="case-stat-lbl">{stat.label}</span>
                      </div>
                    ))}
                  </div>

                  <div className="case-study-cta-row">
                    <Link to={`/case-studies/${cs.slug}`} className="read-case-btn">
                      <span>Read Full Breakdown</span>
                      <ArrowRight size={15} />
                    </Link>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <FinalCTA />
    </>
  );
};
