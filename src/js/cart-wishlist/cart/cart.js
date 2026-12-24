'use strict';

import { updateCartBadge } from './module/update-cart-badge'; // Update Cart Badge
import { renderCartDropdown } from './module/render-cart-dropdown'; // Render Cart Dropdown
import { initResetCart } from './module/init-reset-cart'; // Init Reset Cart

export function cart() {
  // Update Cart Badge
  updateCartBadge();

  // Render Cart Dropdown
  renderCartDropdown();

  // Init Reset Cart
  initResetCart();
}
