'use strict';

import { cartBadge } from './module/cart-badge'; // Cart Badge
import { createProductCardMini } from '../../create-product-card/create-product-card-mini';

export function cart() {
  // Cart Badge
  cartBadge();
  let product = JSON.parse(localStorage.getItem('cart'));
  let elem = document.querySelector('#cart-dropdown-main');
  createProductCardMini(elem, product);
} // проверить createProductCardMini, ховер на корзину чтобы увидить покупки!
