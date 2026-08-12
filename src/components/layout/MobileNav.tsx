import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Button } from '../common/Button';
import { ChevronDown, GlobeIcon, StoreIcon } from '../common/Icons';
import './MobileNav.css';

interface MobileNavProps {
  isOpen: boolean;
  onClose: () => void;
}

export const MobileNav: React.FC<MobileNavProps> = ({ isOpen, onClose }) => {
  const [solutionsExpanded, setSolutionsExpanded] = useState(true);
  const location = useLocation();

  // Prevent background scrolling when mobile menu is open
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [isOpen]);

  // Close when pressing Escape key
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && isOpen) {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div className="mobile-nav-backdrop" onClick={onClose} aria-hidden={!isOpen}>
      <div
        className="mobile-nav-panel"
        onClick={(e) => e.stopPropagation()}
        role="dialog"
        aria-modal="true"
        aria-label="Mobile Navigation"
      >
        <div className="mobile-nav-body">
          <ul className="mobile-nav-list">
            <li>
              <Link
                to="/"
                className={`mobile-nav-link ${location.pathname === '/' ? 'active' : ''}`}
                onClick={onClose}
              >
                Home
              </Link>
            </li>

            {/* Mobile Solutions Collapsible */}
            <li className="mobile-nav-accordion">
              <button
                type="button"
                className="mobile-nav-accordion-btn"
                onClick={() => setSolutionsExpanded(!solutionsExpanded)}
                aria-expanded={solutionsExpanded}
              >
                <span className="mobile-nav-link-text">Solutions</span>
                <span className={`mobile-chevron ${solutionsExpanded ? 'rotate' : ''}`} aria-hidden="true">
                  <ChevronDown size={18} />
                </span>
              </button>

              {solutionsExpanded && (
                <div className="mobile-subnav">
                  <Link
                    to="/solutions/business-websites"
                    className={`mobile-subnav-link ${location.pathname === '/solutions/business-websites' ? 'active' : ''}`}
                    onClick={onClose}
                  >
                    <GlobeIcon size={16} color="var(--color-accent)" />
                    <span>Business Websites</span>
                  </Link>

                  <Link
                    to="/solutions/ecommerce"
                    className={`mobile-subnav-link ${location.pathname === '/solutions/ecommerce' ? 'active' : ''}`}
                    onClick={onClose}
                  >
                    <StoreIcon size={16} color="var(--color-accent)" />
                    <span>E-Commerce Solutions</span>
                  </Link>
                </div>
              )}
            </li>

            <li>
              <Link
                to="/about"
                className={`mobile-nav-link ${location.pathname === '/about' ? 'active' : ''}`}
                onClick={onClose}
              >
                About Us
              </Link>
            </li>

            <li>
              <Link
                to="/case-studies"
                className={`mobile-nav-link ${location.pathname.startsWith('/case-studies') || location.pathname === '/work' ? 'active' : ''}`}
                onClick={onClose}
              >
                Case Studies &amp; Proof
              </Link>
            </li>

            <li>
              <Link
                to="/blogs"
                className={`mobile-nav-link ${location.pathname.startsWith('/blogs') ? 'active' : ''}`}
                onClick={onClose}
              >
                Founder Insights (Blog)
              </Link>
            </li>

            <li>
              <Link
                to="/contact"
                className={`mobile-nav-link ${location.pathname === '/contact' ? 'active' : ''}`}
                onClick={onClose}
              >
                Contact
              </Link>
            </li>
          </ul>

          <div className="mobile-nav-footer">
            <Button
              to="/questionnaire"
              variant="primary"
              size="lg"
              className="mobile-cta-btn"
              onClick={onClose}
            >
              See If We're a Fit
            </Button>
            
            <p className="mobile-remote-note">
              Founder-led technical partner based near Mumbai, India · Working remotely worldwide.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};
