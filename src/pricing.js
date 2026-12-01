function calculateTotal(price, quantity, discountPercent = 0) {
  if (price < 0 || quantity < 0) {
    throw new Error("Price and quantity must be non-negative");
  }
  if (discountPercent < 0 || discountPercent > 100) {
    throw new Error("Discount must be between 0 and 100");
  }
  const subtotal = price * quantity;
  const discount = subtotal * (discountPercent / 100);
  return Number((subtotal - discount).toFixed(2));
}

function formatCurrency(amount) {
  return `$${Number(amount).toFixed(2)}`;
}

module.exports = { calculateTotal, formatCurrency };
