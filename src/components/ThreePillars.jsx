import React from 'react';
import { ArrowRight, Users, Scale, MapPin } from 'lucide-react';
import './ThreePillars.css';

const pillarIcons = {
  'who-we-are': Users,
  'what-we-do': Scale,
  'where-we-work': MapPin
};

export default function ThreePillars({ pillars }) {
  return (
    <section className="rt-sec rt-tint" id="our-work">
      <div className="rt-wrap">
        <div className="rt-center rt-sec-head rv">
          <span className="rt-eyebrow">What we do</span>
          <h2>Our areas of work</h2>
          <p className="rt-lead">
            In partnership with grassroots communities, constitutional bodies, and dedicated frontliners
          </p>
        </div>

        <div className="rt-grid rt-programs">
          {pillars.map((pillar, idx) => {
            const Icon = pillarIcons[pillar.id] || Scale;
            return (
              <div
                key={pillar.id}
                className="rt-card rt-prog rv"
                id={pillar.id}
                style={{ '--rv-d': `${idx * 0.09}s` }}
              >
                <div className="rt-prog-media">
                  <img src={pillar.image} alt={pillar.title} loading="lazy" />
                  <div className="ic" aria-hidden="true">
                    <Icon size={22} />
                  </div>
                </div>

                <div className="rt-prog-body">
                  <h3>
                    <a href={pillar.linkHref}>{pillar.title}</a>
                  </h3>
                  <p>{pillar.description}</p>
                  <a href={pillar.linkHref} className="rt-prog-link">
                    <span>{pillar.linkText}</span>
                    <ArrowRight size={15} />
                  </a>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
