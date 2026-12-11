import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { CatalogSection } from './components/CatalogSection';
import { StudioCustomizer } from './components/StudioCustomizer';
import {
  ConsultationSection,
  CraftsmanshipSection,
  Footer,
  ReviewsSection
} from './components/CraftsmanshipAndReviews';
import { CartDrawer } from './components/CartDrawer';
import { WishlistDrawer } from './components/WishlistDrawer';
import { ProductModal } from './components/ProductModal';
import { CheckoutModal } from './components/CheckoutModal';
import { KITCHEN_PRODUCTS, PRELOAD_IMAGES } from './data/kitchenData';

function readStorage(key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch {
    return fallback;
  }
}

export default function App() {
  const [activeCategory, setActiveCategory] = useState('all');
  const [activeSort, setActiveSort] = useState('featured');
  const [searchQuery, setSearchQuery] = useState('');

  const [cart, setCart] = useState(() => readStorage('dream_kitchen_cart', []));
  const [wishlist, setWishlist] = useState(() => readStorage('dream_kitchen_wishlist', []));

  const [cartOpen, setCartOpen] = useState(false);
  const [wishlistOpen, setWishlistOpen] = useState(false);
  const [modalProductId, setModalProductId] = useState(null);
  const [checkoutOpen, setCheckoutOpen] = useState(false);

  const [badgeBounceKey, setBadgeBounceKey] = useState(0);
  const [toastMsg, setToastMsg] = useState('');
  const [toastVisible, setToastVisible] = useState(false);
  const [showBackToTop, setShowBackToTop] = useState(false);
  const toastTimerRef = useRef(null);

  const showToast = useCallback((msg) => {
    setToastMsg(msg);
    setToastVisible(true);
    clearTimeout(toastTimerRef.current);
    toastTimerRef.current = setTimeout(() => setToastVisible(false), 2800);
  }, []);

  useEffect(() => {
    localStorage.setItem('dream_kitchen_cart', JSON.stringify(cart));
  }, [cart]);

  useEffect(() => {
    localStorage.setItem('dream_kitchen_wishlist', JSON.stringify(wishlist));
  }, [wishlist]);

  useEffect(() => {
    PRELOAD_IMAGES.forEach((src) => {
      const img = new Image();
      img.src = src;
      if (img.decode) {
        img.decode().catch(() => {});
      }
    });

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.05, rootMargin: '0px 0px -30px 0px' }
    );

    document.querySelectorAll('.reveal-up, .reveal-scale').forEach((el) => observer.observe(el));

    const onScroll = () => setShowBackToTop(window.scrollY > 520);
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();

    return () => {
      observer.disconnect();
      window.removeEventListener('scroll', onScroll);
    };
  }, []);

  const totalCartCount = useMemo(
    () => cart.reduce((sum, item) => sum + item.qty, 0),
    [cart]
  );

  const cartSubtotal = useMemo(
    () => cart.reduce((sum, item) => sum + item.price * item.qty, 0),
    [cart]
  );

  const handleAddToCart = useCallback(
    (productId, customFinish = null, openDrawerAfter = false) => {
      const product = KITCHEN_PRODUCTS.find((p) => p.id === productId);
      if (!product) return;
      const finish = customFinish || product.finishes[0];
      const key = `${product.id}__${finish}`;

      setCart((prev) => {
        const existing = prev.find((item) => item.key === key);
        if (existing) {
          return prev.map((item) =>
            item.key === key ? { ...item, qty: item.qty + 1 } : item
          );
        }
        return [
          ...prev,
          {
            key,
            id: product.id,
            name: product.name,
            finish,
            price: product.price,
            image: product.image,
            qty: 1
          }
        ];
      });

      setBadgeBounceKey((k) => k + 1);
      showToast(`Added "${product.name}" (${finish}) to cart`);
      if (openDrawerAfter) setCartOpen(true);
    },
    [showToast]
  );

  const handleAddCustomBuild = useCallback(
    ({ layout, finish, counter, sizeFt, price, image }) => {
      const customSpec = `${finish} · ${counter} · ${sizeFt} ft`;
      const key = `custom__${layout}__${customSpec}`;

      setCart((prev) => {
        const existing = prev.find((item) => item.key === key);
        if (existing) {
          return prev.map((item) =>
            item.key === key ? { ...item, qty: item.qty + 1 } : item
          );
        }
        return [
          ...prev,
          {
            key,
            id: 'custom-studio',
            name: `Custom ${layout}`,
            finish: customSpec,
            price,
            image,
            qty: 1
          }
        ];
      });

      setBadgeBounceKey((k) => k + 1);
      setCartOpen(true);
      showToast('Custom kitchen build added to cart!');
    },
    [showToast]
  );

  const handleToggleWishlist = useCallback(
    (productId) => {
      setWishlist((prev) => {
        if (prev.includes(productId)) {
          showToast('Removed from saved designs');
          return prev.filter((id) => id !== productId);
        }
        showToast('Saved to your kitchen wishlist');
        return [...prev, productId];
      });
    },
    [showToast]
  );

  const handleUpdateQty = useCallback((key, delta) => {
    setCart((prev) =>
      prev
        .map((item) => (item.key === key ? { ...item, qty: item.qty + delta } : item))
        .filter((item) => item.qty > 0)
    );
  }, []);

  const handleRemoveCartItem = useCallback((key) => {
    setCart((prev) => prev.filter((item) => item.key !== key));
  }, []);

  const handleProceedToCheckout = useCallback(() => {
    if (!cart.length) {
      showToast('Add a kitchen module before checking out');
      return;
    }
    setCartOpen(false);
    setCheckoutOpen(true);
  }, [cart.length, showToast]);

  const modalProduct = useMemo(
    () => KITCHEN_PRODUCTS.find((p) => p.id === modalProductId) || null,
    [modalProductId]
  );

  return (
    <>
      <Navbar
        cartCount={totalCartCount}
        wishlistCount={wishlist.length}
        badgeBounceKey={badgeBounceKey}
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
        onOpenCart={() => setCartOpen(true)}
        onOpenWishlist={() => setWishlistOpen(true)}
      />

      <main>
        <Hero />

        <CatalogSection
          activeCategory={activeCategory}
          onCategoryChange={setActiveCategory}
          activeSort={activeSort}
          onSortChange={setActiveSort}
          searchQuery={searchQuery}
          wishlist={wishlist}
          onToggleWishlist={handleToggleWishlist}
          onOpenProduct={(id) => setModalProductId(id)}
          onAddToCart={(id, finish) => handleAddToCart(id, finish, false)}
        />

        <StudioCustomizer onAddCustomBuild={handleAddCustomBuild} />

        <CraftsmanshipSection />

        <ReviewsSection />

        <ConsultationSection
          onBookConsultation={(name) =>
            showToast(`Thank you, ${name}! Your 3D design session is booked.`)
          }
        />
      </main>

      <Footer />

      <ProductModal
        product={modalProduct}
        isSaved={modalProduct ? wishlist.includes(modalProduct.id) : false}
        onClose={() => setModalProductId(null)}
        onAddToCart={(id, finish) => handleAddToCart(id, finish, true)}
        onToggleWishlist={handleToggleWishlist}
      />

      <CartDrawer
        isOpen={cartOpen}
        cart={cart}
        totalCount={totalCartCount}
        subtotal={cartSubtotal}
        onClose={() => setCartOpen(false)}
        onUpdateQty={handleUpdateQty}
        onRemoveItem={handleRemoveCartItem}
        onCheckout={handleProceedToCheckout}
      />

      <WishlistDrawer
        isOpen={wishlistOpen}
        wishlist={wishlist}
        onClose={() => setWishlistOpen(false)}
        onAddToCart={(id) => handleAddToCart(id, null, false)}
        onToggleWishlist={handleToggleWishlist}
      />

      <CheckoutModal
        isOpen={checkoutOpen}
        totalAmount={cartSubtotal}
        onClose={() => setCheckoutOpen(false)}
        onConfirmOrder={() => setCart([])}
      />

      <div
        className={`toast${toastVisible ? ' show' : ''}`}
        role="status"
        aria-live="polite"
      >
        {toastMsg}
      </div>

      <button
        type="button"
        className={`back-to-top${showBackToTop ? ' visible' : ''}`}
        aria-label="Back to top"
        title="Back to top"
        onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
      >
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2">
          <path d="m18 15-6-6-6 6" />
        </svg>
      </button>
    </>
  );
}
