import React from 'react';
import { questionnaireContent } from '../content/questionnaire';
import { SectionHeader } from '../components/common/SectionHeader';
import { TrustBar } from '../components/common/TrustBar';
import { QuestionnaireForm } from '../components/forms/QuestionnaireForm';
import { SEO } from '../components/common/SEO';
import { Button } from '../components/common/Button';
import './QuestionnairePage.css';

export const QuestionnairePage: React.FC = () => {
  const { hero, afterSubmission, trustSection } = questionnaireContent;

  const scrollToForm = () => {
    const el = document.getElementById('questionnaire-anchor');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <>
      <SEO
        title="See If We're a Fit — Project Assessment Questionnaire"
        description={hero.subheading}
      />

      {/* Hero Section */}
      <section className="questionnaire-hero">
        <div className="container container-narrow">
          <span className="eyebrow-badge">{hero.badge}</span>
          <h1 className="questionnaire-hero-title">{hero.headline}</h1>
          <p className="questionnaire-hero-subtitle">{hero.subheading}</p>
        </div>
      </section>

      {/* Main Interactive Questionnaire Form */}
      <section className="section" style={{ paddingTop: 0 }}>
        <div className="container">
          <QuestionnaireForm />
        </div>
      </section>

      {/* Here's What Happens Next (4 Steps) */}
      <section className="section section-subtle">
        <div className="container">
          <SectionHeader
            badge={afterSubmission.badge}
            title={afterSubmission.headline}
            align="center"
          />

          <div className="next-steps-grid">
            {afterSubmission.steps.map((item) => (
              <div key={item.step} className="next-step-card">
                <span className="step-count-badge">Step 0{item.step}</span>
                <h3 className="next-step-title">{item.title}</h3>
                <p className="next-step-desc">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Reassurance Trust Section */}
      <section className="section questionnaire-reassurance">
        <div className="container">
          <SectionHeader
            badge="Trust Builders"
            title={trustSection.headline}
            description={trustSection.reassurance}
            align="center"
          />

          <TrustBar stats={trustSection.stats} />

          <div className="reassurance-cta-wrap">
            <Button
              type="button"
              variant="primary"
              size="lg"
              onClick={scrollToForm}
            >
              {trustSection.ctaLabel}
            </Button>
          </div>
        </div>
      </section>
    </>
  );
};
