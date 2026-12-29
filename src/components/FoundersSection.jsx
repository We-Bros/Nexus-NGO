import React from 'react';
import { Youtube, ExternalLink, Award } from 'lucide-react';
import './FoundersSection.css';

export default function FoundersSection({ founders }) {
  const channelUrl = 'https://www.youtube.com/@NexushumanRightcouncilofindia';

  return (
    <section className="rt-sec" id="leadership">
      <div className="rt-wrap">
        <div className="rt-center rt-sec-head rv">
          <span className="rt-eyebrow">LEADERSHIP</span>
          <h2>Our Founders</h2>
          <p className="rt-lead">
            The visionary leaders guiding our mission to defend human rights and empower communities across India.
          </p>
        </div>

        <div className="rt-plans">
          {founders.map((founder, idx) => (
            <div
              key={idx}
              className="rt-card rt-plan rv"
              style={{ '--rv-d': `${idx * 0.09}s` }}
            >
              <div className="ic" aria-hidden="true">
                <Award size={26} />
              </div>

              <div className="rt-founder-monogram">
                <span>{founder.initials}</span>
              </div>

              <h3>{founder.name}</h3>
              <div className="rt-founder-role">{founder.role}</div>
              {founder.bio && <p className="rt-founder-bio">{founder.bio}</p>}
            </div>
          ))}
        </div>

        <div className="rt-center rt-founders-action rv">
          <a
            href={channelUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="rt-btn rt-btn-red"
          >
            <Youtube size={18} />
            <span>Visit Our YouTube Channel</span>
            <ExternalLink size={14} />
          </a>
        </div>
      </div>
    </section>
  );
}
