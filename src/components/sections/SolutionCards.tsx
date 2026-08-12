import React from 'react';
import { Link } from 'react-router-dom';
import type { SolutionItem } from '../../types';
import { ArrowRight, CheckIcon, WebsiteBrowserIcon, EcommerceCartIcon } from '../common/Icons';
import './SolutionCards.css';

interface SolutionCardsProps {
  items: SolutionItem[];
  className?: string;
}

export const SolutionCards: React.FC<SolutionCardsProps> = ({ items, className = '' }) => {
  return (
    <div className={`wireframe-solution-grid ${className}`}>
      {items.map((item) => {
        const isEcommerce = item.id.includes('ecommerce');

        return (
          <div key={item.id} className="solution-wireframe-card">
            <div className="card-content-top">
              {/* Solution Icon & Badge Header */}
              <div className="solution-card-header-row">
                <div className="solution-icon-badge" aria-hidden="true">
                  {isEcommerce ? (
                    <EcommerceCartIcon size={24} color="var(--color-primary)" />
                  ) : (
                    <WebsiteBrowserIcon size={24} color="var(--color-primary)" />
                  )}
                </div>
                <span className="solution-type-badge">{item.badge || item.title}</span>
              </div>

              <h3 className="solution-card-title">{item.title}</h3>
              <p className="solution-card-summary">{item.description}</p>

              <div className="solution-included-block">
                <h4 className="included-label">What's included:</h4>
                <ul className="included-checkbox-list">
                  {item.deliverables.map((del, idx) => (
                    <li key={idx} className="included-item">
                      <span className="checkbox-square-icon" aria-hidden="true">
                        <CheckIcon size={12} color="var(--color-primary-dark)" />
                      </span>
                      <span className="included-text">{del}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="card-link-bottom">
              <Link to={item.ctaHref} className="solution-explore-link">
                <span>{item.ctaLabel}</span>
                <span className="link-arrow-wrap">
                  <ArrowRight size={14} />
                </span>
              </Link>
            </div>
          </div>
        );
      })}
    </div>
  );
};

