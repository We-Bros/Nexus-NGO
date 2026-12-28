import React from 'react';
import { Maximize2, CheckCircle, BookOpen, Scale } from 'lucide-react';
import './InfographicsSection.css';

export default function InfographicsSection({ infographics = [], onOpenLightbox }) {
  const coreValues = [
    { title: 'Respect', desc: 'For human life and intrinsic personal dignity' },
    { title: 'Equality', desc: 'Non-discrimination under the law for all citizens' },
    { title: 'Freedom', desc: 'Liberty of expression, conscience, and movement' },
    { title: 'Dignity', desc: 'Protection from oppression and economic vulnerability' },
    { title: 'A Better Tomorrow', desc: 'Building sustainable and peaceful communities' }
  ];

  const keyRights = [
    'Right to life, liberty and security',
    'Right to equality and non-discrimination',
    'Right to education and personal development',
    'Right to freedom of thought, conscience and religion',
    'Right to work, fair wages and safe conditions',
    'Right to health, sanitation and a clean environment',
    'Right to a fair public trial and legal assistance',
    'Right to participate in cultural and civic life'
  ];

  return (
    <section className="rt-sec rt-tint" id="infographics">
      <div className="rt-wrap">
        <div className="rt-center rt-sec-head rv">
          <span className="rt-eyebrow">CONSTITUTIONAL CHARTER</span>
          <h2>Human Rights Core Framework</h2>
          <p className="rt-lead">
            Official educational infographics and constitutional rights charters of Nexus Human Rights Council of India.
          </p>
        </div>

        {/* 2-Poster Gallery styled like reference .rt-news-card */}
        {infographics.length > 0 && (
          <div className="rt-grid rt-poster-grid">
            {infographics.map((item, idx) => (
              <div
                key={item.id}
                className="rt-card rt-news-card rt-poster-card rv"
                style={{ '--rv-d': `${idx * 0.1}s` }}
                onClick={() => onOpenLightbox(item.image, item.title, item.subtitle)}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    onOpenLightbox(item.image, item.title, item.subtitle);
                  }
                }}
              >
                <div className="rt-poster-img-wrap">
                  <img src={item.image} alt={item.title} loading="lazy" />
                  <div className="rt-poster-overlay">
                    <span className="rt-btn rt-btn-red rt-poster-zoom-btn">
                      <Maximize2 size={15} />
                      <span>Click to Enlarge Poster</span>
                    </span>
                  </div>
                </div>
                <div className="body">
                  <div className="date">OFFICIAL CHARTER POSTER</div>
                  <h3>{item.title}</h3>
                  <p className="rt-poster-sub">{item.subtitle}</p>
                  <p className="rt-poster-preview">{item.previewText}</p>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Core Values (styled like reference .rt-notices) + Universal Rights */}
        <div className="rt-grid rt-framework-split" id="values">
          {/* Left: Core Values Notice-Board style */}
          <div className="rt-card rt-notices rv">
            <h3>
              <Scale size={18} />
              <span>Core Values</span>
            </h3>
            <ul>
              {coreValues.map((v, idx) => (
                <li key={idx}>
                  <small>PILLAR {idx + 1}</small>
                  <b>{v.title}</b>
                  <p>{v.desc}</p>
                </li>
              ))}
            </ul>
          </div>

          {/* Right: Universal Human Rights Examples + UN Quote Box */}
          <div className="rt-card rt-rights-panel rv" style={{ '--rv-d': '0.1s' }}>
            <div className="rt-rights-header">
              <BookOpen size={18} />
              <span>Universal Human Rights Examples</span>
            </div>
            <div className="rt-rights-body">
              <p className="rt-rights-subtext">
                Universal, Inalienable, Indivisible, and Interdependent rights for everyone.
              </p>

              <div className="rt-rights-grid">
                {keyRights.map((right, idx) => (
                  <div key={idx} className="rt-right-item">
                    <CheckCircle size={17} className="rt-right-check" />
                    <span>{right}</span>
                  </div>
                ))}
              </div>

              <div className="rt-un-quote">
                <p>“Human rights are not a privilege, they are a birthright.”</p>
                <span>— United Nations Universal Declaration</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
