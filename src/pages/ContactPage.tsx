import React from 'react';
import { contactContent } from '../content/contact';
import { SectionHeader } from '../components/common/SectionHeader';
import { TrustBar } from '../components/common/TrustBar';
import { Button } from '../components/common/Button';
import { ContactForm } from '../components/forms/ContactForm';
import { SEO } from '../components/common/SEO';
import { GlobeIcon, ShieldCheckIcon } from '../components/common/Icons';
import './ContactPage.css';

export const ContactPage: React.FC = () => {
  const { hero, otherWays, trustBuilders, fastTrackCta } = contactContent;

  return (
    <>
      <SEO
        title="Contact — Direct Line to Senior Technical Leadership"
        description={hero.subheadline}
      />

      {/* Hero & Contact Form Grid */}
      <section className="contact-hero-section">
        <div className="container">
          <div className="contact-layout-grid">
            {/* Left Column: Heading & Direct Channels */}
            <div className="contact-info-col">
              <span className="eyebrow-badge">{hero.badge}</span>
              <h1 className="contact-hero-title">{hero.headline}</h1>
              <p className="contact-hero-subtitle">{hero.subheadline}</p>

              <div className="direct-channels-card">
                <h3 className="direct-channels-title">{otherWays.headline}</h3>

                <div className="channel-item">
                  <span className="channel-label">{otherWays.location.label}:</span>
                  <strong className="channel-val">{otherWays.location.value}</strong>
                </div>

                <div className="channel-item">
                  <span className="channel-label">{otherWays.phone.label}:</span>
                  <strong className="channel-val">{otherWays.phone.value}</strong>
                </div>

                <div className="channel-item">
                  <span className="channel-label">{otherWays.email.label}:</span>
                  <strong className="channel-val">{otherWays.email.value}</strong>
                </div>

                <div className="remote-working-callout">
                  <GlobeIcon size={18} color="var(--color-accent)" />
                  <p>{otherWays.remoteNote}</p>
                </div>
              </div>

              {/* Fast Track Questionnaire CTA */}
              <div className="fast-track-box">
                <div className="fast-track-header">
                  <ShieldCheckIcon size={20} color="var(--color-accent)" />
                  <h4 className="fast-track-title">{fastTrackCta.headline}</h4>
                </div>
                <p className="fast-track-copy">{fastTrackCta.supportingCopy}</p>
                <Button to={fastTrackCta.ctaHref} variant="dark" size="sm">
                  {fastTrackCta.ctaLabel}
                </Button>
              </div>
            </div>

            {/* Right Column: Interactive Contact Form */}
            <div className="contact-form-col">
              <ContactForm />
            </div>
          </div>
        </div>
      </section>

      {/* Trust Section */}
      <section className="section section-subtle">
        <div className="container">
          <SectionHeader
            badge="Trust Builders"
            title={trustBuilders.headline}
            align="center"
          />
          <TrustBar stats={trustBuilders.stats} />
        </div>
      </section>
    </>
  );
};
