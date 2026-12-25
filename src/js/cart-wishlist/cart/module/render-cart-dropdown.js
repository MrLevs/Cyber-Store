'use strict';

import { getCartItems } from './get-cart-items'; // Get Cart Items
import { formatPrice } from '../../../format-price'; // Format Price
import { createProductCardMini } from '../../../create-product-card/create-product-card-mini'; // Create Product Card Mini

export function renderCartDropdown(cartItems = null) {
  const cartDropdown = document.querySelector('#cart-dropdown');
  if (!cartDropdown) return;

  const containerQuantity = cartDropdown.querySelector('#cart-dropdown-quantity');
  const containerProductCard = cartDropdown.querySelector('#cart-dropdown-main');
  const containerPrice = cartDropdown.querySelector('#cart-dropdown-span-price');

  const items = getCartItems(cartItems);
  const { totalQuantity, totalPrice } = items.reduce(
    (acc, item) => {
      const quantity = item.quantity || 1;
      acc.totalQuantity += quantity;
      acc.totalPrice += Number(item.price) * quantity;

      return acc;
    },
    { totalQuantity: 0, totalPrice: 0 },
  );

  containerQuantity.textContent = totalQuantity;
  containerPrice.textContent = formatPrice(totalPrice);

  createProductCardMini(containerProductCard, items);
}
