import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from './Icons';
import './Button.css';

interface ButtonProps {
  children: React.ReactNode;
  to?: string;
  href?: string;
  variant?: 'primary' | 'secondary' | 'outline' | 'dark' | 'ghost';
  size?: 'sm' | 'md' | 'lg';
  showArrow?: boolean;
  type?: 'button' | 'submit' | 'reset';
  disabled?: boolean;
  onClick?: () => void;
  className?: string;
  ariaLabel?: string;
}

export const Button: React.FC<ButtonProps> = ({
  children,
  to,
  href,
  variant = 'primary',
  size = 'md',
  showArrow = true,
  type = 'button',
  disabled = false,
  onClick,
  className = '',
  ariaLabel
}) => {
  const classes = `btn btn-${variant} btn-${size} ${className} ${disabled ? 'disabled' : ''}`;

  const content = (
    <>
      <span className="btn-text">{children}</span>
      {showArrow && (
        <span className="btn-arrow" aria-hidden="true">
          <ArrowRight size={size === 'sm' ? 14 : size === 'lg' ? 20 : 16} />
        </span>
      )}
    </>
  );

  if (to) {
    return (
      <Link to={to} className={classes} aria-label={ariaLabel} onClick={onClick}>
        {content}
      </Link>
    );
  }

  if (href) {
    return (
      <a href={href} className={classes} aria-label={ariaLabel} onClick={onClick}>
        {content}
      </a>
    );
  }

  return (
    <button
      type={type}
      className={classes}
      disabled={disabled}
      onClick={onClick}
      aria-label={ariaLabel}
    >
      {content}
    </button>
  );
};
