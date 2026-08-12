import React from 'react';
import './SectionHeader.css';

interface SectionHeaderProps {
  badge?: string;
  title: string;
  description?: string;
  align?: 'left' | 'center';
  dark?: boolean;
  className?: string;
  isMainHeading?: boolean;
}

export const SectionHeader: React.FC<SectionHeaderProps> = ({
  badge,
  title,
  description,
  align = 'left',
  dark = false,
  className = '',
  isMainHeading = false
}) => {
  return (
    <div className={`section-header section-header-${align} ${dark ? 'dark' : ''} ${className}`}>
      {badge && <span className={`eyebrow-badge ${dark ? 'dark' : ''}`}>{badge}</span>}
      {isMainHeading ? (
        <h1 className="section-title">{title}</h1>
      ) : (
        <h2 className="section-title">{title}</h2>
      )}
      {description && <p className="section-description">{description}</p>}
    </div>
  );
};
