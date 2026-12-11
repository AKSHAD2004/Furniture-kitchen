import { KITCHEN_PRODUCTS, formatINR } from '../data/kitchenData';

export function WishlistDrawer({
  isOpen,
  wishlist,
  onClose,
  onAddToCart,
  onToggleWishlist
}) {
  const savedProducts = wishlist
    .map((id) => KITCHEN_PRODUCTS.find((p) => p.id === id))
    .filter(Boolean);

  return (
    <>
      <div
        className={`drawer-backdrop${isOpen ? ' open' : ''}`}
        onClick={onClose}
      />
      <aside
        className={`cart-drawer${isOpen ? ' open' : ''}`}
        aria-label="Saved Designs"
      >
        <div className="drawer-header">
          <h3>Saved Designs ({wishlist.length})</h3>
          <button
            type="button"
            className="icon-btn"
            aria-label="Close saved designs"
            onClick={onClose}
          >
            ✕
          </button>
        </div>
        <div className="drawer-body">
          {!savedProducts.length ? (
            <div className="empty-state">
              <h4>No saved designs yet</h4>
              <p style={{ fontSize: '0.85rem', marginTop: '0.4rem' }}>
                Tap the heart icon on any kitchen collection to save it for later.
              </p>
            </div>
          ) : (
            savedProducts.map((p) => (
              <div key={p.id} className="cart-item">
                <img src={p.image} alt={p.name} />
                <div>
                  <div className="cart-item-title">{p.name}</div>
                  <div className="cart-item-sub">
                    {p.categoryLabel} · {formatINR(p.price)}
                  </div>
                  <div className="cart-item-row" style={{ marginTop: '0.4rem' }}>
                    <button
                      type="button"
                      className="add-btn"
                      onClick={() => onAddToCart(p.id)}
                    >
                      Move to Cart
                    </button>
                    <button
                      type="button"
                      className="remove-link"
                      onClick={() => onToggleWishlist(p.id)}
                    >
                      Remove
                    </button>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>
      </aside>
    </>
  );
}
