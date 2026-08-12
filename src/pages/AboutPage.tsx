import React from 'react';
import { aboutContent } from '../content/about';
import { SectionHeader } from '../components/common/SectionHeader';
import { FinalCTA } from '../components/sections/FinalCTA';
import { SEO } from '../components/common/SEO';
import { ShieldCheckIcon, CheckIcon } from '../components/common/Icons';
import './AboutPage.css';

export const AboutPage: React.FC = () => {
  const { hero, story, founder, problemSeen, whereWeAreToday, future, location } = aboutContent;

  return (
    <>
      <SEO
        title="About Us — Founder Story & Technical Philosophy"
        description={hero.subheadline}
      />

      {/* Hero */}
      <section className="about-hero-section">
        <div className="container container-narrow">
          <span className="eyebrow-badge">{hero.badge}</span>
          <h1 className="about-hero-title">{hero.headline}</h1>
          <p className="about-hero-subtitle">{hero.subheadline}</p>
        </div>
      </section>

      {/* Story Narrative */}
      <section className="section">
        <div className="container container-narrow">
          <div className="editorial-narrative">
            <span className="eyebrow-badge">{story.badge}</span>
            {story.paragraphs.map((p, idx) => (
              <p key={idx} className="editorial-p">{p}</p>
            ))}
          </div>
        </div>
      </section>

      {/* Visual Statement Callout */}
      <section className="statement-callout-section">
        <div className="container container-narrow">
          <blockquote className="statement-quote-box">
            <p className="statement-quote-text">"{location.quote}"</p>
            <cite className="statement-quote-author">— The Mauryan Technologies Operating Principle</cite>
          </blockquote>
        </div>
      </section>

      {/* Founder Section */}
      <section className="section section-subtle" id="founder">
        <div className="container">
          <div className="founder-card-grid">
            <div className="founder-avatar-col">
              <img
                src="/portfolio/mukesh-maurya.svg"
                alt="Mukesh Maurya - Founder of Mauryan Technologies"
                className="founder-portrait-img"
              />
              <div className="founder-contact-meta">
                <span className="founder-name-lbl">{founder.name}</span>
                <span className="founder-title-lbl">{founder.role}</span>
              </div>
            </div>

            <div className="founder-bio-col">
              <span className="eyebrow-badge">{founder.badge}</span>
              <h2 className="founder-section-title">{founder.headline}</h2>

              <div className="founder-paragraphs">
                {founder.bio.map((para, idx) => (
                  <p key={idx}>{para}</p>
                ))}
              </div>

              <div className="founder-skills-wrap">
                <h3 className="skills-heading">Technical Capabilities:</h3>
                <ul className="skills-list">
                  {founder.skills.map((skill, idx) => (
                    <li key={idx} className="skill-item">
                      <CheckIcon size={14} color="var(--color-accent)" />
                      <span>{skill}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* The Problem We Kept Seeing */}
      <section className="section">
        <div className="container container-narrow">
          <SectionHeader
            badge={problemSeen.badge}
            title={problemSeen.headline}
            align="left"
          />
          <div className="editorial-narrative">
            {problemSeen.paragraphs.map((p, idx) => (
              <p key={idx} className="editorial-p">{p}</p>
            ))}
          </div>
        </div>
      </section>

      {/* Where We Are Today */}
      <section className="section section-subtle">
        <div className="container">
          <SectionHeader
            badge={whereWeAreToday.badge}
            title={whereWeAreToday.headline}
            align="center"
          />

          <div className="container-narrow about-today-text" style={{ marginBottom: 'var(--space-10)' }}>
            {whereWeAreToday.paragraphs.map((p, idx) => (
              <p key={idx} className="editorial-p" style={{ textAlign: 'center' }}>{p}</p>
            ))}
          </div>

          <div className="stats-metric-grid">
            {whereWeAreToday.stats.map((stat, idx) => (
              <div key={idx} className="metric-stat-card">
                <span className="metric-big-val">{stat.value}</span>
                <span className="metric-sub-lbl">{stat.label}</span>
                {stat.description && <p className="metric-desc-text">{stat.description}</p>}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Future & Location */}
      <section className="section">
        <div className="container container-narrow">
          <div className="about-future-location-grid">
            <div className="future-card">
              <span className="eyebrow-badge">{future.badge}</span>
              <h3 className="about-card-title">{future.headline}</h3>
              {future.paragraphs.map((p, idx) => (
                <p key={idx} className="editorial-p" style={{ fontSize: 'var(--text-base)' }}>{p}</p>
              ))}
            </div>

            <div className="location-card">
              <span className="eyebrow-badge">{location.badge}</span>
              <h3 className="about-card-title">{location.headline}</h3>
              {location.paragraphs.map((p, idx) => (
                <p key={idx} className="editorial-p" style={{ fontSize: 'var(--text-base)' }}>{p}</p>
              ))}
              <div className="location-detail-box">
                <ShieldCheckIcon size={20} color="var(--color-accent)" />
                <strong>{location.locationDetail}</strong>
              </div>
              <p className="remote-text-expl">{location.remoteNote}</p>
            </div>
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <FinalCTA
        headline={aboutContent.finalCta.headline}
        supportingText={aboutContent.finalCta.supportingText}
        primaryCtaLabel={aboutContent.finalCta.primaryCta.label}
        primaryCtaHref={aboutContent.finalCta.primaryCta.href}
        secondaryCtaLabel={aboutContent.finalCta.secondaryCta.label}
        secondaryCtaHref={aboutContent.finalCta.secondaryCta.href}
      />
    </>
  );
};
