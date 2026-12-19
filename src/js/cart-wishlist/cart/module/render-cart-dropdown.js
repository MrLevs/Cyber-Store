'use strict';

import { getCartItems } from './get-cart-items'; // Get Cart Items
import { createProductCardMini } from '../../../create-product-card/create-product-card-mini'; // Create Product Card Mini

export function renderCartDropdown(cartItems = null) {
  const cartDropdown = document.querySelector('#cart-dropdown');
  if (!cartDropdown) return;
  const containerQuantity = cartDropdown.querySelector('#cart-dropdown-quantity');
  const containerProductCard = cartDropdown.querySelector('#cart-dropdown-main');
  const containerPrice = cartDropdown.querySelector('#cart-dropdown-span-price');

  const items = getCartItems(cartItems);
  const totalQuantity = items.reduce((sum, item) => sum + (item.quantity || 1), 0);
  const totalPrice = items.reduce((sum, item) => sum + item.price * (item.quantity || 1), 0);

  containerQuantity.textContent = totalQuantity;
  containerPrice.textContent = `$${Number(totalPrice.toFixed(2))}`;

  createProductCardMini(containerProductCard, items);
}
