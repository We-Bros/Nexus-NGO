import React, { useState, useEffect } from 'react';
import {
  Search, Menu, X, ChevronDown, Phone, Mail, Globe, ShieldCheck, Landmark
} from 'lucide-react';
import './Header.css';

export default function Header({ navMenu, org, onOpenSearch, onOpenInquiry }) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState(null);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const toggleDropdown = (index) => {
    setActiveDropdown(activeDropdown === index ? null : index);
  };

  return (
    <>
      {/* Exact Reference Top Bar (.rt-topbar) */}
      <div className="rt-topbar">
        <div className="rt-wrap">
          <div className="rt-topbar-left">
            <span>
              <Landmark size={13} />
              <span>{org?.companyType || 'Section 8 Company'}</span>
            </span>
            <span>
              <ShieldCheck size={13} />
              <span>DARPAN ID: {org?.darpanId || 'UP/2026/1213523'}</span>
            </span>
          </div>
          <div className="rt-topbar-right">
            <span>
              <Phone size={13} />
              <a href="tel:+917705005573">{org?.contact?.phone || '+91 77050 05573'}</a>
            </span>
            <span className="rt-top-email">
              <Mail size={13} />
              <a href={`mailto:${org?.contact?.email || 'mail@nexushumanrightscoi.com'}`}>
                {org?.contact?.email || 'mail@nexushumanrightscoi.com'}
              </a>
            </span>
          </div>
        </div>
      </div>

      {/* Exact Reference Sticky Header (.rt-hdr) */}
      <header className={`rt-hdr ${isScrolled ? 'rt-scrolled' : ''}`}>
        <div className="rt-wrap">
          <a href="#" className="rt-logo">
            <img
              src="/images/logo.jpeg"
              alt="Nexus Human Rights Council of India Logo"
            />
            <span>
              <b>Nexus Human Rights Council of India</b>
              <small>{org?.tagline || 'Humanity Unites, Rights Empower'}</small>
            </span>
          </a>

          <nav className="rt-nav" aria-label="Main Navigation">
            <a href="#hero" className="on">Home</a>
            {navMenu.map((item, idx) => (
              <div
                key={idx}
                className={`rt-dd ${activeDropdown === idx ? 'open' : ''}`}
                onMouseEnter={() => setActiveDropdown(idx)}
                onMouseLeave={() => setActiveDropdown(null)}
              >
                {item.children ? (
                  <>
                    <button
                      type="button"
                      onClick={() => toggleDropdown(idx)}
                      aria-expanded={activeDropdown === idx}
                    >
                      {item.title} <ChevronDown size={13} className="rt-dd-chevron" />
                    </button>
                    <div className="rt-dd-menu">
                      {item.children.map((subItem, sIdx) => (
                        <a
                          key={sIdx}
                          href={subItem.href}
                          onClick={() => setActiveDropdown(null)}
                        >
                          {subItem.title}
                        </a>
                      ))}
                    </div>
                  </>
                ) : (
                  <a href={item.href}>{item.title}</a>
                )}
              </div>
            ))}
          </nav>

          <div className="rt-hdr-actions">
            <button
              type="button"
              className="rt-login"
              onClick={onOpenSearch}
              aria-label="Search the Nexus website"
              title="Search the Nexus website"
            >
              <Search size={15} />
              <span>Search</span>
            </button>

            <button
              type="button"
              className="rt-btn rt-btn-red rt-hdr-cta"
              onClick={() => onOpenInquiry('General Inquiry')}
              title="Contact Us / Inquiry"
            >
              <Mail size={15} />
              <span>Contact Us</span>
            </button>

            <button
              type="button"
              className="rt-burger"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              aria-label={mobileMenuOpen ? 'Close Menu' : 'Open Menu'}
            >
              {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>

        {/* Mobile Drawer */}
        <div className={`rt-mobile-nav ${mobileMenuOpen ? 'open' : ''}`}>
          <a href="#hero" onClick={() => setMobileMenuOpen(false)}>Home</a>
          {navMenu.map((item, idx) => (
            <div key={idx} className="rt-mobile-group">
              <button
                type="button"
                className="rt-mobile-group-btn"
                onClick={() => toggleDropdown(idx)}
              >
                <span>{item.title}</span>
                <ChevronDown
                  size={16}
                  className={activeDropdown === idx ? 'rotated' : ''}
                />
              </button>
              {item.children && activeDropdown === idx && (
                <div className="rt-mobile-submenu">
                  {item.children.map((sub, sIdx) => (
                    <a
                      key={sIdx}
                      href={sub.href}
                      onClick={() => setMobileMenuOpen(false)}
                    >
                      {sub.title}
                    </a>
                  ))}
                </div>
              )}
            </div>
          ))}

          <div className="rt-mobile-contact">
            <h4>Registered Office</h4>
            <p>
              {org?.registeredOffice?.formatted || 'Ward 6, Kaushambi Sirathu, Sirathu, Kaushambi, Uttar Pradesh — 212217'}
            </p>
            <h4 style={{ marginTop: '10px' }}>Ghaziabad Office</h4>
            <p>
              {org?.address?.formatted}
            </p>
            {org?.lucknowOffice?.formatted && (
              <>
                <h4 style={{ marginTop: '10px' }}>Lucknow Office</h4>
                <p>{org.lucknowOffice.formatted}</p>
              </>
            )}
            <div className="rt-mobile-links">
              <a href="tel:+917705005573"><Phone size={14} /> +91 77050 05573</a>
              <a href="mailto:mail@nexushumanrightscoi.com"><Mail size={14} /> mail@nexushumanrightscoi.com</a>
              <a href="https://nexushumanrightscoi.com/" target="_blank" rel="noopener noreferrer">
                <Globe size={14} /> nexushumanrightscoi.com
              </a>
              <div className="rt-mobile-reg">
                <ShieldCheck size={14} />
                <span>CIN: <strong>{org?.registrationNo}</strong></span>
              </div>
              <div className="rt-mobile-reg">
                <ShieldCheck size={14} />
                <span>DARPAN: <strong>{org?.darpanId}</strong> · 80G: <strong>{org?.tax80G}</strong></span>
              </div>
            </div>
          </div>

          <button
            type="button"
            className="rt-btn rt-btn-red rt-mobile-cta"
            onClick={() => {
              setMobileMenuOpen(false);
              onOpenInquiry('General Inquiry');
            }}
          >
            <Mail size={16} /> Contact Us
          </button>
        </div>
      </header>

      {mobileMenuOpen && (
        <div
          className="rt-mobile-backdrop"
          onClick={() => setMobileMenuOpen(false)}
          aria-hidden="true"
        />
      )}
    </>
  );
}
