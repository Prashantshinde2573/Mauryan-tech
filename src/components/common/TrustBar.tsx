import React from 'react';
import type { TrustStat } from '../../types';
import './TrustBar.css';

interface TrustBarProps {
  stats: TrustStat[];
  className?: string;
}

export const TrustBar: React.FC<TrustBarProps> = ({ stats, className = '' }) => {
  return (
    <div className={`wireframe-trust-bar ${className}`}>
      <div className="container">
        <div className="trust-bar-3cols">
          {stats.map((stat, index) => {
            const isLongText = stat.value && stat.value.length > 5;
            return (
              <div key={index} className="trust-stat-col">
                <span className={`stat-giant-num ${isLongText ? 'stat-text-val' : ''}`}>
                  {stat.value}
                </span>
                <div className="stat-meta-box">
                  <span className="stat-label-bold">{stat.label}</span>
                  {stat.description && <p className="stat-desc-text">{stat.description}</p>}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};
