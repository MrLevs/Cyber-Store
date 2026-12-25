'use strict';

import { getCartItems } from './get-cart-items'; // Get Cart Items
import { createProductCardMini } from '../../../create-product-card/create-product-card-mini'; // Create Product Card Mini
import { renderOrderForm } from './render-order-form'; // Render Order Form

export function renderCart(cartItems = null) {
  const containerProducts = document.querySelector('#shop-cart-container');

  if (!containerProducts) return;

  const items = getCartItems(cartItems);
  createProductCardMini(containerProducts, items);
  renderOrderForm(items);
}
