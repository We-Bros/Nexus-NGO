import React from 'react';
import { UserPlus, Sparkles, Award } from 'lucide-react';
import './JoinUsCTA.css';

export default function JoinUsCTA({ joinUs, org, onOpenInquiry }) {
  const credentials = [
    org?.companyType || 'Section 8 Company',
    `CIN: ${org?.registrationNo || 'U88900UP2026NPL250995'}`,
    `PAN: ${org?.pan || 'AALCN9567B'}`,
    `DARPAN ID: ${org?.darpanId || 'UP/2026/1213523'}`,
    `80G URN: ${org?.tax80G || 'AALCN9567BF20261'}`
  ];

  return (
    <section className="rt-sec" id="join-us">
      <div className="rt-wrap">
        <div className="rt-join rv">
          <div className="rt-join-text">
            <span className="rt-join-eyebrow">GET INVOLVED</span>
            <h2>{joinUs.heading}</h2>
            <p>{joinUs.subheading}</p>
          </div>

          <div className="rt-join-actions">
            <button
              type="button"
              className="rt-btn rt-btn-light"
              onClick={() => onOpenInquiry('Join Our Team / Volunteer')}
            >
              <UserPlus size={17} />
              <span>JOIN OUR TEAM</span>
            </button>

            <button
              type="button"
              className="rt-btn rt-btn-red"
              onClick={() => onOpenInquiry('Human Rights Fellowship')}
            >
              <Sparkles size={17} />
              <span>JOIN OUR FELLOWSHIP</span>
            </button>
          </div>
        </div>

        {/* Dashed Credential Strip matching reference .rt-certs */}
        <div className="rt-certs rv" style={{ '--rv-d': '0.1s' }}>
          {credentials.map((label, idx) => (
            <span key={idx}>
              <Award size={15} />
              {label}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
