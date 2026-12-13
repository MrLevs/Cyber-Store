'use strict';

export function cartBadge(cartItems = null) {
  const cartBadges = document.querySelectorAll('.cart-badge');
  if (cartBadges.length === 0) return;

  const items = cartItems || JSON.parse(localStorage.getItem('cart')) || [];
  const totalCount = items.reduce((sum, item) => sum + (item.quantity || 1), 0);

  cartBadges.forEach(cartBadge => {
    cartBadge.textContent = totalCount > 99 ? '99+' : totalCount;
    cartBadge.setAttribute('data-cart-count', totalCount);
  });
}
