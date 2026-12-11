import { useMemo, useState } from 'react';
import {
  CATEGORY_STRIP_ITEMS,
  FILTER_PILLS,
  KITCHEN_PRODUCTS,
  formatINR
} from '../data/kitchenData';

export function CatalogSection({
  activeCategory,
  onCategoryChange,
  activeSort,
  onSortChange,
  searchQuery,
  wishlist,
  onToggleWishlist,
  onOpenProduct,
  onAddToCart
}) {
  const [recentlyAddedId, setRecentlyAddedId] = useState(null);

  const filteredProducts = useMemo(() => {
    let list = [...KITCHEN_PRODUCTS];

    if (activeCategory !== 'all') {
      list = list.filter((p) => p.category === activeCategory);
    }

    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      list = list.filter(
        (p) =>
          p.name.toLowerCase().includes(q) ||
          p.categoryLabel.toLowerCase().includes(q) ||
          p.description.toLowerCase().includes(q) ||
          p.finishes.some((f) => f.toLowerCase().includes(q))
      );
    }

    if (activeSort === 'price-asc') list.sort((a, b) => a.price - b.price);
    else if (activeSort === 'price-desc') list.sort((a, b) => b.price - a.price);
    else if (activeSort === 'rating') list.sort((a, b) => b.rating - a.rating);

    return list;
  }, [activeCategory, activeSort, searchQuery]);

  const handleStripClick = (catKey) => {
    onCategoryChange(catKey);
    const el = document.getElementById('collections');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  const handleAddClick = (productId) => {
    onAddToCart(productId, null);
    setRecentlyAddedId(productId);
    setTimeout(() => {
      setRecentlyAddedId((prev) => (prev === productId ? null : prev));
    }, 1100);
  };

  return (
    <>
      <section className="category-strip">
        <div className="container strip-grid">
          {CATEGORY_STRIP_ITEMS.map((item) => (
            <button
              key={item.key}
              type="button"
              className={`strip-card${activeCategory === item.key ? ' active' : ''}`}
              onClick={() => handleStripClick(item.key)}
            >
              <span className="strip-num">{item.num}</span>
              <div>
                <h3>{item.title}</h3>
                <p>{item.desc}</p>
              </div>
            </button>
          ))}
        </div>
      </section>

      <section className="section collections" id="collections">
        <div className="container">
          <div className="section-header reveal-up">
            <div>
              <span className="section-tag">CURATED CATALOG</span>
              <h2 className="section-title">
                Modular Kitchen <em>Collections</em>
              </h2>
            </div>
            <p className="section-sub">
              Precision-built in our automated facility. Select a base layout, customize finishes,
              or add modular units directly to your cart.
            </p>
          </div>

          <div className="catalog-controls reveal-up">
            <div className="filter-pills">
              {FILTER_PILLS.map((pill) => (
                <button
                  key={pill.key}
                  type="button"
                  className={`pill${activeCategory === pill.key ? ' active' : ''}`}
                  onClick={() => onCategoryChange(pill.key)}
                >
                  {pill.label}
                </button>
              ))}
            </div>

            <div className="sort-box">
              <label htmlFor="sortSelect">Sort:</label>
              <select
                id="sortSelect"
                value={activeSort}
                onChange={(e) => onSortChange(e.target.value)}
              >
                <option value="featured">Featured</option>
                <option value="price-asc">Price: Low to High</option>
                <option value="price-desc">Price: High to Low</option>
                <option value="rating">Top Rated</option>
              </select>
            </div>
          </div>

          <div className="product-grid">
            {!filteredProducts.length ? (
              <div className="empty-state" style={{ gridColumn: '1 / -1' }}>
                <h3>No modular kitchens matched &ldquo;{searchQuery}&rdquo;</h3>
                <p style={{ marginTop: '0.5rem' }}>
                  Try clearing your search or selecting &ldquo;All Designs&rdquo;.
                </p>
              </div>
            ) : (
              filteredProducts.map((p, idx) => {
                const isSaved = wishlist.includes(p.id);
                const emi = Math.round(p.price / 24);
                const isAdded = recentlyAddedId === p.id;
                return (
                  <article
                    key={`${activeCategory}-${activeSort}-${p.id}`}
                    className="product-card"
                    style={{ animationDelay: `${idx * 65}ms` }}
                  >
                    <div className="product-media" onClick={() => onOpenProduct(p.id)}>
                      <img src={p.image} alt={p.name} decoding="async" />
                      <span className="product-badge">{p.badge}</span>
                      <button
                        type="button"
                        className={`wishlist-toggle${isSaved ? ' saved' : ''}`}
                        aria-label="Save design"
                        onClick={(e) => {
                          e.stopPropagation();
                          onToggleWishlist(p.id);
                        }}
                      >
                        {isSaved ? '♥' : '♡'}
                      </button>
                      <button
                        type="button"
                        className="quick-view-pill"
                        onClick={(e) => {
                          e.stopPropagation();
                          onOpenProduct(p.id);
                        }}
                      >
                        Quick View
                      </button>
                    </div>
                    <div className="product-body">
                      <div className="product-meta-top">
                        <span>
                          {p.categoryLabel} · {p.dims}
                        </span>
                        <span className="product-rating">
                          ★ {p.rating} ({p.reviews})
                        </span>
                      </div>
                      <h3 className="product-title" onClick={() => onOpenProduct(p.id)}>
                        {p.name}
                      </h3>
                      <p className="product-desc">{p.description}</p>
                      <div className="product-swatches">
                        {p.swatches.map((hex) => (
                          <span
                            key={hex}
                            className="mini-swatch"
                            style={{ background: hex }}
                          />
                        ))}
                        <span
                          style={{
                            fontSize: '0.74rem',
                            color: 'var(--ink-light)',
                            marginLeft: '4px'
                          }}
                        >
                          {p.finishes.length} finishes
                        </span>
                      </div>
                      <div className="product-footer">
                        <div className="price-wrap">
                          <strong>{formatINR(p.price)}</strong>
                          <small>From {formatINR(emi)}/mo · Installed</small>
                        </div>
                        <button
                          type="button"
                          className={`add-btn${isAdded ? ' added' : ''}`}
                          onClick={() => handleAddClick(p.id)}
                        >
                          {isAdded ? '✓ Added' : '+ Add to Cart'}
                        </button>
                      </div>
                    </div>
                  </article>
                );
              })
            )}
          </div>
        </div>
      </section>
    </>
  );
}
