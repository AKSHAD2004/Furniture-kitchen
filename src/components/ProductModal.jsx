import { useEffect, useState } from 'react';
import { formatINR } from '../data/kitchenData';

export function ProductModal({
  product,
  isSaved,
  onClose,
  onAddToCart,
  onToggleWishlist
}) {
  const [selectedFinish, setSelectedFinish] = useState('');

  useEffect(() => {
    if (product) {
      setSelectedFinish(product.finishes[0]);
    }
  }, [product]);

  if (!product) {
    return (
      <div className="modal-backdrop">
        <div className="modal-card product-modal" role="dialog" aria-modal="true" />
      </div>
    );
  }

  return (
    <div
      className="modal-backdrop open"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div
        className="modal-card product-modal"
        role="dialog"
        aria-modal="true"
        aria-labelledby="modalTitle"
      >
        <button
          type="button"
          className="modal-close"
          aria-label="Close modal"
          onClick={onClose}
        >
          ✕
        </button>
        <div className="modal-grid">
          <div className="modal-img-wrap">
            <img src={product.image} alt={product.name} />
            <span className="modal-badge">{product.badge}</span>
          </div>
          <div className="modal-info">
            <span className="section-tag">{product.categoryLabel.toUpperCase()}</span>
            <h2 id="modalTitle">{product.name}</h2>
            <div className="modal-rating">
              ★★★★★ ({product.rating} · {product.reviews} reviews)
            </div>
            <div className="modal-price">{formatINR(product.price)}</div>
            <p className="modal-desc">{product.description}</p>

            <div className="modal-specs">
              <div>
                <span>Dimensions</span>
                <strong>{product.dims}</strong>
              </div>
              <div>
                <span>Core Material</span>
                <strong>{product.core}</strong>
              </div>
              <div>
                <span>Hardware</span>
                <strong>Blum Soft-Close</strong>
              </div>
              <div>
                <span>Delivery</span>
                <strong>45 Days Installed</strong>
              </div>
            </div>

            <div className="modal-finishes">
              <label>Choose Finish:</label>
              <div className="modal-finish-pills">
                {product.finishes.map((fin) => (
                  <button
                    key={fin}
                    type="button"
                    className={`chip${selectedFinish === fin ? ' active' : ''}`}
                    onClick={() => setSelectedFinish(fin)}
                  >
                    {fin}
                  </button>
                ))}
              </div>
            </div>

            <div className="modal-actions">
              <button
                type="button"
                className="btn btn-primary"
                onClick={() => {
                  onAddToCart(product.id, selectedFinish);
                  onClose();
                }}
              >
                Add to Cart
              </button>
              <button
                type="button"
                className="btn btn-outline"
                onClick={() => onToggleWishlist(product.id)}
              >
                {isSaved ? 'Saved ♥' : 'Save Design'}
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
