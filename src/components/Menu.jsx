const CATEGORIES = ["All", "Starters", "Mains", "Desserts"];

export default function Menu({
  dishes,
  selectedCategory,
  onCategoryChange,
  onAddToCart,
  suspendedBasket,
  suspendedBasketsRemaining,
  onAddSuspendedBasket,
}) {
  const filteredDishes =
    selectedCategory === "All"
      ? dishes
      : dishes.filter((dish) => dish.category === selectedCategory);

  const soldOut = suspendedBasketsRemaining <= 0;

  return (
    <section className="menu">
      <h2>Menu</h2>

      <div className="category-filters">
        {CATEGORIES.map((cat) => (
          <button
            key={cat}
            className={`filter-btn ${selectedCategory === cat ? "active" : ""}`}
            onClick={() => onCategoryChange(cat)}
          >
            {cat}
          </button>
        ))}
      </div>

      {suspendedBasket.enabled && (
        <div className={`donation-callout ${soldOut ? "donation-callout--sold-out" : ""}`}>
          <span className="donation-callout-emoji">{suspendedBasket.emoji}</span>
          <div className="donation-callout-info">
            <h3>Add a Suspended Basket</h3>
            <p>
              Donate a meal for €{suspendedBasket.price.toFixed(2)} — cooked by this
              restaurant and delivered to <strong>{suspendedBasket.charity}</strong>.
            </p>
            {!soldOut && (
              <span className="donation-callout-capacity">
                {suspendedBasketsRemaining} left today
              </span>
            )}
          </div>
          <button
            className="add-btn donation-add-btn"
            disabled={soldOut}
            onClick={onAddSuspendedBasket}
          >
            {soldOut ? "Sold out for today" : "Donate a meal"}
          </button>
        </div>
      )}

      <div className="dish-grid">
        {filteredDishes.map((dish) => (
          <div key={dish.id} className="dish-card">
            <span className="dish-emoji">{dish.emoji}</span>
            <div className="dish-info">
              <h3>{dish.name}</h3>
              <p>{dish.description}</p>
              <div className="dish-footer">
                <span className="dish-price">€{dish.price.toFixed(2)}</span>
                <button className="add-btn" onClick={() => onAddToCart(dish)}>
                  Add to cart
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
