import React from 'react';
import type { ProblemItem } from '../../types';
import { DevVelocityIcon, BrokenChainIcon, TeamBurdenIcon, ScaleLimitIcon } from '../common/Icons';
import './ProblemGrid.css';

interface ProblemGridProps {
  items: ProblemItem[];
  imageSrc?: string;
  className?: string;
}

const getProblemIcon = (id: string, index: number) => {
  switch (id) {
    case 'dev-velocity':
      return <DevVelocityIcon size={20} color="var(--color-primary)" />;
    case 'freelancers-ghosting':
      return <BrokenChainIcon size={20} color="var(--color-primary)" />;
    case 'managing-team':
      return <TeamBurdenIcon size={20} color="var(--color-primary)" />;
    case 'scaling-bottleneck':
      return <ScaleLimitIcon size={20} color="var(--color-primary)" />;
    default:
      if (index === 0) return <DevVelocityIcon size={20} color="var(--color-primary)" />;
      if (index === 1) return <BrokenChainIcon size={20} color="var(--color-primary)" />;
      if (index === 2) return <TeamBurdenIcon size={20} color="var(--color-primary)" />;
      return <ScaleLimitIcon size={20} color="var(--color-primary)" />;
  }
};

export const ProblemGrid: React.FC<ProblemGridProps> = ({
  items,
  imageSrc = '/illustrations/problems-visual.svg',
  className = ''
}) => {
  return (
    <div className={`wireframe-problems-split ${className}`}>
      {/* Left: Large Visual Container with Floating Glass Badge */}
      <div className="problems-visual-col">
        <div className="problems-image-frame">
          <img
            src={imageSrc}
            alt="Technical diagnostic audit and resolution overview"
            className="problems-main-img"
            loading="lazy"
          />
          <div className="problem-image-overlay" aria-hidden="true"></div>
          
          {/* Floating Glass Status Badge */}
          <div className="problem-floating-badge glass-panel">
            <span className="badge-pulse-indicator" aria-hidden="true"></span>
            <div className="floating-badge-text">
              <span className="badge-title">Diagnostic Audit</span>
              <span className="badge-sub">Founder-Direct Architecture</span>
            </div>
          </div>
        </div>
      </div>

      {/* Right: Stacked Problem Statements */}
      <div className="problems-list-col">
        {items.map((item, idx) => (
          <div key={item.id} className="problem-stacked-item">
            {/* Bespoke Minimal Line Icon Tile */}
            <div className="problem-icon-tile" aria-hidden="true">
              {getProblemIcon(item.id, idx)}
            </div>

            {/* Problem Text */}
            <div className="problem-text-content">
              <div className="problem-num-tag">{item.number} · {item.painPoint}</div>
              <h3 className="problem-headline-bold">{item.title}</h3>
              <p className="problem-subtext-muted">{item.description}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

