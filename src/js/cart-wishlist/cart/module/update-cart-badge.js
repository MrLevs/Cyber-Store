'use strict';

import { getCartItems } from './get-cart-items'; // Get Cart Items

export function updateCartBadge(cartItems = null) {
  const cartBadges = document.querySelectorAll('.cart-badge');
  if (cartBadges.length === 0) return;

  const items = getCartItems(cartItems);
  const totalCount = items.reduce((sum, item) => sum + (item.quantity || 1), 0);

  cartBadges.forEach(cartBadge => {
    const cartLink = cartBadge.closest('.header__link');
    cartBadge.textContent = totalCount > 99 ? '99+' : totalCount;
    cartBadge.setAttribute('data-cart-count', totalCount);
    cartLink?.setAttribute('aria-label', `Shopping cart, ${totalCount} ${totalCount === 1 ? 'item' : 'items'}`);
  });
}
