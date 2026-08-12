import React, { useState, useEffect, useRef } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Button } from '../common/Button';
import { ChevronDown, MenuIcon, CloseIcon, GlobeIcon, StoreIcon } from '../common/Icons';
import { MobileNav } from './MobileNav';
import './Header.css';

export const Header: React.FC = () => {
  const [solutionsOpen, setSolutionsOpen] = useState(false);
  const [mobileNavOpen, setMobileNavOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const location = useLocation();
  const dropdownRef = useRef<HTMLLIElement>(null);

  // Scroll listener for dynamic height & blur reduction
  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Close dropdown on route change
  useEffect(() => {
    setSolutionsOpen(false);
    setMobileNavOpen(false);
  }, [location.pathname]);

  // Click outside to close solutions dropdown
  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
        setSolutionsOpen(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const isSolutionsActive = location.pathname.startsWith('/solutions');

  return (
    <>
      <header className={`site-header ${isScrolled ? 'header-scrolled' : ''}`}>
        <div className="container header-inner">
          {/* Brand Logo Left */}
          <Link to="/" className="site-logo" aria-label="Mauryan Technologies Home">
            <img
              src="/logo-solid.png"
              alt="Mauryan Technologies Logo"
              className="logo-mark-img"
              width="36"
              height="36"
            />
            <div className="logo-text">
              <span className="logo-title">MAURYAN</span>
              <span className="logo-subtitle">TECHNOLOGIES</span>
            </div>
          </Link>

          {/* Desktop Navigation Center */}
          <nav className="desktop-nav-center" aria-label="Main Navigation">
            <ul className="nav-list-pill">
              <li>
                <Link
                  to="/about"
                  className={`nav-link ${location.pathname === '/about' ? 'active' : ''}`}
                >
                  About
                </Link>
              </li>

              {/* Solutions Dropdown */}
              <li className="nav-item-has-dropdown" ref={dropdownRef}>
                <button
                  type="button"
                  className={`nav-link dropdown-toggle ${isSolutionsActive ? 'active' : ''} ${solutionsOpen ? 'dropdown-open' : ''}`}
                  aria-expanded={solutionsOpen}
                  aria-haspopup="true"
                  onClick={() => setSolutionsOpen(!solutionsOpen)}
                >
                  <span>Solutions</span>
                  <span className={`dropdown-arrow ${solutionsOpen ? 'rotate' : ''}`} aria-hidden="true">
                    <ChevronDown size={14} />
                  </span>
                </button>

                {solutionsOpen && (
                  <div className="solutions-dropdown-menu" role="menu">
                    <Link
                      to="/solutions/business-websites"
                      className="dropdown-item"
                      role="menuitem"
                    >
                      <div className="dropdown-item-icon">
                        <GlobeIcon size={16} />
                      </div>
                      <div className="dropdown-item-content">
                        <span className="dropdown-item-title">Business Websites</span>
                        <span className="dropdown-item-desc">High-trust websites that represent your business &amp; generate leads.</span>
                      </div>
                    </Link>

                    <Link
                      to="/solutions/ecommerce"
                      className="dropdown-item"
                      role="menuitem"
                    >
                      <div className="dropdown-item-icon">
                        <StoreIcon size={16} />
                      </div>
                      <div className="dropdown-item-content">
                        <span className="dropdown-item-title">E-Commerce</span>
                        <span className="dropdown-item-desc">Online stores built on Shopify or WooCommerce.</span>
                      </div>
                    </Link>
                  </div>
                )}
              </li>

              <li>
                <Link
                  to="/case-studies"
                  className={`nav-link ${location.pathname.startsWith('/case-studies') || location.pathname === '/work' ? 'active' : ''}`}
                >
                  Case Studies
                </Link>
              </li>

              <li>
                <Link
                  to="/blogs"
                  className={`nav-link ${location.pathname.startsWith('/blogs') ? 'active' : ''}`}
                >
                  Blogs
                </Link>
              </li>

              <li>
                <Link
                  to="/contact"
                  className={`nav-link ${location.pathname === '/contact' ? 'active' : ''}`}
                >
                  Contact
                </Link>
              </li>
            </ul>
          </nav>

          {/* Desktop Right CTA */}
          <div className="header-actions-right">
            <Button to="/questionnaire" variant="primary" size="sm" showArrow={false} className="header-cta-pill">
              See If We're a Fit
            </Button>

            {/* Mobile Hamburger Toggle */}
            <button
              type="button"
              className="mobile-menu-toggle"
              aria-label={mobileNavOpen ? "Close navigation menu" : "Open navigation menu"}
              aria-expanded={mobileNavOpen}
              onClick={() => setMobileNavOpen(!mobileNavOpen)}
            >
              {mobileNavOpen ? <CloseIcon size={24} /> : <MenuIcon size={24} />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Drawer Navigation */}
      <MobileNav
        isOpen={mobileNavOpen}
        onClose={() => setMobileNavOpen(false)}
      />
    </>
  );
};
