'use strict';

import { resetCart } from './reset-cart'; // Reset Cart

export function initResetCart() {
  const btnReset = document.querySelector('#cart-dropdown-btn-reset-cart');
  btnReset?.addEventListener('click', resetCart);
}
