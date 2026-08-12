import React from 'react';
import { useParams, Link, Navigate } from 'react-router-dom';
import { caseStudiesContent } from '../content/caseStudies';
import { SEO } from '../components/common/SEO';
import { CheckIcon } from '../components/common/Icons';
import { FinalCTA } from '../components/sections/FinalCTA';
import './CaseStudies.css';

export const CaseStudyDetailPage: React.FC = () => {
  const { slug } = useParams<{ slug: string }>();
  const caseStudy = caseStudiesContent.find((item) => item.slug === slug);

  if (!caseStudy) {
    return <Navigate to="/case-studies" replace />;
  }

  return (
    <>
      <SEO
        title={`${caseStudy.client} Case Study — ${caseStudy.solution}`}
        description={caseStudy.summary}
      />

      {/* Case Study Header */}
      <section className="cs-detail-hero">
        <div className="container container-narrow">
          <Link to="/case-studies" className="back-link">
            ← Back to All Case Studies
          </Link>

          <div className="cs-meta-badges">
            <span className="eyebrow-badge">{caseStudy.solution}</span>
            <span className="cs-industry-badge">{caseStudy.industry}</span>
          </div>

          <h1 className="cs-detail-title">{caseStudy.title}</h1>
          <p className="cs-detail-summary">{caseStudy.summary}</p>
        </div>
      </section>

      {/* Project Hero Graphic */}
      <section className="cs-image-section">
        <div className="container container-narrow">
          <div className="cs-image-card">
            <img
              src={caseStudy.heroImage}
              alt={`${caseStudy.client} project mockup`}
              className="cs-main-img"
            />
          </div>
        </div>
      </section>

      {/* Metrics Row */}
      <section className="cs-stats-section">
        <div className="container container-narrow">
          <div className="cs-stats-bar">
            {caseStudy.stats.map((stat, idx) => (
              <div key={idx} className="cs-bar-stat">
                <span className="cs-bar-val">{stat.value}</span>
                <span className="cs-bar-lbl">{stat.label}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Breakdown: Challenge, Approach, Outcome */}
      <section className="section">
        <div className="container container-narrow">
          <div className="cs-breakdown-body">
            {/* The Challenge */}
            <div className="cs-pillar-section">
              <span className="eyebrow-badge">The Problem</span>
              <h2 className="cs-section-heading">The Challenge</h2>
              <ul className="cs-bullet-list">
                {caseStudy.challenge.map((c, idx) => (
                  <li key={idx} className="cs-bullet-item">
                    <span className="bullet-indicator" aria-hidden="true">✕</span>
                    <span>{c}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* The Approach */}
            <div className="cs-pillar-section">
              <span className="eyebrow-badge">Our Solution</span>
              <h2 className="cs-section-heading">Technical Approach &amp; Execution</h2>
              <ul className="cs-bullet-list">
                {caseStudy.approach.map((a, idx) => (
                  <li key={idx} className="cs-bullet-item">
                    <span className="bullet-check" aria-hidden="true">
                      <CheckIcon size={14} />
                    </span>
                    <span>{a}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* The Outcome */}
            <div className="cs-pillar-section">
              <span className="eyebrow-badge">Measurable Impact</span>
              <h2 className="cs-section-heading">Commercial &amp; Technical Results</h2>
              <ul className="cs-bullet-list">
                {caseStudy.outcome.map((o, idx) => (
                  <li key={idx} className="cs-bullet-item">
                    <span className="bullet-check" aria-hidden="true">
                      <CheckIcon size={14} />
                    </span>
                    <span>{o}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Testimonial Quote */}
            {caseStudy.testimonial && (
              <div className="cs-testimonial-callout">
                <blockquote className="cs-quote-text">
                  "{caseStudy.testimonial.quote}"
                </blockquote>
                <div className="cs-quote-author-info">
                  <strong>{caseStudy.testimonial.author}</strong>
                  <span>{caseStudy.testimonial.role}</span>
                </div>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <FinalCTA
        title="Want Similar Technical Results?"
        subtitle="Let's review your current architecture and determine if we're the right technical partner for your business."
      />
    </>
  );
};
