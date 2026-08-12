import React from 'react';
import { useParams, Link, Navigate } from 'react-router-dom';
import { legalDocuments } from '../content/legal';
import { SEO } from '../components/common/SEO';
import { ShieldCheckIcon } from '../components/common/Icons';
import './LegalPage.css';

export const LegalPage: React.FC = () => {
  const { docType = 'privacy-policy' } = useParams<{ docType: string }>();
  const doc = legalDocuments[docType];

  if (!doc) {
    return <Navigate to="/legal/privacy-policy" replace />;
  }

  const legalNav = [
    { slug: 'privacy-policy', label: 'Privacy Policy' },
    { slug: 'cookie-policy', label: 'Cookie Policy' },
    { slug: 'disclaimer', label: 'Disclaimer' },
    { slug: 'terms', label: 'Terms & Conditions' }
  ];

  return (
    <>
      <SEO
        title={`${doc.title} — Legal & Policies`}
        description={`Legal information and policy guidelines for Mauryan Technologies — ${doc.title}`}
      />

      {/* Header */}
      <section className="legal-hero">
        <div className="container container-narrow">
          <span className="eyebrow-badge">Compliance &amp; Governance</span>
          <h1 className="legal-hero-title">{doc.title}</h1>
          <div className="legal-meta-row">
            <span>Last Updated: {doc.lastUpdated}</span>
            <span>·</span>
            <span>Mauryan Technologies</span>
          </div>
        </div>
      </section>

      {/* Legal Content Layout */}
      <section className="section">
        <div className="container container-narrow">
          <div className="legal-layout">
            {/* Quick Navigation Tabs */}
            <nav className="legal-nav-tabs" aria-label="Legal Documents Navigation">
              {legalNav.map((item) => (
                <Link
                  key={item.slug}
                  to={`/legal/${item.slug}`}
                  className={`legal-tab-link ${docType === item.slug ? 'is-active' : ''}`}
                >
                  {item.label}
                </Link>
              ))}
            </nav>

            {/* Template Notice Alert Box */}
            <div className="legal-notice-box" role="note">
              <ShieldCheckIcon size={20} color="#D97706" />
              <p>{doc.notice}</p>
            </div>

            {/* Document Body Sections */}
            <div className="legal-document-body">
              {doc.sections.map((section, idx) => (
                <div key={idx} className="legal-section-block">
                  <h2 className="legal-section-heading">{section.heading}</h2>
                  {section.paragraphs.map((p, pIdx) => (
                    <p key={pIdx} className="legal-paragraph">{p}</p>
                  ))}

                  {section.list && (
                    <ul className="legal-bullet-list">
                      {section.list.map((li, lIdx) => (
                        <li key={lIdx}>{li}</li>
                      ))}
                    </ul>
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </>
  );
};
