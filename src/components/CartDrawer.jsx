import { formatINR } from '../data/kitchenData';

export function CartDrawer({
  isOpen,
  cart,
  totalCount,
  subtotal,
  onClose,
  onUpdateQty,
  onRemoveItem,
  onCheckout
}) {
  return (
    <>
      <div
        className={`drawer-backdrop${isOpen ? ' open' : ''}`}
        onClick={onClose}
      />
      <aside
        className={`cart-drawer${isOpen ? ' open' : ''}`}
        aria-label="Shopping Cart"
      >
        <div className="drawer-header">
          <h3>Your Kitchen Cart ({totalCount})</h3>
          <button
            type="button"
            className="icon-btn"
            aria-label="Close cart"
            onClick={onClose}
          >
            ✕
          </button>
        </div>

        <div className="drawer-body">
          {!cart.length ? (
            <div className="empty-state">
              <p style={{ fontSize: '2rem', marginBottom: '0.5rem' }}>🛋️</p>
              <h4>Your kitchen cart is empty</h4>
              <p style={{ fontSize: '0.85rem', marginTop: '0.4rem' }}>
                Explore our modular collections or customize a layout in the 3D Studio.
              </p>
            </div>
          ) : (
            cart.map((item) => (
              <div key={item.key} className="cart-item">
                <img src={item.image} alt={item.name} />
                <div>
                  <div className="cart-item-title">{item.name}</div>
                  <div className="cart-item-sub">{item.finish}</div>
                  <div className="cart-item-row">
                    <div className="qty-control">
                      <button
                        type="button"
                        aria-label="Decrease quantity"
                        onClick={() => onUpdateQty(item.key, -1)}
                      >
                        −
                      </button>
                      <span>{item.qty}</span>
                      <button
                        type="button"
                        aria-label="Increase quantity"
                        onClick={() => onUpdateQty(item.key, 1)}
                      >
                        +
                      </button>
                    </div>
                    <strong>{formatINR(item.price * item.qty)}</strong>
                  </div>
                  <button
                    type="button"
                    className="remove-link"
                    onClick={() => onRemoveItem(item.key)}
                  >
                    Remove
                  </button>
                </div>
              </div>
            ))
          )}
        </div>

        <div className="drawer-footer">
          <div className="cart-perk">✦ Includes Free 3D Floor-Plan &amp; Installation</div>
          <div className="summary-row">
            <span>Subtotal</span>
            <strong>{formatINR(subtotal)}</strong>
          </div>
          <div className="summary-row muted">
            <span>3D Design &amp; Site Measurement</span>
            <span>FREE</span>
          </div>
          <button
            type="button"
            className="btn btn-primary btn-full"
            onClick={onCheckout}
          >
            Proceed to Order &amp; 3D Review
          </button>
        </div>
      </aside>
    </>
  );
}
