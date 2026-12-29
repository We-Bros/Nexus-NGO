import React, { useState, useEffect } from 'react';
import {
  Check, ChevronLeft, ChevronRight, ArrowRight
} from 'lucide-react';
import './HeroSlider.css';

// Render headline with the exact shining crimson highlight word(s) on <em>
function renderHeadline(headline) {
  const highlights = [
    'human rights defense',
    'legal literacy',
    'urgent human rights cases'
  ];
  const lower = headline.toLowerCase();
  for (const phrase of highlights) {
    const idx = lower.indexOf(phrase);
    if (idx !== -1) {
      return (
        <>
          {headline.slice(0, idx)}
          <em>{headline.slice(idx, idx + phrase.length)}</em>
          {headline.slice(idx + phrase.length)}
        </>
      );
    }
  }
  return headline;
}

export default function HeroSlider({ slides, org, onOpenInquiry }) {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  useEffect(() => {
    if (isPaused) return;
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length);
    }, 6500);
    return () => clearInterval(timer);
  }, [slides.length, isPaused]);

  const activeSlide = slides[currentSlide];

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length);
  };

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % slides.length);
  };

  return (
    <section
      className="rt-hero"
      id="hero"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
    >
      {/* Slowly zooming background photo layers (.rt-hero-bg) */}
      {slides.map((slide, idx) => (
        <div
          key={slide.id}
          className={`rt-hero-bg ${idx === currentSlide ? 'active' : ''}`}
          style={{ backgroundImage: `url('${slide.image}')` }}
          aria-hidden="true"
        />
      ))}

      {/* Content overlay */}
      <div className="rt-wrap rt-hero-content">
        <div className="rt-badges">
          <span><Check size={12} strokeWidth={3} /> {activeSlide.tag || 'NEXUS HUMAN RIGHTS'}</span>
          <span><Check size={12} strokeWidth={3} /> {org?.companyType || 'Section 8 Company'}</span>
          <span><Check size={12} strokeWidth={3} /> DARPAN: {org?.darpanId || 'UP/2026/1213523'}</span>
          <span><Check size={12} strokeWidth={3} /> 80G Approved</span>
        </div>

        <h1 key={`h-${activeSlide.id}`} className="rt-hero-anim-h">
          {renderHeadline(activeSlide.headline)}
        </h1>

        <p key={`p-${activeSlide.id}`} className="rt-hero-anim-p">
          {activeSlide.subline}
        </p>

        <div className="rt-ctas">
          <a href={activeSlide.ctaLink} className="rt-btn rt-btn-red">
            <span>{activeSlide.ctaText}</span>
            <ArrowRight size={17} />
          </a>
          <button
            type="button"
            className="rt-btn rt-btn-ghost"
            onClick={() => onOpenInquiry('Legal Aid Grievance')}
          >
            <span>Contact &amp; Inquiry Desk</span>
          </button>
        </div>

        {/* Clean Carousel Navigation Controls */}
        <div className="rt-hero-controls">
          <button
            type="button"
            className="rt-hero-arrow"
            onClick={prevSlide}
            aria-label="Previous Slide"
          >
            <ChevronLeft size={18} />
          </button>
          <div className="rt-hero-dots" role="tablist" aria-label="Hero slides">
            {slides.map((s, idx) => (
              <button
                key={s.id}
                type="button"
                className={`rt-hero-dot ${idx === currentSlide ? 'active' : ''}`}
                onClick={() => setCurrentSlide(idx)}
                aria-label={`Go to slide ${idx + 1}`}
                aria-selected={idx === currentSlide}
              />
            ))}
          </div>
          <button
            type="button"
            className="rt-hero-arrow"
            onClick={nextSlide}
            aria-label="Next Slide"
          >
            <ChevronRight size={18} />
          </button>
        </div>
      </div>
    </section>
  );
}
