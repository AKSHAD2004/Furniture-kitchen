import { useEffect, useRef, useState } from 'react';
import { KITCHEN_PRODUCTS, formatINR } from '../data/kitchenData';

const HERO_SLIDES = KITCHEN_PRODUCTS.slice(0, 4);

function AnimatedCounter({ target }) {
  const [value, setValue] = useState(0);

  useEffect(() => {
    let rafId;
    const duration = 1400;
    const start = performance.now();

    const tick = (now) => {
      const progress = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setValue(Math.floor(eased * target));
      if (progress < 1) {
        rafId = requestAnimationFrame(tick);
      } else {
        setValue(target);
      }
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [target]);

  return <strong className="counter">{value.toLocaleString('en-US')}</strong>;
}

export function Hero() {
  const frameRef = useRef(null);
  const [activeSlide, setActiveSlide] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  useEffect(() => {
    if (isPaused) return;
    const timer = setInterval(() => {
      setActiveSlide((prev) => (prev + 1) % HERO_SLIDES.length);
    }, 4200);
    return () => clearInterval(timer);
  }, [isPaused]);

  useEffect(() => {
    const heroFrame = frameRef.current;
    if (!heroFrame || !window.matchMedia('(pointer: fine)').matches) return;

    let tiltTicking = false;
    let lastEvent = null;

    const onMouseMove = (e) => {
      lastEvent = e;
      if (!tiltTicking) {
        tiltTicking = true;
        requestAnimationFrame(() => {
          tiltTicking = false;
          if (!lastEvent) return;
          const rect = heroFrame.getBoundingClientRect();
          const x = (lastEvent.clientX - rect.left) / rect.width - 0.5;
          const y = (lastEvent.clientY - rect.top) / rect.height - 0.5;
          heroFrame.style.transform = `perspective(1000px) rotateY(${x * 4}deg) rotateX(${-y * 4}deg)`;
        });
      }
    };

    const onMouseLeave = () => {
      lastEvent = null;
      heroFrame.style.transform = '';
    };

    heroFrame.addEventListener('mousemove', onMouseMove, { passive: true });
    heroFrame.addEventListener('mouseleave', onMouseLeave);
    return () => {
      heroFrame.removeEventListener('mousemove', onMouseMove);
      heroFrame.removeEventListener('mouseleave', onMouseLeave);
    };
  }, []);

  const currentKitchen = HERO_SLIDES[activeSlide];

  return (
    <>
      <section className="hero">
        <div className="hero-bg-shapes">
          <div className="glow-orb orb-1" />
          <div className="glow-orb orb-2" />
          <div className="hero-particles" aria-hidden="true">
            <span className="mote mote-1" />
            <span className="mote mote-2" />
            <span className="mote mote-3" />
            <span className="mote mote-4" />
            <span className="mote mote-5" />
          </div>
        </div>

        <div className="container hero-grid">
          <div className="hero-content">
            <div className="eyebrow reveal-up">
              <span className="dot" />
              2026 ARCHITECTURAL COLLECTION
            </div>
            <h1 className="hero-title reveal-up delay-1">
              <span className="hero-title-kicker">Crafted for the</span>
              <span className="hero-title-main">
                <em>Heart</em> of Your Home.
              </span>
            </h1>
            <p className="hero-desc reveal-up delay-2">
              Discover bespoke modular kitchen furniture engineered with German soft-close precision,
              anti-fingerprint matte lacquers, and timeless natural stone.
            </p>
            <div className="hero-ctas reveal-up delay-3">
              <a href="#collections" className="btn btn-primary btn-hero-cta">
                <span>Explore Collections</span>
                <svg
                  className="cta-arrow"
                  width="18"
                  height="18"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                >
                  <path d="M5 12h14" />
                  <path d="m12 5 7 7-7 7" />
                </svg>
              </a>
              <a href="#studio" className="btn btn-outline">
                <span>Customize Finishes</span>
              </a>
            </div>

            <div className="hero-metrics reveal-up delay-4">
              <div className="metric">
                <AnimatedCounter target={1850} />
                <span>+</span>
                <p>Kitchens Installed</p>
              </div>
              <div className="metric-divider" />
              <div className="metric">
                <AnimatedCounter target={10} />
                <span> Yrs</span>
                <p>Structural Warranty</p>
              </div>
              <div className="metric-divider" />
              <div className="metric">
                <AnimatedCounter target={45} />
                <span> Days</span>
                <p>Factory to Home</p>
              </div>
            </div>
          </div>

          <div
            className="hero-visual reveal-scale delay-2"
            onMouseEnter={() => setIsPaused(true)}
            onMouseLeave={() => setIsPaused(false)}
          >
            <div className="hero-image-frame" ref={frameRef}>
              {HERO_SLIDES.map((slide, idx) => (
                <img
                  key={slide.id}
                  src={slide.image}
                  alt={slide.name}
                  className={`hero-img hero-slide-img${idx === activeSlide ? ' active' : ''}`}
                  fetchPriority={idx === 0 ? 'high' : 'auto'}
                  decoding="async"
                />
              ))}
              <div className="hero-img-overlay" />

              <div className="hero-slide-controls" aria-label="Featured kitchen slides">
                {HERO_SLIDES.map((slide, idx) => (
                  <button
                    key={slide.id}
                    type="button"
                    aria-label={`Show ${slide.name}`}
                    className={`hero-slide-dot${idx === activeSlide ? ' active' : ''}`}
                    onClick={() => setActiveSlide(idx)}
                  >
                    {idx === activeSlide && !isPaused && <span className="hero-slide-progress" />}
                  </button>
                ))}
              </div>
            </div>

            <div className="floating-card card-top float-anim">
              <div className="fc-icon fc-icon-spin">✦</div>
              <div key={currentKitchen.id} className="fc-swap-anim">
                <span className="fc-label">Featured Layout · Live</span>
                <strong>{currentKitchen.name}</strong>
              </div>
            </div>

            <div className="floating-card card-bottom float-anim-slow">
              <div className="swatch-row">
                {currentKitchen.swatches.map((hex) => (
                  <span key={hex} className="swatch-dot" style={{ background: hex }} />
                ))}
              </div>
              <div key={`${currentKitchen.id}-price`} className="fc-swap-anim">
                <span className="fc-label">Starting From</span>
                <strong>{formatINR(currentKitchen.price)} · Ready to Configure</strong>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="partners-ribbon" aria-label="Material and Hardware Partners">
        <div className="container partners-inner">
          <span className="partners-label">ENGINEERED WITH WORLD-CLASS PARTNERS</span>
          <div className="partners-logos">
            <span>BLUM · AUSTRIA</span>
            <span>FENIX NTM · ITALY</span>
            <span>CAESARSTONE</span>
            <span>HÄFELE · GERMANY</span>
            <span>BWP MARINE GRADE</span>
          </div>
        </div>
      </section>
    </>
  );
}
