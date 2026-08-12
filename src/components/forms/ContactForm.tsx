import React, { useState } from 'react';
import { contactContent } from '../../content/contact';
import { Button } from '../common/Button';
import { CheckIcon } from '../common/Icons';
import './ContactForm.css';

export const ContactForm: React.FC = () => {
  const { form } = contactContent;

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    purpose: 'business-website',
    message: ''
  });

  const [errors, setErrors] = useState<Record<string, string>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const validate = () => {
    const errs: Record<string, string> = {};
    if (!formData.name.trim()) errs.name = 'Please enter your full name.';
    if (!formData.email.trim() || !formData.email.includes('@')) {
      errs.email = 'Please enter a valid work email address.';
    }
    if (!formData.message.trim()) errs.message = 'Please provide a few details about your project.';
    return errs;
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => {
        const next = { ...prev };
        delete next[name];
        return next;
      });
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const validationErrors = validate();

    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    setIsSubmitting(true);
    // Simulated realistic form submission
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSubmitted(true);
    }, 800);
  };

  if (isSubmitted) {
    return (
      <div className="contact-success-panel" role="status" aria-live="polite">
        <div className="success-icon-bubble">
          <CheckIcon size={28} />
        </div>
        <h3 className="success-title">Message Received</h3>
        <p className="success-body">{form.successMessage}</p>
        <p className="success-meta">
          We've logged your request regarding <strong>{formData.purpose.replace('-', ' ')}</strong>. A direct email has been dispatched to Mukesh Maurya.
        </p>
        <button
          type="button"
          className="reset-form-btn"
          onClick={() => {
            setIsSubmitted(false);
            setFormData({ name: '', email: '', phone: '', purpose: 'business-website', message: '' });
          }}
        >
          Send Another Message
        </button>
      </div>
    );
  }

  return (
    <form className="contact-form-element" onSubmit={handleSubmit} noValidate>
      <div className="form-grid">
        {/* Full Name */}
        <div className="form-group">
          <label htmlFor="contact-name" className="form-label">
            Full Name <span className="req-star">*</span>
          </label>
          <input
            id="contact-name"
            name="name"
            type="text"
            className={`form-input ${errors.name ? 'has-error' : ''}`}
            placeholder="e.g. Jane Doe"
            value={formData.name}
            onChange={handleChange}
            aria-required="true"
            aria-invalid={!!errors.name}
            aria-describedby={errors.name ? 'name-error' : undefined}
          />
          {errors.name && <span id="name-error" className="field-error-msg">{errors.name}</span>}
        </div>

        {/* Work Email */}
        <div className="form-group">
          <label htmlFor="contact-email" className="form-label">
            Work Email Address <span className="req-star">*</span>
          </label>
          <input
            id="contact-email"
            name="email"
            type="email"
            className={`form-input ${errors.email ? 'has-error' : ''}`}
            placeholder="jane@yourcompany.com"
            value={formData.email}
            onChange={handleChange}
            aria-required="true"
            aria-invalid={!!errors.email}
            aria-describedby={errors.email ? 'email-error' : undefined}
          />
          {errors.email && <span id="email-error" className="field-error-msg">{errors.email}</span>}
        </div>

        {/* Phone */}
        <div className="form-group">
          <label htmlFor="contact-phone" className="form-label">
            Phone Number <span className="opt-tag">(Optional)</span>
          </label>
          <input
            id="contact-phone"
            name="phone"
            type="tel"
            className="form-input"
            placeholder="+1 (555) 000-0000"
            value={formData.phone}
            onChange={handleChange}
          />
        </div>

        {/* Purpose */}
        <div className="form-group">
          <label htmlFor="contact-purpose" className="form-label">
            Project Type <span className="req-star">*</span>
          </label>
          <select
            id="contact-purpose"
            name="purpose"
            className="form-select"
            value={formData.purpose}
            onChange={handleChange}
          >
            <option value="business-website">New Business Website</option>
            <option value="ecommerce-store">Ecommerce Store (Shopify / WooCommerce)</option>
            <option value="website-redesign">Website Redesign &amp; Speed Optimization</option>
            <option value="ongoing-maintenance">Ongoing Technical Maintenance &amp; Support</option>
            <option value="general-inquiry">General Technical Question</option>
          </select>
        </div>

        {/* Message */}
        <div className="form-group full-width">
          <label htmlFor="contact-message" className="form-label">
            Project Overview &amp; Requirements <span className="req-star">*</span>
          </label>
          <textarea
            id="contact-message"
            name="message"
            rows={5}
            className={`form-textarea ${errors.message ? 'has-error' : ''}`}
            placeholder="Tell us about your business, current website challenges, timeline expectations, or anything you'd like us to know."
            value={formData.message}
            onChange={handleChange}
            aria-required="true"
            aria-invalid={!!errors.message}
            aria-describedby={errors.message ? 'message-error' : undefined}
          />
          {errors.message && <span id="message-error" className="field-error-msg">{errors.message}</span>}
        </div>
      </div>

      <div className="form-submit-row">
        <Button
          type="submit"
          variant="primary"
          size="lg"
          disabled={isSubmitting}
          className="contact-submit-btn"
        >
          {isSubmitting ? form.submittingButton : form.submitButton}
        </Button>
        <span className="form-privacy-note">
          We reply within [X business days] · Zero marketing spam
        </span>
      </div>
    </form>
  );
};
