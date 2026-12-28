import React from 'react';
import './ImpactStrip.css';

export default function ImpactStrip({ org, pillarsCount, coreValuesCount }) {
  const items = [
    { value: 'Free', label: 'Legal aid & guidance' },
    { value: 'Pan-India', label: 'Grassroots communities' },
    { value: `${pillarsCount || 3}`, label: 'Core impact pillars' },
    { value: org?.established || '2018', label: 'Established' }
  ];

  return (
    <section className="rt-impact" aria-label="Organization highlights">
      <div className="rt-wrap">
        {items.map((item, idx) => (
          <div key={idx} className="rv">
            <b>{item.value}</b>
            <span>{item.label}</span>
          </div>
        ))}
      </div>
    </section>
  );
}
