import React from 'react';
import { homeContent } from '../../content/home';
import { Button } from '../common/Button';
import './FinalCTA.css';

interface FinalCTAProps {
  title?: string;
  headline?: string;
  subtitle?: string;
  supportingText?: string;
  primaryCtaLabel?: string;
  primaryCtaHref?: string;
  secondaryCtaLabel?: string;
  secondaryCtaHref?: string;
  className?: string;
}

export const FinalCTA: React.FC<FinalCTAProps> = ({
  title,
  headline,
  subtitle,
  supportingText,
  primaryCtaLabel,
  primaryCtaHref,
  secondaryCtaLabel,
  secondaryCtaHref,
  className = ''
}) => {
  const { finalCta } = homeContent;

  const displayTitle = headline || title || finalCta.headline;
  const displaySubtitle = supportingText || subtitle || finalCta.supportingText;
  const primLabel = primaryCtaLabel || finalCta.primaryCta.label;
  const primHref = primaryCtaHref || finalCta.primaryCta.href;
  const secLabel = secondaryCtaLabel || "Email Us Directly";
  const secHref = secondaryCtaHref || "/contact";

  return (
    <section className={`wireframe-final-cta-section ${className}`}>
      {/* Subtle Ambient Radial Glow */}
      <div className="final-cta-ambient-glow" aria-hidden="true"></div>

      <div className="container final-cta-container-rel">
        <div className="final-cta-minimal-wrap">
          <span className="eyebrow-badge">Next Step</span>
          <h2 className="final-cta-clean-title">{displayTitle}</h2>
          <p className="final-cta-clean-subtitle">{displaySubtitle}</p>

          <div className="final-cta-button-row">
            <Button
              to={primHref}
              variant="primary"
              size="lg"
              showArrow={false}
              className="final-cta-btn-primary"
            >
              {primLabel}
            </Button>

            <Button
              to={secHref}
              variant="secondary"
              size="lg"
              showArrow={false}
              className="final-cta-btn-secondary"
            >
              {secLabel}
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
};

