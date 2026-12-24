'use strict';

import { getCartItems } from '../../cart-wishlist/cart/module/get-cart-items'; // Get Cart Items
import { saveCart } from './save-cart'; // Save Cart

export function updateProductQuantity(productId, nextQuantity) {
  const items = getCartItems();
  const updateItems =
    nextQuantity < 1
      ? items.filter(item => String(item.id) !== productId)
      : items.map(item => (String(item.id) === productId ? { ...item, quantity: nextQuantity } : item));

  saveCart(updateItems);
}
