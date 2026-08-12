import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { homeContent } from '../../content/home';
import { LinkedInIcon } from '../common/Icons';
import './Footer.css';

export const Footer: React.FC = () => {
  const currentYear = new Date().getFullYear();
  const [email, setEmail] = useState('');
  const [isSubscribed, setIsSubscribed] = useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (email && email.includes('@')) {
      setIsSubscribed(true);
      setEmail('');
    }
  };

  return (
    <footer className="wireframe-site-footer">
      <div className="container">
        {/* Main 4-Column Grid */}
        <div className="footer-columns-grid">
          {/* Column 1: Brand & Bio */}
          <div className="footer-brand-col">
            <Link to="/" className="footer-logo-link" aria-label="Mauryan Technologies Home">
              <img
                src="/logo-solid.png"
                alt="Mauryan Technologies Logo"
                className="logo-mark-img footer-logo-img"
                width="38"
                height="38"
              />
              <div className="logo-text">
                <span className="logo-title">MAURYAN</span>
                <span className="logo-subtitle">TECHNOLOGIES</span>
              </div>
            </Link>

            <p className="footer-brand-desc">
              {homeContent.footer.description}
            </p>
          </div>

          {/* Column 2: Main Links */}
          <div className="footer-nav-col">
            <ul className="footer-clean-list">
              <li>
                <Link to="/about" className="footer-link">About Us</Link>
              </li>
              <li>
                <Link to="/solutions/business-websites" className="footer-link">Solutions</Link>
              </li>
              <li>
                <Link to="/contact" className="footer-link">Contact Us</Link>
              </li>
              <li>
                <Link to="/case-studies" className="footer-link">Case Studies</Link>
              </li>
              <li>
                <Link to="/blogs" className="footer-link">Blog Posts</Link>
              </li>
            </ul>
          </div>

          {/* Column 3: Legal Links */}
          <div className="footer-nav-col">
            <ul className="footer-clean-list">
              <li>
                <Link to="/legal/terms" className="footer-link">Terms &amp; Conditions</Link>
              </li>
              <li>
                <Link to="/legal/privacy-policy" className="footer-link">Privacy Policy</Link>
              </li>
              <li>
                <Link to="/legal/cookie-policy" className="footer-link">Cookie Policy</Link>
              </li>
              <li>
                <Link to="/legal/disclaimer" className="footer-link">Disclaimer</Link>
              </li>
            </ul>
          </div>

          {/* Column 4: Newsletter & Social */}
          <div className="footer-newsletter-col">
            {isSubscribed ? (
              <div className="footer-success-box">
                <span className="success-text">✓ Subscribed successfully.</span>
              </div>
            ) : (
              <form onSubmit={handleSubscribe} className="footer-newsletter-form">
                <input
                  type="email"
                  placeholder="Enter your email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="footer-newsletter-input"
                  aria-label="Email address for updates"
                />
                <button type="submit" className="footer-subscribe-btn">
                  Subscribe
                </button>
              </form>
            )}

            <p className="footer-newsletter-note">
              {homeContent.newsletter.subheadline}
            </p>

            <div className="footer-social-row">
              <span className="social-label">Follow Us On</span>
              <a
                href="https://linkedin.com"
                target="_blank"
                rel="noopener noreferrer"
                className="social-icon-btn"
                aria-label="Follow Mauryan Technologies on LinkedIn"
              >
                <LinkedInIcon size={18} />
              </a>
            </div>
          </div>
        </div>

        {/* Bottom Decorative Line & Copyright */}
        <div className="footer-bottom-bar">
          <div className="footer-decorative-line" aria-hidden="true"></div>
          <div className="footer-bottom-text">
            <span>&copy; {currentYear} Mauryan Technologies. All rights reserved.</span>
            <span>Remote technical partnership across India and the US.</span>
          </div>
        </div>
      </div>
    </footer>
  );
};
