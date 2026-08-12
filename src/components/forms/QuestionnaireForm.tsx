import React, { useState } from 'react';
import { questionnaireContent } from '../../content/questionnaire';
import { Button } from '../common/Button';
import { CheckIcon } from '../common/Icons';
import './QuestionnaireForm.css';

export const QuestionnaireForm: React.FC = () => {
  const { steps } = questionnaireContent;
  const [currentStepIdx, setCurrentStepIdx] = useState(0);
  const [answers, setAnswers] = useState<Record<string, string>>({
    solutionType: 'business-website',
    currentSetup: 'starting-fresh',
    existingUrl: '',
    timeline: 'quarter',
    primaryObstacle: '',
    fullName: '',
    workEmail: '',
    companyName: '',
    phone: ''
  });

  const [stepErrors, setStepErrors] = useState<Record<string, string>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const currentStep = steps[currentStepIdx];
  const isLastStep = currentStepIdx === steps.length - 1;

  const handleSelectOption = (fieldName: string, value: string) => {
    setAnswers((prev) => ({ ...prev, [fieldName]: value }));
    if (stepErrors[fieldName]) {
      setStepErrors((prev) => {
        const next = { ...prev };
        delete next[fieldName];
        return next;
      });
    }
  };

  const handleTextChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setAnswers((prev) => ({ ...prev, [name]: value }));
    if (stepErrors[name]) {
      setStepErrors((prev) => {
        const next = { ...prev };
        delete next[name];
        return next;
      });
    }
  };

  const validateCurrentStep = () => {
    const errors: Record<string, string> = {};
    currentStep.fields.forEach((field) => {
      if (field.required) {
        const val = answers[field.name]?.trim();
        if (!val) {
          errors[field.name] = `${field.label} is required.`;
        } else if (field.type === 'email' && !val.includes('@')) {
          errors[field.name] = 'Please enter a valid email address.';
        }
      }
    });
    return errors;
  };

  const handleNext = () => {
    const errors = validateCurrentStep();
    if (Object.keys(errors).length > 0) {
      setStepErrors(errors);
      return;
    }

    if (isLastStep) {
      setIsSubmitting(true);
      setTimeout(() => {
        setIsSubmitting(false);
        setIsSubmitted(true);
      }, 800);
    } else {
      setCurrentStepIdx((prev) => prev + 1);
    }
  };

  const handleBack = () => {
    if (currentStepIdx > 0) {
      setCurrentStepIdx((prev) => prev - 1);
    }
  };

  if (isSubmitted) {
    return (
      <div id="questionnaire-anchor" className="questionnaire-card submission-success-card" role="status" aria-live="polite">
        <div className="success-badge-icon">
          <CheckIcon size={32} />
        </div>
        <h3 className="success-heading">Fit Assessment Received</h3>
        <p className="success-subheading">
          Thank you for taking the time to share your business context. Mukesh Maurya will personally review your answers and reply to <strong>{answers.workEmail}</strong> within [X] business days.
        </p>

        <div className="submission-summary-box">
          <h4>Your Submission Summary</h4>
          <div className="summary-row">
            <span className="summary-label">Solution Interest:</span>
            <span className="summary-value">{answers.solutionType.replace('-', ' ')}</span>
          </div>
          <div className="summary-row">
            <span className="summary-label">Current Stage:</span>
            <span className="summary-value">{answers.currentSetup.replace('-', ' ')}</span>
          </div>
          <div className="summary-row">
            <span className="summary-label">Target Timeline:</span>
            <span className="summary-value">{answers.timeline}</span>
          </div>
        </div>

        <button
          type="button"
          className="restart-btn"
          onClick={() => {
            setIsSubmitted(false);
            setCurrentStepIdx(0);
          }}
        >
          Submit Another Assessment
        </button>
      </div>
    );
  }

  return (
    <div id="questionnaire-anchor" className="questionnaire-card">
      {/* Step Progress Bar */}
      <div className="questionnaire-progress">
        <div className="progress-meta">
          <span className="progress-step-text">
            Step {currentStepIdx + 1} of {steps.length}
          </span>
          <span className="progress-percentage">
            {Math.round(((currentStepIdx + 1) / steps.length) * 100)}% Completed
          </span>
        </div>
        <div className="progress-bar-track">
          <div
            className="progress-bar-fill"
            style={{ width: `${((currentStepIdx + 1) / steps.length) * 100}%` }}
          ></div>
        </div>
      </div>

      {/* Step Title */}
      <div className="step-header">
        <h3 className="step-title">{currentStep.title}</h3>
        <p className="step-subtitle">{currentStep.subtitle}</p>
      </div>

      {/* Step Form Content */}
      <div className="step-body">
        {currentStep.fields.map((field) => {
          if (field.type === 'radio' && field.options) {
            return (
              <div key={field.name} className="options-group">
                {field.options.map((opt) => {
                  const isChecked = answers[field.name] === opt.value;
                  return (
                    <label
                      key={opt.value}
                      className={`radio-card-option ${isChecked ? 'is-selected' : ''}`}
                    >
                      <input
                        type="radio"
                        name={field.name}
                        value={opt.value}
                        checked={isChecked}
                        onChange={() => handleSelectOption(field.name, opt.value)}
                        className="sr-only"
                      />
                      <div className="radio-custom-indicator">
                        <div className="radio-inner-dot"></div>
                      </div>
                      <div className="radio-card-text">
                        <span className="radio-opt-label">{opt.label}</span>
                        {opt.desc && <span className="radio-opt-desc">{opt.desc}</span>}
                      </div>
                    </label>
                  );
                })}
              </div>
            );
          }

          if (field.type === 'textarea') {
            return (
              <div key={field.name} className="field-group">
                <label htmlFor={`q-${field.name}`} className="field-label">
                  {field.label} {field.required && <span className="req-star">*</span>}
                </label>
                <textarea
                  id={`q-${field.name}`}
                  name={field.name}
                  rows={4}
                  className={`field-textarea ${stepErrors[field.name] ? 'has-error' : ''}`}
                  placeholder={field.placeholder}
                  value={answers[field.name]}
                  onChange={handleTextChange}
                />
                {stepErrors[field.name] && (
                  <span className="error-text">{stepErrors[field.name]}</span>
                )}
              </div>
            );
          }

          return (
            <div key={field.name} className="field-group">
              <label htmlFor={`q-${field.name}`} className="field-label">
                {field.label} {field.required && <span className="req-star">*</span>}
              </label>
              <input
                id={`q-${field.name}`}
                name={field.name}
                type={field.type}
                className={`field-input ${stepErrors[field.name] ? 'has-error' : ''}`}
                placeholder={field.placeholder}
                value={answers[field.name]}
                onChange={handleTextChange}
              />
              {stepErrors[field.name] && (
                <span className="error-text">{stepErrors[field.name]}</span>
              )}
            </div>
          );
        })}
      </div>

      {/* Navigation Buttons */}
      <div className="step-actions">
        {currentStepIdx > 0 ? (
          <button
            type="button"
            className="btn-back"
            onClick={handleBack}
            disabled={isSubmitting}
          >
            ← Back
          </button>
        ) : (
          <div></div>
        )}

        <Button
          type="button"
          variant="primary"
          size="md"
          onClick={handleNext}
          disabled={isSubmitting}
        >
          {isSubmitting
            ? 'Submitting...'
            : isLastStep
            ? 'Submit Assessment'
            : 'Continue'}
        </Button>
      </div>
    </div>
  );
};
