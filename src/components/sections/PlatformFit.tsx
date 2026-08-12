import React, { useState } from 'react';
import type { PlatformComparison } from '../../types';
import { CheckIcon } from '../common/Icons';
import './PlatformFit.css';

interface PlatformFitProps {
  platforms: PlatformComparison[];
  className?: string;
}

export const PlatformFit: React.FC<PlatformFitProps> = ({ platforms, className = '' }) => {
  const [selectedId, setSelectedId] = useState<'shopify' | 'woocommerce'>('shopify');

  return (
    <div className={`platform-fit-wrapper ${className}`}>
      {/* Platform Switcher Bar */}
      <div className="platform-tabs" role="tablist" aria-label="Select Ecommerce Platform">
        {platforms.map((p) => {
          const isSelected = selectedId === p.id;
          return (
            <button
              key={p.id}
              type="button"
              role="tab"
              aria-selected={isSelected}
              className={`platform-tab-btn ${isSelected ? 'is-active' : ''}`}
              onClick={() => setSelectedId(p.id)}
            >
              <span className="platform-tab-name">{p.name}</span>
              <span className="platform-tab-badge">{p.badge}</span>
            </button>
          );
        })}
      </div>

      {/* Comparison Grid */}
      <div className="platform-detail-grid">
        {platforms.map((p) => {
          const isHighlighted = selectedId === p.id;

          return (
            <div
              key={p.id}
              className={`platform-card ${isHighlighted ? 'is-highlighted' : ''}`}
              onClick={() => setSelectedId(p.id)}
            >
              <div className="platform-card-header">
                <div className="platform-title-row">
                  <h3 className="platform-name">{p.name}</h3>
                  <span className="platform-badge">{p.badge}</span>
                </div>
                <p className="platform-tagline">{p.tagline}</p>
                <p className="platform-summary">{p.summary}</p>
              </div>

              <div className="platform-section-block">
                <h4 className="platform-subheading">Best Choice When:</h4>
                <ul className="platform-check-list">
                  {p.bestFor.map((item, idx) => (
                    <li key={idx} className="platform-check-item">
                      <span className="check-icon-wrap" aria-hidden="true">
                        <CheckIcon size={14} />
                      </span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="platform-pros-block">
                <h4 className="platform-subheading">Key Strengths:</h4>
                <ul className="platform-bullet-list">
                  {p.pros.map((pro, idx) => (
                    <li key={idx}>{pro}</li>
                  ))}
                </ul>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
