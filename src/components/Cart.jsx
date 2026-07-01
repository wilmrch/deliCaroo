import { calculateOrderTotals } from "../lib/pricing";

export default function Cart({ cart, onRemove, onCheckout }) {
  const { foodItems, donationItem, foodSubtotal, donationTotal, tax, total } =
    calculateOrderTotals(cart);

  return (
    <aside className="cart">
      <h2>Your Order</h2>

      {cart.length === 0 ? (
        <p className="cart-empty">No items yet.</p>
      ) : (
        <>
          {foodItems.length > 0 && (
            <ul className="cart-list">
              {foodItems.map((item) => (
                <li key={item.id} className="cart-item">
                  <span className="cart-item-emoji">{item.emoji}</span>
                  <div className="cart-item-details">
                    <span className="cart-item-name">{item.name}</span>
                    <span className="cart-item-qty">x{item.quantity}</span>
                  </div>
                  <span className="cart-item-price">€{(item.price * item.quantity).toFixed(2)}</span>
                  <button className="remove-btn" onClick={() => onRemove(item.id)}>✕</button>
                </li>
              ))}
            </ul>
          )}

          {donationItem && (
            <div className="donation-section">
              <div className="donation-section-label">
                {donationItem.emoji} Suspended Basket
                <span className="donation-badge">Donation</span>
              </div>
              <div className="cart-item donation-cart-item">
                <div className="cart-item-details">
                  <span className="cart-item-name">Suspended Basket</span>
                  <span className="cart-item-qty">x{donationItem.quantity}</span>
                  <span className="donation-note">
                    Not delivered to you — donated to {donationItem.charity}
                  </span>
                </div>
                <span className="cart-item-price">€{donationTotal.toFixed(2)}</span>
                <button className="remove-btn" onClick={() => onRemove(donationItem.id)}>✕</button>
              </div>
            </div>
          )}
        </>
      )}

      <div className="cart-totals">
        <div className="cart-totals-row">
          <span>Subtotal</span>
          <span>€{foodSubtotal.toFixed(2)}</span>
        </div>
        <div className="cart-totals-row">
          <span>Tax (20%)</span>
          <span>€{tax.toFixed(2)}</span>
        </div>
        {donationItem && (
          <div className="cart-totals-row">
            <span>Suspended Basket{donationItem.quantity > 1 ? ` (x${donationItem.quantity})` : ""}</span>
            <span>€{donationTotal.toFixed(2)}</span>
          </div>
        )}
        <div className="cart-totals-row total">
          <span>Total</span>
          <span>€{total.toFixed(2)}</span>
        </div>
      </div>

      <button
        className="checkout-btn"
        disabled={cart.length === 0}
        onClick={onCheckout}
      >
        Place Order
      </button>
    </aside>
  );
}
