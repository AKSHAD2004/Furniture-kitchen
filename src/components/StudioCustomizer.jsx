import { useEffect, useRef, useState } from 'react';
import {
  STUDIO_COUNTERTOPS,
  STUDIO_FINISHES,
  STUDIO_LAYOUTS,
  formatINR
} from '../data/kitchenData';

function AnimatedPrice({ target }) {
  const [display, setDisplay] = useState(target);
  const currentRef = useRef(target);

  useEffect(() => {
    const startVal = currentRef.current;
    if (startVal === target) return;
    const duration = 380;
    const startTime = performance.now();
    let rafId;

    const tick = (now) => {
      const progress = Math.min((now - startTime) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      const next = Math.round(startVal + (target - startVal) * eased);
      currentRef.current = next;
      setDisplay(next);
      if (progress < 1) {
        rafId = requestAnimationFrame(tick);
      } else {
        currentRef.current = target;
        setDisplay(target);
      }
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [target]);

  return <>{formatINR(display)}</>;
}

export function StudioCustomizer({ onAddCustomBuild }) {
  const [selectedLayout, setSelectedLayout] = useState(STUDIO_LAYOUTS[0]);
  const [selectedFinish, setSelectedFinish] = useState(STUDIO_FINISHES[0]);
  const [selectedCounter, setSelectedCounter] = useState(STUDIO_COUNTERTOPS[0]);
  const [sizeFt, setSizeFt] = useState(12);
  const [ledOn, setLedOn] = useState(false);

  const stageRef = useRef(null);
  const previewImgRef = useRef(null);
  const priceElRef = useRef(null);
  const isFirstRender = useRef(true);

  const sizePremium = Math.max(0, (sizeFt - 10) * 22000);
  const totalPrice =
    selectedLayout.base + selectedFinish.add + selectedCounter.add + sizePremium;

  useEffect(() => {
    const stage = stageRef.current;
    if (!stage || !window.matchMedia('(pointer: fine)').matches) return;

    let ticking = false;
    let lastEvent = null;

    const onMove = (e) => {
      lastEvent = e;
      if (!ticking) {
        ticking = true;
        requestAnimationFrame(() => {
          ticking = false;
          if (!lastEvent) return;
          const rect = stage.getBoundingClientRect();
          const x = (lastEvent.clientX - rect.left) / rect.width - 0.5;
          const y = (lastEvent.clientY - rect.top) / rect.height - 0.5;
          stage.style.transform = `perspective(1100px) rotateY(${x * 3.5}deg) rotateX(${-y * 3.5}deg)`;
        });
      }
    };

    const onLeave = () => {
      lastEvent = null;
      stage.style.transform = '';
    };

    stage.addEventListener('mousemove', onMove, { passive: true });
    stage.addEventListener('mouseleave', onLeave);
    return () => {
      stage.removeEventListener('mousemove', onMove);
      stage.removeEventListener('mouseleave', onLeave);
    };
  }, []);

  useEffect(() => {
    if (isFirstRender.current) {
      isFirstRender.current = false;
      return;
    }
    const priceEl = priceElRef.current;
    if (!priceEl) return;
    priceEl.classList.remove('price-pop');
    void priceEl.offsetWidth;
    priceEl.classList.add('price-pop');
    const timer = setTimeout(() => priceEl.classList.remove('price-pop'), 260);
    return () => clearTimeout(timer);
  }, [totalPrice]);

  const handleLayoutSelect = (layoutObj) => {
    if (layoutObj.img !== selectedLayout.img && previewImgRef.current) {
      const img = previewImgRef.current;
      img.classList.remove('studio-img-swap');
      void img.offsetWidth;
      img.classList.add('studio-img-swap');
    }
    setSelectedLayout(layoutObj);
  };

  const handleAddBuild = () => {
    onAddCustomBuild({
      layout: selectedLayout.layout,
      finish: selectedFinish.name,
      counter: selectedCounter.name,
      sizeFt,
      price: totalPrice,
      image: selectedLayout.img
    });
  };

  return (
    <section className="section studio-section" id="studio">
      <div className="container">
        <div className="studio-wrapper reveal-up">
          <div className="studio-preview">
            <div ref={stageRef} className={`preview-stage${ledOn ? ' led-on' : ''}`}>
              <img
                ref={previewImgRef}
                src={selectedLayout.img}
                alt="Custom kitchen preview"
                loading="eager"
                decoding="async"
              />
              <div
                className="preview-tint"
                style={{ backgroundColor: selectedFinish.tint }}
              />
              <div className="preview-hud">
                <div className="hud-badge">
                  <span className="live-dot" aria-hidden="true" />
                  LIVE CONFIGURATOR
                </div>
                <button
                  type="button"
                  className={`led-toggle-btn${ledOn ? ' active' : ''}`}
                  aria-pressed={ledOn}
                  onClick={() => setLedOn((prev) => !prev)}
                >
                  <span className="led-dot" />
                  Ambient LED: <strong>{ledOn ? 'ON' : 'OFF'}</strong>
                </button>
              </div>
              <div className="countertop-bar">
                <div>
                  <span className="ct-label">
                    <span>{selectedLayout.layout}</span> ·{' '}
                    <span>{selectedFinish.name}</span> ·{' '}
                    <span>{selectedCounter.name}</span>
                  </span>
                </div>
                <div
                  className="ct-swatch"
                  title="Countertop Material Sample"
                  style={{ background: selectedCounter.color }}
                />
              </div>
            </div>
          </div>

          <div className="studio-controls">
            <div className="studio-header-row">
              <span className="section-tag">INTERACTIVE STUDIO</span>
              <button
                type="button"
                className="studio-reset-btn"
                onClick={() => {
                  handleLayoutSelect(STUDIO_LAYOUTS[0]);
                  setSelectedFinish(STUDIO_FINISHES[0]);
                  setSelectedCounter(STUDIO_COUNTERTOPS[0]);
                  setSizeFt(12);
                  setLedOn(false);
                }}
              >
                ↺ Reset Build
              </button>
            </div>
            <h2 className="section-title">
              Design Your <em>Dream</em> Kitchen
            </h2>
            <p className="studio-lead">
              Mix finishes, countertops, and dimensions in real time to get an instant modular
              estimate.
            </p>

            <div className="config-group">
              <label>1. Select Layout</label>
              <div className="chip-grid">
                {STUDIO_LAYOUTS.map((item) => (
                  <button
                    key={item.layout}
                    type="button"
                    className={`chip${selectedLayout.layout === item.layout ? ' active' : ''}`}
                    onClick={() => handleLayoutSelect(item)}
                  >
                    {item.label}
                  </button>
                ))}
              </div>
            </div>

            <div className="config-group">
              <label>
                2. Cabinet Finish <span className="selected-val">{selectedFinish.name}</span>
              </label>
              <div className="swatch-selector">
                {STUDIO_FINISHES.map((fin) => (
                  <button
                    key={fin.name}
                    type="button"
                    className={`swatch-btn${selectedFinish.name === fin.name ? ' active' : ''}`}
                    style={{ '--swatch': fin.swatch }}
                    title={fin.name}
                    onClick={() => setSelectedFinish(fin)}
                  />
                ))}
              </div>
            </div>

            <div className="config-group">
              <label>3. Countertop Surface</label>
              <div className="chip-grid">
                {STUDIO_COUNTERTOPS.map((ct) => (
                  <button
                    key={ct.name}
                    type="button"
                    className={`chip${selectedCounter.name === ct.name ? ' active' : ''}`}
                    onClick={() => setSelectedCounter(ct)}
                  >
                    {ct.name}
                  </button>
                ))}
              </div>
            </div>

            <div className="config-group">
              <label>
                4. Kitchen Width: <span className="selected-val">{sizeFt} ft</span>
              </label>
              <input
                type="range"
                min="8"
                max="22"
                value={sizeFt}
                className="range-slider"
                onChange={(e) => setSizeFt(Number(e.target.value))}
              />
              <div className="range-ticks">
                <span>8 ft (Compact)</span>
                <span>15 ft (Standard)</span>
                <span>22 ft (Villa)</span>
              </div>
            </div>

            <div className="studio-footer">
              <div className="estimate-box">
                <span>Estimated Modular Price</span>
                <strong ref={priceElRef}>
                  <AnimatedPrice target={totalPrice} />
                </strong>
                <small>Includes soft-close hardware &amp; installation</small>
              </div>
              <button
                type="button"
                className="btn btn-primary"
                onClick={handleAddBuild}
              >
                <span>Add Custom Build to Cart</span>
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4Z" />
                  <path d="M3 6h18" />
                </svg>
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
