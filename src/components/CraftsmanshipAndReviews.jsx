import { useState } from 'react';
import { REVIEWS } from '../data/kitchenData';

export function CraftsmanshipSection() {
  return (
    <section className="section craftsmanship" id="craftsmanship">
      <div className="container">
        <div className="section-header reveal-up">
          <div>
            <span className="section-tag">ENGINEERING &amp; MATERIALS</span>
            <h2 className="section-title">
              Built to <em>Outlast</em> Trends
            </h2>
          </div>
          <p className="section-sub">
            Every cabinet is CNC-precision cut, sealed with PUR waterproof edge-banding, and
            fitted with lifetime-tested hardware.
          </p>
        </div>

        <div className="bento-grid">
          <div className="bento-card bento-large reveal-up">
            <img
              src="/assets/images/kitchen-pantry.jpg"
              alt="Pull-out pantry and cutlery organizer"
              loading="eager"
              decoding="async"
            />
            <div className="bento-overlay">
              <span className="bento-tag">GERMAN HARDWARE</span>
              <h3>Whisper-Quiet Soft-Close Systems</h3>
              <p>
                Tested for 100,000+ open/close cycles with full-extension pull-out pantries and
                walnut cutlery inserts.
              </p>
            </div>
          </div>

          <div className="bento-card bento-dark reveal-up delay-1">
            <span className="bento-icon">◈</span>
            <h3>Boiling Water Proof Marine Ply</h3>
            <p>
              18mm BWP-grade calibrated plywood core resists moisture, warping, and humid coastal
              climates.
            </p>
          </div>

          <div className="bento-card bento-warm reveal-up delay-2">
            <span className="bento-icon">✦</span>
            <h3>Anti-Fingerprint Nano Matte</h3>
            <p>
              Velvet-touch Italian acrylic &amp; super-matte laminates with thermal micro-scratch
              healing.
            </p>
          </div>

          <div className="bento-card bento-wide reveal-up delay-1">
            <div className="bento-wide-inner">
              <div>
                <span className="bento-tag">ZERO-STRESS PROCESS</span>
                <h3>From 3D Render to Installed Reality in 45 Days</h3>
                <p>
                  Laser site measurement, factory CNC manufacturing, and dust-free modular
                  assembly by certified technicians.
                </p>
              </div>
              <a href="#consultation" className="btn btn-outline">
                Book Free Site Visit
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export function ReviewsSection() {
  return (
    <section className="section reviews-section" id="reviews">
      <div className="container">
        <div className="section-header center reveal-up">
          <span className="section-tag">HOMEOWNER STORIES</span>
          <h2 className="section-title">
            Loved by <em>Modern</em> Homes
          </h2>
        </div>

        <div className="reviews-grid">
          {REVIEWS.map((r, i) => (
            <article
              key={r.initials}
              className={`review-card reveal-up${i > 0 ? ` delay-${i}` : ''}`}
            >
              <div className="stars">★★★★★</div>
              <p>{r.quote}</p>
              <div className="reviewer">
                <div className="avatar">{r.initials}</div>
                <div>
                  <strong>{r.name}</strong>
                  <span>{r.meta}</span>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export function ConsultationSection({ onBookConsultation }) {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [layout, setLayout] = useState('Island Kitchen');
  const [notes, setNotes] = useState('');
  const [bookedName, setBookedName] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    const submittedName = name;
    onBookConsultation(submittedName);
    setBookedName(submittedName);
    setName('');
    setPhone('');
    setEmail('');
    setLayout('Island Kitchen');
    setNotes('');
  };

  return (
    <section className="section consultation-section" id="consultation">
      <div className="container">
        <div className="consult-card reveal-up">
          <div className="consult-copy">
            <span className="section-tag">COMPLIMENTARY SERVICE</span>
            <h2>
              Book Your Free <em>3D Kitchen</em> Design Session
            </h2>
            <p>
              Share your kitchen dimensions and preferred layout. Our senior interior architect
              will prepare a photorealistic 3D render and itemized quote within 48 hours.
            </p>
            <ul className="consult-perks">
              <li>✓ Laser floor-plan &amp; plumbing alignment check</li>
              <li>✓ Physical finish &amp; stone sample box shipped free</li>
              <li>✓ Transparent modular pricing with no hidden fees</li>
            </ul>
          </div>

          {bookedName ? (
            <div className="consult-booked-card">
              <div className="consult-booked-icon">✓</div>
              <h3>3D Session Scheduled, {bookedName}!</h3>
              <p>
                Our senior kitchen architect has received your request and will share your
                photorealistic 3D render and itemized quote within 48 hours.
              </p>
              <button
                type="button"
                className="btn btn-outline"
                onClick={() => setBookedName('')}
              >
                Book Another Session
              </button>
            </div>
          ) : (
            <form className="consult-form" onSubmit={handleSubmit}>
            <div className="form-row">
              <div className="field">
                <label htmlFor="cName">Full Name</label>
                <input
                  type="text"
                  id="cName"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="e.g. Ananya Sharma"
                />
              </div>
              <div className="field">
                <label htmlFor="cPhone">Phone / WhatsApp</label>
                <input
                  type="tel"
                  id="cPhone"
                  required
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="+91 98765 43210"
                />
              </div>
            </div>
            <div className="form-row">
              <div className="field">
                <label htmlFor="cEmail">Email Address</label>
                <input
                  type="email"
                  id="cEmail"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="ananya@example.com"
                />
              </div>
              <div className="field">
                <label htmlFor="cLayout">Preferred Layout</label>
                <select
                  id="cLayout"
                  value={layout}
                  onChange={(e) => setLayout(e.target.value)}
                >
                  <option>Island Kitchen</option>
                  <option>L-Shape Kitchen</option>
                  <option>U-Shape Kitchen</option>
                  <option>Parallel Galley</option>
                </select>
              </div>
            </div>
            <div className="field">
              <label htmlFor="cNotes">Kitchen Size or Notes (Optional)</label>
              <textarea
                id="cNotes"
                rows="2"
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                placeholder="12x10 ft space, looking for matte sage + island seating..."
              />
            </div>
            <button type="submit" className="btn btn-primary btn-full">
              Schedule Free 3D Consultation
            </button>
          </form>
          )}
        </div>
      </div>
    </section>
  );
}

export function Footer() {
  return (
    <footer className="footer">
      <div className="container footer-grid">
        <div className="footer-brand">
          <a href="#" className="brand">
            <span className="brand-mark">D</span>
            <div className="brand-text">
              <span className="brand-name">DREAM</span>
              <span className="brand-sub">MODULAR KITCHEN FURNITURE</span>
            </div>
          </a>
          <p>
            Architectural modular kitchen furniture engineered for modern living, timeless warmth,
            and effortless daily cooking.
          </p>
        </div>
        <div>
          <h4>Collections</h4>
          <ul>
            <li><a href="#collections">Island Kitchens</a></li>
            <li><a href="#collections">L-Shape Systems</a></li>
            <li><a href="#collections">U-Shape Suites</a></li>
            <li><a href="#collections">Tall Pantries</a></li>
          </ul>
        </div>
        <div>
          <h4>Studio</h4>
          <ul>
            <li><a href="#studio">3D Finish Customizer</a></li>
            <li><a href="#craftsmanship">Materials &amp; Hardware</a></li>
            <li><a href="#consultation">Book Site Visit</a></li>
            <li><a href="#reviews">Client Homes</a></li>
          </ul>
        </div>
        <div>
          <h4>Showroom &amp; Support</h4>
          <ul>
            <li>hello@dreamkitchens.studio</li>
            <li>+91 1800 555 0194</li>
            <li>Mon – Sun: 10 AM – 8 PM</li>
          </ul>
        </div>
      </div>
      <div className="container footer-bottom">
        <span>© 2026 Dream Modular Kitchen Furniture. All rights reserved.</span>
        <span>10-Year Structural Warranty · Free 3D Design</span>
      </div>
    </footer>
  );
}
