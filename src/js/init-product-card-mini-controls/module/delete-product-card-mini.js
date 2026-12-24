'use strict';

import { getCartItems } from '../../cart-wishlist/cart/module/get-cart-items'; // Get Cart Items
import { saveCart } from './save-cart'; // Save Cart

export function deleteProductCardMini(btnDelete) {
  const productId = btnDelete?.dataset.id;
  if (!productId) return;

  const updateItems = getCartItems().filter(item => String(item.id) !== String(productId));

  saveCart(updateItems);
}
