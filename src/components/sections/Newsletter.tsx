import React, { useState } from 'react';
import { homeContent } from '../../content/home';
import { CheckIcon, ArrowRight } from '../common/Icons';
import './Newsletter.css';

interface NewsletterProps {
  dark?: boolean;
  className?: string;
}

export const Newsletter: React.FC<NewsletterProps> = ({ dark = true, className = '' }) => {
  const { newsletter } = homeContent;
  const [email, setEmail] = useState('');
  const [status, setStatus] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle');
  const [errorMessage, setErrorMessage] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage('');

    if (!email || !email.includes('@') || !email.includes('.')) {
      setStatus('error');
      setErrorMessage('Please enter a valid email address.');
      return;
    }

    setStatus('submitting');
    // Simulated smooth subscription with local feedback
    setTimeout(() => {
      setStatus('success');
      setEmail('');
    }, 600);
  };

  return (
    <div className={`newsletter-component ${dark ? 'newsletter-dark' : ''} ${className}`}>
      <div className="newsletter-text-block">
        <h3 className="newsletter-title">{newsletter.headline}</h3>
        <p className="newsletter-subtitle">{newsletter.subheadline}</p>
      </div>

      <div className="newsletter-action-block">
        {status === 'success' ? (
          <div className="newsletter-success-box" role="status" aria-live="polite">
            <span className="newsletter-success-icon" aria-hidden="true">
              <CheckIcon size={18} />
            </span>
            <p className="newsletter-success-text">{newsletter.successMessage}</p>
          </div>
        ) : (
          <form className="newsletter-form" onSubmit={handleSubmit} noValidate>
            <div className="newsletter-input-wrap">
              <label htmlFor="newsletter-email" className="sr-only">
                {newsletter.placeholder}
              </label>
              <input
                id="newsletter-email"
                type="email"
                className={`newsletter-input ${status === 'error' ? 'input-error' : ''}`}
                placeholder={newsletter.placeholder}
                value={email}
                onChange={(e) => {
                  setEmail(e.target.value);
                  if (status === 'error') setStatus('idle');
                }}
                disabled={status === 'submitting'}
                aria-required="true"
                aria-describedby={status === 'error' ? 'newsletter-error' : undefined}
              />
              <button
                type="submit"
                className="newsletter-submit-btn"
                disabled={status === 'submitting'}
                aria-label="Subscribe to newsletter"
              >
                <span>{status === 'submitting' ? 'Subscribing...' : newsletter.buttonText}</span>
                <ArrowRight size={15} />
              </button>
            </div>

            {status === 'error' && (
              <p id="newsletter-error" className="newsletter-error-msg" role="alert">
                {errorMessage}
              </p>
            )}

            <p className="newsletter-microcopy">{newsletter.microcopy}</p>
          </form>
        )}
      </div>
    </div>
  );
};
