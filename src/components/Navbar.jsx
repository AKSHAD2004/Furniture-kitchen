import { useEffect, useRef, useState } from 'react';

export function Navbar({
  cartCount,
  wishlistCount,
  badgeBounceKey,
  searchQuery,
  onSearchChange,
  onOpenCart,
  onOpenWishlist
}) {
  const [scrolled, setScrolled] = useState(false);
  const [scrollRatio, setScrollRatio] = useState(0);
  const [activeSection, setActiveSection] = useState('');
  const [searchOpen, setSearchOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const searchInputRef = useRef(null);
  const cartBadgeRef = useRef(null);

  useEffect(() => {
    let ticking = false;
    const sectionIds = ['collections', 'studio', 'craftsmanship', 'reviews', 'consultation'];
    const updateOnScroll = () => {
      ticking = false;
      const scrollY = window.scrollY;
      setScrolled(scrollY > 20);
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      setScrollRatio(docHeight > 0 ? Math.min(1, Math.max(0, scrollY / docHeight)) : 0);

      let current = '';
      for (const id of sectionIds) {
        const el = document.getElementById(id);
        if (el) {
          const top = el.getBoundingClientRect().top;
          if (top <= 160) current = id;
        }
      }
      setActiveSection(current);
    };
    const onScroll = () => {
      if (!ticking) {
        ticking = true;
        requestAnimationFrame(updateOnScroll);
      }
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    updateOnScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (searchOpen && searchInputRef.current) {
      searchInputRef.current.focus();
    }
  }, [searchOpen]);

  useEffect(() => {
    if (!badgeBounceKey || !cartBadgeRef.current) return;
    const el = cartBadgeRef.current;
    el.classList.remove('badge-bounce');
    void el.offsetWidth;
    el.classList.add('badge-bounce');
  }, [badgeBounceKey]);

  const closeMobile = () => setMobileMenuOpen(false);

  return (
    <>
      <div
        className="scroll-progress"
        aria-hidden="true"
        style={{ transform: `scaleX(${scrollRatio})` }}
      />

      <div className="announcement-bar">
        <div className="announcement-track">
          <span>✦ Complimentary 3D Kitchen Design Consultation</span>
          <span>✦ 10-Year Structural &amp; Hardware Warranty</span>
          <span>✦ 45-Day Guaranteed Precision Installation</span>
          <span>✦ German Blum Soft-Close Hardware Standard</span>
          <span>✦ Complimentary 3D Kitchen Design Consultation</span>
          <span>✦ 10-Year Structural &amp; Hardware Warranty</span>
        </div>
      </div>

      <header className={`navbar${scrolled ? ' scrolled' : ''}`}>
        <div className="container nav-inner">
          <a href="#" className="brand" aria-label="Dream Modular Kitchen Furniture Home">
            <span className="brand-mark">D</span>
            <div className="brand-text">
              <span className="brand-name">DREAM</span>
              <span className="brand-sub">MODULAR KITCHEN FURNITURE</span>
            </div>
          </a>

          <nav className={`nav-links${mobileMenuOpen ? ' open' : ''}`}>
            <a href="#collections" className={activeSection === 'collections' ? 'active' : ''} onClick={closeMobile}>Collections</a>
            <a href="#studio" className={activeSection === 'studio' ? 'active' : ''} onClick={closeMobile}>3D Studio</a>
            <a href="#craftsmanship" className={activeSection === 'craftsmanship' ? 'active' : ''} onClick={closeMobile}>Craftsmanship</a>
            <a href="#reviews" className={activeSection === 'reviews' ? 'active' : ''} onClick={closeMobile}>Stories</a>
            <a href="#consultation" className={activeSection === 'consultation' ? 'active' : ''} onClick={closeMobile}>Book Design</a>
          </nav>

          <div className="nav-actions">
            <button
              type="button"
              className="icon-btn"
              aria-label="Search kitchens"
              title="Search"
              onClick={() => setSearchOpen((prev) => !prev)}
            >
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
                <circle cx="11" cy="11" r="8" />
                <path d="m21 21-4.3-4.3" />
              </svg>
            </button>
            <button
              type="button"
              className="icon-btn"
              aria-label="Saved designs"
              title="Saved Designs"
              onClick={onOpenWishlist}
            >
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
                <path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z" />
              </svg>
              <span className="badge">{wishlistCount}</span>
            </button>
            <button
              type="button"
              className="cart-trigger"
              aria-label="Open shopping cart"
              onClick={onOpenCart}
            >
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
                <path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4Z" />
                <path d="M3 6h18" />
                <path d="M16 10a4 4 0 0 1-8 0" />
              </svg>
              <span>Cart</span>
              <span className="badge badge-dark" ref={cartBadgeRef}>
                {cartCount}
              </span>
            </button>
            <button
              type="button"
              className={`mobile-menu-btn${mobileMenuOpen ? ' open' : ''}`}
              aria-label="Toggle menu"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
            >
              <span />
              <span />
            </button>
          </div>
        </div>

        <div className={`search-bar-drawer${searchOpen ? ' open' : ''}`}>
          <div className="container search-bar-inner">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
              <circle cx="11" cy="11" r="8" />
              <path d="m21 21-4.3-4.3" />
            </svg>
            <input
              ref={searchInputRef}
              type="text"
              value={searchQuery}
              onChange={(e) => onSearchChange(e.target.value)}
              placeholder="Search island kitchens, sage matte, walnut pantry, marble..."
            />
            <button type="button" className="text-btn" onClick={() => onSearchChange('')}>
              Clear
            </button>
          </div>
        </div>
      </header>
    </>
  );
}
