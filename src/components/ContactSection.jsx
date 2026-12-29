import React, { useState } from 'react';
import {
  MapPin, Phone, Mail, Globe, ShieldCheck, Send, CheckCircle, AlertTriangle, Loader2
} from 'lucide-react';
import './ContactSection.css';

export default function ContactSection({ org }) {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    type: 'General Inquiry',
    state: 'Uttar Pradesh',
    message: ''
  });
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [docketRef, setDocketRef] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    try {
      const res = await fetch('/api/inquiry', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData)
      });
      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.details || data.error || 'Server error');
      }
      setDocketRef(data.docketRef);
      setSubmitted(true);
    } catch (err) {
      setError(
        err.message ||
          'Unable to submit your request. Please try again or contact us directly at +91 77050 05573.'
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="rt-sec rt-tint" id="grievance">
      <div className="rt-wrap rt-grid rt-contact">
        <div className="rt-info rv">
          <span className="rt-eyebrow">Contact &amp; Inquiry Desk</span>
          <h2>Contact Nexus Human Rights</h2>
          <p className="rt-contact-intro">
            Send us your grievance, legal query, team application, or general inquiry. Our team will get in touch with you promptly.
          </p>

          {org?.registeredOffice?.formatted && (
            <div className="rt-info-row">
              <span className="rt-info-icon"><MapPin size={18} /></span>
              <div>
                <small>Registered Office (Kaushambi)</small>
                <strong>{org.registeredOffice.formatted}</strong>
              </div>
            </div>
          )}

          <div className="rt-info-row">
            <span className="rt-info-icon"><MapPin size={18} /></span>
            <div>
              <small>Ghaziabad / NCR Office</small>
              <strong>{org?.address?.formatted}</strong>
            </div>
          </div>

          {org?.lucknowOffice?.formatted && (
            <div className="rt-info-row">
              <span className="rt-info-icon"><MapPin size={18} /></span>
              <div>
                <small>Lucknow Office</small>
                <strong>{org.lucknowOffice.formatted}</strong>
              </div>
            </div>
          )}

          <div className="rt-info-row">
            <span className="rt-info-icon"><Phone size={18} /></span>
            <div>
              <small>Phone</small>
              <a href="tel:+917705005573"><strong>{org?.contact?.phone}</strong></a>
            </div>
          </div>

          <div className="rt-info-row">
            <span className="rt-info-icon"><Mail size={18} /></span>
            <div>
              <small>Email</small>
              <a href={`mailto:${org?.contact?.email}`}><strong>{org?.contact?.email}</strong></a>
            </div>
          </div>

          <div className="rt-info-row">
            <span className="rt-info-icon"><Globe size={18} /></span>
            <div>
              <small>Official Website</small>
              <a href={org?.contact?.website} target="_blank" rel="noopener noreferrer">
                <strong>{org?.contact?.domains}</strong>
              </a>
            </div>
          </div>

          <div className="rt-info-row">
            <span className="rt-info-icon"><ShieldCheck size={18} /></span>
            <div>
              <small>Registrations &amp; Tax Exemption ({org?.companyType})</small>
              <strong>
                CIN: {org?.registrationNo} · PAN: {org?.pan}
                <br />
                DARPAN ID: {org?.darpanId} · 80G: {org?.tax80G}
              </strong>
            </div>
          </div>
        </div>

        <div className="rt-card rt-form-wrap rv" style={{ '--rv-d': '0.1s' }}>
          {!submitted ? (
            <form className="rt-form" onSubmit={handleSubmit}>
              {error && (
                <div className="rt-form-error full">
                  <AlertTriangle size={16} />
                  <span>{error}</span>
                </div>
              )}

              <input
                name="name"
                autoComplete="name"
                placeholder="Enter your full name *"
                required
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              />
              <input
                name="phone"
                type="tel"
                autoComplete="tel"
                placeholder="+91 98765 43210 *"
                required
                value={formData.phone}
                onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
              />
              <input
                className="full"
                type="email"
                name="email"
                autoComplete="email"
                placeholder="your.email@example.com"
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
              />
              <select
                name="type"
                value={formData.type}
                onChange={(e) => setFormData({ ...formData, type: e.target.value })}
                aria-label="Inquiry Category"
              >
                <option value="General Inquiry">General Inquiry</option>
                <option value="Legal Aid Grievance">Legal Aid &amp; Emergency Grievance</option>
                <option value="Human Rights Fellowship">Human Rights Fellowship 2026</option>
                <option value="Join Our Team / Volunteer">Join Our Team / Volunteer</option>
                <option value="Partnership & Collaboration">Partnership &amp; Collaboration</option>
              </select>
              <select
                name="state"
                value={formData.state}
                onChange={(e) => setFormData({ ...formData, state: e.target.value })}
                aria-label="State or Region"
              >
                <option value="Uttar Pradesh">Uttar Pradesh</option>
                <option value="Delhi NCR">Delhi NCR</option>
                <option value="Haryana">Haryana</option>
                <option value="Bihar">Bihar</option>
                <option value="Rajasthan">Rajasthan</option>
                <option value="Madhya Pradesh">Madhya Pradesh</option>
                <option value="Other State">Other State in India</option>
              </select>
              <textarea
                name="message"
                rows={4}
                placeholder="Please provide details of your inquiry, message, or questions... *"
                required
                value={formData.message}
                onChange={(e) => setFormData({ ...formData, message: e.target.value })}
              />
              <button
                type="submit"
                className="rt-btn rt-btn-red full"
                disabled={loading}
              >
                {loading ? (
                  <>
                    <Loader2 size={16} className="rt-spin" />
                    <span>Sending...</span>
                  </>
                ) : (
                  <>
                    <Send size={16} />
                    <span>Send Message</span>
                  </>
                )}
              </button>
            </form>
          ) : (
            <div className="rt-form-success">
              <CheckCircle size={52} className="rt-success-icon" />
              <h3>Message Successfully Sent</h3>
              <p className="rt-success-ref">
                Docket Ref: <strong>{docketRef}</strong>
              </p>
              <p>
                Thank you, <strong>{formData.name}</strong>. Your message has been received. Our team will review your submission and contact you at <strong>{formData.phone}</strong> promptly.
              </p>
              <button
                type="button"
                className="rt-btn rt-btn-red"
                onClick={() => {
                  setSubmitted(false);
                  setDocketRef('');
                  setFormData({
                    name: '',
                    phone: '',
                    email: '',
                    type: 'General Inquiry',
                    state: 'Uttar Pradesh',
                    message: ''
                  });
                }}
              >
                Send Another Message
              </button>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
