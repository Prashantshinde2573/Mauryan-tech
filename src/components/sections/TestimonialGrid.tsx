import React, { useState } from 'react';
import type { Testimonial } from '../../types';
import { QuoteIcon } from '../common/Icons';
import './TestimonialGrid.css';

interface TestimonialGridProps {
  testimonials: Testimonial[];
  className?: string;
}

export const TestimonialGrid: React.FC<TestimonialGridProps> = ({ testimonials, className = '' }) => {
  const [currentIndex, setCurrentIndex] = useState(0);

  const handlePrev = () => {
    setCurrentIndex((prev) => (prev === 0 ? testimonials.length - 1 : prev - 1));
  };

  const handleNext = () => {
    setCurrentIndex((prev) => (prev === testimonials.length - 1 ? 0 : prev + 1));
  };

  const current = testimonials[currentIndex] || testimonials[0];

  return (
    <div className={`wireframe-testimonial-carousel ${className}`}>
      <div className="carousel-interactive-row">
        {/* Left Arrow Button */}
        <button
          type="button"
          className="carousel-arrow-btn prev-btn"
          onClick={handlePrev}
          aria-label="Previous testimonial"
        >
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
            <polyline points="15 18 9 12 15 6"></polyline>
          </svg>
        </button>

        {/* Large Centered Testimonial Glass Card */}
        <div className="carousel-center-card glass-panel" key={current.id}>
          <div className="carousel-quote-header">
            <QuoteIcon size={36} color="var(--color-primary)" className="quote-mark-svg" />
            {current.platformTag && (
              <span className="testimonial-platform-tag">{current.platformTag}</span>
            )}
          </div>

          <blockquote className="carousel-quote-text">
            "{current.quote}"
          </blockquote>

          <div className="carousel-author-box">
            <div className="author-square-avatar" aria-hidden="true">
              <span>{current.avatarText || current.author.charAt(0)}</span>
            </div>
            <div className="author-details">
              <span className="author-name-bold">{current.author}</span>
              <span className="author-role-company">
                {current.role} · {current.company}
              </span>
            </div>
          </div>
        </div>

        {/* Right Arrow Button */}
        <button
          type="button"
          className="carousel-arrow-btn next-btn"
          onClick={handleNext}
          aria-label="Next testimonial"
        >
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
            <polyline points="9 18 15 12 9 6"></polyline>
          </svg>
        </button>
      </div>

      {/* Pagination Dots */}
      <div className="carousel-pagination-dots" role="tablist" aria-label="Testimonial slides">
        {testimonials.map((_, idx) => (
          <button
            key={idx}
            type="button"
            role="tab"
            aria-selected={currentIndex === idx}
            className={`carousel-dot ${currentIndex === idx ? 'is-active' : ''}`}
            onClick={() => setCurrentIndex(idx)}
            aria-label={`Go to testimonial ${idx + 1}`}
          />
        ))}
      </div>
    </div>
  );
};

