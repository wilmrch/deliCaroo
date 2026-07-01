export const TAX_RATE = 0.2;

export function calculateOrderTotals(cart) {
  const foodItems = cart.filter((item) => item.type !== "donation");
  const donationItem = cart.find((item) => item.type === "donation");

  const foodSubtotal = foodItems.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const donationTotal = donationItem ? donationItem.price * donationItem.quantity : 0;
  const tax = foodSubtotal * TAX_RATE;
  const total = foodSubtotal + tax + donationTotal;

  return { foodItems, donationItem, foodSubtotal, donationTotal, tax, total };
}
