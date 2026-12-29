import React from 'react';
import { Phone, Mail, MapPin, Youtube, Globe, ShieldCheck } from 'lucide-react';
import './Footer.css';

export default function Footer({ org }) {
  return (
    <footer className="rt-footer" id="contact">
      <div className="rt-wrap">
        <div className="cols">
          {/* Column 1: Logo & About */}
          <div>
            <a href="#hero" className="rt-logo">
              <img src="/images/logo.jpeg" alt="Nexus Human Rights Council of India Logo" />
              <span>
                <b>Nexus Human Rights Council of India</b>
                <small>{org?.tagline || 'Humanity Unites, Rights Empower'}</small>
              </span>
            </a>
            <p className="rt-footer-desc">
              {org?.motto || 'Equal Rights • Dignity for All • A Better Tomorrow'}
            </p>
            <div className="rt-social">
              <a
                href={org?.socialLinks?.youtube}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="YouTube Channel"
                title="YouTube Channel"
              >
                <Youtube size={18} />
              </a>
            </div>
          </div>

          {/* Column 2: Our Work */}
          <div>
            <h4>Our Work</h4>
            <a href="#what-we-do">What We Do</a>
            <a href="#who-we-are">Who We Are</a>
            <a href="#where-we-work">Where We Work</a>
            <a href="#grievance">Emergency Legal Aid</a>
            <a href="#infographics">Infographic Posters</a>
          </div>

          {/* Column 3: Get Involved & About */}
          <div>
            <h4>About &amp; Get Involved</h4>
            <a href="#leadership">Founders</a>
            <a href="#vision">Our Vision &amp; Mission</a>
            <a href="#values">Core Values</a>
            <a href="#join-us">Human Rights Fellowship</a>
            <a href="#join-us">Open Positions</a>
            <a href="#join-us">Volunteer Network</a>
          </div>

          {/* Column 4: Contact */}
          <div>
            <h4>Contact</h4>
            {org?.registeredOffice?.formatted && (
              <div className="ci">
                <MapPin size={15} />
                <span><strong>Registered Office:</strong> {org.registeredOffice.formatted}</span>
              </div>
            )}
            <div className="ci">
              <MapPin size={15} />
              <span><strong>Ghaziabad Office:</strong> {org?.address?.formatted}</span>
            </div>
            {org?.lucknowOffice?.formatted && (
              <div className="ci">
                <MapPin size={15} />
                <span><strong>Lucknow Office:</strong> {org.lucknowOffice.formatted}</span>
              </div>
            )}
            <div className="ci">
              <Phone size={15} />
              <a href="tel:+917705005573">{org?.contact?.phone}</a>
            </div>
            <div className="ci">
              <Mail size={15} />
              <a href={`mailto:${org?.contact?.email}`}>{org?.contact?.email}</a>
            </div>
            <div className="ci">
              <Globe size={15} />
              <a href={org?.contact?.website} target="_blank" rel="noopener noreferrer">
                {org?.contact?.domains}
              </a>
            </div>
            <div className="ci">
              <ShieldCheck size={15} />
              <span>{org?.companyType} · DARPAN: {org?.darpanId}</span>
            </div>
          </div>
        </div>

        {/* Bottom Registrations & Copyright Bar (industry-standard NGO compliance strip) */}
        <div className="regs">
          <span>
            CIN {org?.registrationNo} · PAN {org?.pan} · 80G {org?.tax80G} · NGO Darpan {org?.darpanId} ·{' '}
            <a href={org?.contact?.website} target="_blank" rel="noopener noreferrer">
              {org?.contact?.domains}
            </a>
          </span>
          <span>© 2026 Nexus Human Rights Council of India. All Rights Reserved.</span>
        </div>
      </div>
    </footer>
  );
}
