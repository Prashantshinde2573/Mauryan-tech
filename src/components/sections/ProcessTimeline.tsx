import React from 'react';
import type { ProcessStep } from '../../types';
import './ProcessTimeline.css';

interface ProcessStepWithImage extends ProcessStep {
  image?: string;
}

interface ProcessTimelineProps {
  steps: ProcessStepWithImage[];
  className?: string;
}

const defaultStepImages = [
  '/illustrations/process-discovery.svg',
  '/illustrations/process-design.svg',
  '/illustrations/process-development.svg',
  '/illustrations/process-launch.svg',
  '/illustrations/process-support.svg',
  '/illustrations/process-development.svg',
  '/illustrations/process-support.svg'
];

export const ProcessTimeline: React.FC<ProcessTimelineProps> = ({ steps, className = '' }) => {
  return (
    <div className={`wireframe-process-container ${className}`}>
      {/* Desktop & Tablet Central Line Timeline */}
      <div className="process-vertical-spine-layout">
        <div className="spine-vertical-line" aria-hidden="true"></div>

        {steps.map((step, idx) => {
          const isContentLeft = idx % 2 === 0;
          const imgSrc = step.image || defaultStepImages[idx % defaultStepImages.length];

          return (
            <div key={step.step} className={`process-alternating-row ${isContentLeft ? 'content-left' : 'content-right'}`}>
              {/* Left Side Container */}
              <div className="process-side left-side">
                {isContentLeft ? (
                  <div className="process-text-block">
                    <div className="process-step-eyebrow">Phase {step.step} · {step.phase}</div>
                    <h3 className="process-step-title">{step.title}</h3>
                    <p className="process-step-desc">{step.description}</p>
                    {step.deliverable && (
                      <div className="process-deliverable-tag">
                        <span className="del-dot"></span>
                        <span>{step.deliverable}</span>
                      </div>
                    )}
                  </div>
                ) : (
                  <div className="process-image-frame">
                    <img src={imgSrc} alt={`${step.title} process visualization`} className="process-img" loading="lazy" />
                    <div className="process-frame-overlay" aria-hidden="true"></div>
                  </div>
                )}
              </div>

              {/* Center Step Marker Pill */}
              <div className="process-center-marker">
                <div className="step-badge-pill">
                  <span className="step-badge-dot"></span>
                  <span>Step {step.step}</span>
                </div>
              </div>

              {/* Right Side Container */}
              <div className="process-side right-side">
                {isContentLeft ? (
                  <div className="process-image-frame">
                    <img src={imgSrc} alt={`${step.title} process visualization`} className="process-img" loading="lazy" />
                    <div className="process-frame-overlay" aria-hidden="true"></div>
                  </div>
                ) : (
                  <div className="process-text-block">
                    <div className="process-step-eyebrow">Phase {step.step} · {step.phase}</div>
                    <h3 className="process-step-title">{step.title}</h3>
                    <p className="process-step-desc">{step.description}</p>
                    {step.deliverable && (
                      <div className="process-deliverable-tag">
                        <span className="del-dot"></span>
                        <span>{step.deliverable}</span>
                      </div>
                    )}
                  </div>
                )}
              </div>
            </div>
          );
        })}
      </div>

      {/* Mobile Stacked Process Timeline */}
      <div className="process-mobile-timeline">
        {steps.map((step, idx) => {
          const imgSrc = step.image || defaultStepImages[idx % defaultStepImages.length];

          return (
            <div key={step.step} className="mobile-step-card">
              <div className="mobile-step-top">
                <span className="mobile-step-badge">Step {step.step}</span>
                <h3 className="mobile-step-heading">{step.title}</h3>
              </div>

              <div className="mobile-process-image-frame">
                <img src={imgSrc} alt={`${step.title} stage`} className="mobile-process-img" loading="lazy" />
              </div>

              <p className="mobile-step-body">{step.description}</p>
              {step.deliverable && (
                <div className="process-deliverable-tag">
                  <span className="del-dot"></span>
                  <span>{step.deliverable}</span>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
};

