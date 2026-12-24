'use strict';

import { renderCartDropdown } from './render-cart-dropdown'; // Render Cart Dropdown
import { updateCartBadge } from './update-cart-badge'; //  Update Cart Badge

export function resetCart() {
  localStorage.setItem('cart', JSON.stringify([]));
  renderCartDropdown([]);
  updateCartBadge([]);
}
