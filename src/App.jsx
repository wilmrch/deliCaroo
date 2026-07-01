import { useState } from "react";
import { dishes, deliveryInfo, suspendedBasket } from "./data";
import Menu from "./components/Menu";
import Cart from "./components/Cart";
import PaymentModal from "./components/PaymentModal";
import "./App.css";

export default function App() {
  const [cart, setCart] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [showPayment, setShowPayment] = useState(false);

  function addToCart(dish) {
    setCart((prev) => {
      const existing = prev.find((item) => item.id === dish.id);
      if (existing) {
        return prev.map((item) =>
          item.id === dish.id ? { ...item, quantity: item.quantity + 1 } : item
        );
      }
      return [...prev, { ...dish, quantity: 1 }];
    });
  }

  function removeFromCart(id) {
    setCart(cart.filter((item) => item.id !== id));
  }

  function addSuspendedBasket() {
    if (!suspendedBasket.enabled) return;
    setCart((prev) => {
      const existing = prev.find((item) => item.id === suspendedBasket.id);
      const currentQty = existing?.quantity ?? 0;
      if (currentQty >= suspendedBasket.dailyCapacity) return prev;
      if (existing) {
        return prev.map((item) =>
          item.id === suspendedBasket.id ? { ...item, quantity: item.quantity + 1 } : item
        );
      }
      return [...prev, { ...suspendedBasket, quantity: 1, type: "donation" }];
    });
  }

  const cartCount = cart.length;
  const suspendedBasketsInCart =
    cart.find((item) => item.id === suspendedBasket.id)?.quantity ?? 0;
  const suspendedBasketsRemaining = suspendedBasket.dailyCapacity - suspendedBasketsInCart;

  return (
    <div className="app">
      <header className="app-header">
        <div style={{display:"flex",alignItems:"center",gap:"12px"}}>
          <img src={`${import.meta.env.BASE_URL}deliveroo-logo.png`} alt="Deliveroo" height="36" />
          <h1>roo<span style={{color:"#1a271f"}}>food</span></h1>
          <span className="delivery-eta">
            <span className="eta-dot" />
            <span className="eta-icon">🛵</span>
            Delivery in {deliveryInfo.etaMin}–{deliveryInfo.etaMax} min
          </span>
          {suspendedBasketsInCart > 0 && (
            <span className="donation-eta-note">
              Suspended Baskets aren't delivered to you — no ETA applies
            </span>
          )}
        </div>
        <div className="cart-badge-wrapper">
          <span className="cart-icon">🛒</span>
          {cartCount > 0 && <span className="cart-badge">{cartCount}</span>}
        </div>
      </header>

      <main className="app-main">
        <Menu
          dishes={dishes}
          selectedCategory={selectedCategory}
          onCategoryChange={setSelectedCategory}
          onAddToCart={addToCart}
          suspendedBasket={suspendedBasket}
          suspendedBasketsRemaining={suspendedBasketsRemaining}
          onAddSuspendedBasket={addSuspendedBasket}
        />
        <Cart cart={cart} onRemove={removeFromCart} onCheckout={() => setShowPayment(true)} />
      </main>
      {showPayment && (
        <PaymentModal
          cart={cart}
          onClose={() => setShowPayment(false)}
          onSuccess={() => { setCart([]); setShowPayment(false); }}
        />
      )}
    </div>
  );
}
