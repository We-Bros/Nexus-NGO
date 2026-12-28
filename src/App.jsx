import React, { useState, useEffect, useRef } from 'react';
import { ArrowUp } from 'lucide-react';
import { siteData } from './data/siteData';

// Components
import Header from './components/Header';
import HeroSlider from './components/HeroSlider';
import ImpactStrip from './components/ImpactStrip';
import VisionSpotlight from './components/VisionSpotlight';
import ThreePillars from './components/ThreePillars';
import FoundersSection from './components/FoundersSection';
import InfographicsSection from './components/InfographicsSection';
import JoinUsCTA from './components/JoinUsCTA';
import ContactSection from './components/ContactSection';
import Footer from './components/Footer';

// Modals
import SearchModal from './components/SearchModal';
import LightboxModal from './components/LightboxModal';
import InquiryModal from './components/InquiryModal';

export default function App() {
  const [searchOpen, setSearchOpen] = useState(false);
  const [lightboxModal, setLightboxModal] = useState({
    isOpen: false,
    image: '',
    title: '',
    subtitle: ''
  });
  const [inquiryModal, setInquiryModal] = useState({
    isOpen: false,
    initialType: 'General Inquiry'
  });
  const [showTop, setShowTop] = useState(false);
  const progressBarRef = useRef(null);

  // Sync inquiry type when modal opens from different CTA buttons
  const handleOpenLightbox = (image, title, subtitle) => {
    setLightboxModal({ isOpen: true, image, title, subtitle });
  };

  const handleOpenInquiry = (initialType = 'General Inquiry') => {
    setInquiryModal({ isOpen: true, initialType });
  };

  // Scroll progress bar + back-to-top + scroll-reveal observer (mirrors reference animations.js)
  useEffect(() => {
    const reduce =
      window.matchMedia &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    let ticking = false;
    const onScroll = () => {
      ticking = false;
      const y = window.scrollY || document.documentElement.scrollTop;
      const max =
        document.documentElement.scrollHeight - window.innerHeight;
      if (progressBarRef.current) {
        progressBarRef.current.style.transform = `scaleX(${
          max > 0 ? Math.min(1, y / max) : 0
        })`;
      }
      setShowTop(y > 500);
    };

    const scheduleScroll = () => {
      if (!ticking) {
        ticking = true;
        requestAnimationFrame(onScroll);
      }
    };

    window.addEventListener('scroll', scheduleScroll, { passive: true });
    onScroll();

    const targets = Array.from(document.querySelectorAll('.rv'));
    if (reduce || !('IntersectionObserver' in window)) {
      targets.forEach((el) => el.classList.add('rv-in'));
      return () => window.removeEventListener('scroll', scheduleScroll);
    }

    document.documentElement.classList.add('rv-on');
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add('rv-in');
            io.unobserve(e.target);
          }
        });
      },
      { rootMargin: '0px 0px -8% 0px', threshold: 0.08 }
    );
    targets.forEach((el) => io.observe(el));

    // Safety fallback so nothing ever stays hidden
    const fallbackTimer = setTimeout(() => {
      targets.forEach((el) => {
        if (el.getBoundingClientRect().top < window.innerHeight) {
          el.classList.add('rv-in');
        }
      });
    }, 1200);

    return () => {
      window.removeEventListener('scroll', scheduleScroll);
      io.disconnect();
      clearTimeout(fallbackTimer);
    };
  }, []);

  return (
    <div className="app-layout">
      {/* Scroll progress bar matching reference .rt-progress */}
      <div className="rt-progress" ref={progressBarRef} aria-hidden="true" />

      {/* 1. Top Bar + Sticky Header */}
      <Header
        navMenu={siteData.navMenu}
        org={siteData.org}
        onOpenSearch={() => setSearchOpen(true)}
        onOpenInquiry={() => handleOpenInquiry('General Inquiry')}
      />

      {/* 2. Hero Banner Carousel */}
      <HeroSlider
        slides={siteData.heroSlides}
        org={siteData.org}
        onOpenInquiry={handleOpenInquiry}
      />

      {/* 3. Impact Strip (.rt-impact) */}
      <ImpactStrip
        org={siteData.org}
        pillarsCount={siteData.threePillars.length}
        coreValuesCount={siteData.coreValues.length}
      />

      {/* 4. About / Vision Spotlight (.rt-about) */}
      <VisionSpotlight
        data={siteData.spotlight}
        established={siteData.org.established}
      />

      {/* 5. Three Impact Pillars (.rt-programs) */}
      <ThreePillars pillars={siteData.threePillars} />

      {/* 6. Founders & Leadership (.rt-plans) */}
      <FoundersSection founders={siteData.founders} />

      {/* 7. Human Rights Core Framework (2 Posters + Core Values + Universal Rights) */}
      <InfographicsSection
        infographics={siteData.infographics}
        onOpenLightbox={handleOpenLightbox}
      />

      {/* 8. Come Join Us CTA Banner + Credentials Strip (.rt-join + .rt-certs) */}
      <JoinUsCTA
        joinUs={siteData.joinUs}
        org={siteData.org}
        onOpenInquiry={handleOpenInquiry}
      />

      {/* 9. Contact & Inquiry Section (.rt-contact) */}
      <ContactSection org={siteData.org} />

      {/* 10. Dark Footer (.rt-footer) */}
      <Footer org={siteData.org} />

      {/* Floating Back to Top Button (.rt-top) */}
      <button
        type="button"
        className={`rt-top ${showTop ? 'show' : ''}`}
        onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
        aria-label="Back to top"
      >
        <ArrowUp size={18} />
      </button>

      {/* Interactive Overlays */}
      <SearchModal
        isOpen={searchOpen}
        onClose={() => setSearchOpen(false)}
      />

      <LightboxModal
        isOpen={lightboxModal.isOpen}
        onClose={() => setLightboxModal({ ...lightboxModal, isOpen: false })}
        image={lightboxModal.image}
        title={lightboxModal.title}
        subtitle={lightboxModal.subtitle}
      />

      <InquiryModal
        isOpen={inquiryModal.isOpen}
        onClose={() => setInquiryModal({ ...inquiryModal, isOpen: false })}
        initialType={inquiryModal.initialType}
      />
    </div>
  );
}
