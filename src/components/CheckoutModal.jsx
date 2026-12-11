import { useEffect, useState } from 'react';
import { formatINR } from '../data/kitchenData';

export function CheckoutModal({ isOpen, totalAmount, onClose, onConfirmOrder }) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [city, setCity] = useState('');
  const [orderRef, setOrderRef] = useState(null);

  useEffect(() => {
    if (isOpen) {
      setOrderRef(null);
    }
  }, [isOpen]);

  const handleSubmit = (e) => {
    e.preventDefault();
    const ref = '#DRM-' + Math.floor(10000 + Math.random() * 90000);
    setOrderRef(ref);
    setName('');
    setEmail('');
    setCity('');
    onConfirmOrder();
  };

  return (
    <div
      className={`modal-backdrop${isOpen ? ' open' : ''}`}
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="modal-card checkout-modal" role="dialog" aria-modal="true">
        <button
          type="button"
          className="modal-close"
          aria-label="Close"
          onClick={onClose}
        >
          ✕
        </button>

        {!orderRef ? (
          <div className="checkout-content">
            <span className="section-tag">RESERVE YOUR BUILD</span>
            <h2>Confirm Modular Order</h2>
            <p>
              Reserve your modular kitchen configuration with a refundable design deposit, or
              request a full 3D walkthrough first.
            </p>
            <form onSubmit={handleSubmit}>
              <div className="field">
                <label htmlFor="chkName">Full Name</label>
                <input
                  type="text"
                  id="chkName"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Your full name"
                />
              </div>
              <div className="field">
                <label htmlFor="chkEmail">Email</label>
                <input
                  type="email"
                  id="chkEmail"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@example.com"
                />
              </div>
              <div className="field">
                <label htmlFor="chkCity">City &amp; PIN Code</label>
                <input
                  type="text"
                  id="chkCity"
                  required
                  value={city}
                  onChange={(e) => setCity(e.target.value)}
                  placeholder="e.g. Mumbai, MH 400001"
                />
              </div>
              <div className="checkout-total-bar">
                <span>Order Total</span>
                <strong>{formatINR(totalAmount)}</strong>
              </div>
              <button type="submit" className="btn btn-primary btn-full">
                Confirm Reservation
              </button>
            </form>
          </div>
        ) : (
          <div className="checkout-success">
            <div className="success-check">✓</div>
            <h2>Your Dream Kitchen is Reserved!</h2>
            <p>
              Order reference <strong>{orderRef}</strong> has been sent to your email. Our lead
              kitchen architect will contact you within 24 hours to schedule your laser measurement.
            </p>
            <button type="button" className="btn btn-primary" onClick={onClose}>
              Continue Exploring
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
