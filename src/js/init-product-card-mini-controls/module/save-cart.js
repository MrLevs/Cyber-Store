'use strict';

import { renderCartDropdown } from '../../cart-wishlist/cart/module/render-cart-dropdown'; // Render Cart Dropdown
import { updateCartBadge } from '../../cart-wishlist/cart/module/update-cart-badge'; // Update Cart Badge
import { renderCart } from '../../cart-wishlist/cart/module/render-cart'; // Render Cart

export function saveCart(array) {
  localStorage.setItem('cart', JSON.stringify(array));
  renderCartDropdown(array);
  updateCartBadge(array);

  renderCart(array);
}
