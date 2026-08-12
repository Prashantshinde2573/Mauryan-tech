import React from 'react';
import type { DifferentiatorItem } from '../../types';
import './DifferentiatorGrid.css';

interface DifferentiatorItemWithImage extends DifferentiatorItem {
  image?: string;
}

interface DifferentiatorGridProps {
  items: DifferentiatorItemWithImage[];
  className?: string;
}

const defaultDiffImages = [
  '/illustrations/diff-founder.svg',
  '/illustrations/diff-lean.svg',
  '/illustrations/diff-advice.svg'
];

const diffBadges = [
  { label: 'Founder-Led', sub: '10+ Years Experience' },
  { label: 'Lean & Disciplined', sub: 'In-House Core Team' },
  { label: 'Strategy First', sub: 'Advice, Not Assumptions' }
];

export const DifferentiatorGrid: React.FC<DifferentiatorGridProps> = ({
  items,
  className = ''
}) => {
  return (
    <div className={`wireframe-diff-zigzag ${className}`}>
      {items.map((item, index) => {
        const isImageLeft = index % 2 === 0;
        const imgSrc = item.image || defaultDiffImages[index % defaultDiffImages.length];
        const badge = diffBadges[index % diffBadges.length];

        return (
          <div
            key={item.number}
            className={`diff-zigzag-row ${isImageLeft ? 'image-left' : 'image-right'}`}
          >
            {/* Image Column with Floating Glass Badge */}
            <div className="diff-image-col">
              <div className="diff-image-frame">
                <img
                  src={imgSrc}
                  alt={item.title}
                  className="diff-row-img"
                  loading="lazy"
                />
                <div className="diff-image-overlay" aria-hidden="true"></div>

                {/* Floating Glass Badge Overlay */}
                <div className="diff-floating-glass-badge glass-panel">
                  <span className="diff-badge-dot" aria-hidden="true"></span>
                  <div className="diff-badge-text-box">
                    <span className="diff-badge-main">{badge.label}</span>
                    <span className="diff-badge-sub">{badge.sub}</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Text Column */}
            <div className="diff-text-col">
              <div className="diff-num-pill">{item.number}</div>
              <h3 className="diff-row-title">{item.title}</h3>
              <p className="diff-row-body">{item.description}</p>
            </div>
          </div>
        );
      })}
    </div>
  );
};

