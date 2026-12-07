'use strict';

import { getProductDataFromBtn } from '../get-product-data-from-btn'; // Get product Data from button
import { toggleWishlist } from './module/toggle-wishlist'; // Toggle Wishlist

export function wishlist(event) {
  const button = event.currentTarget;

  const productData = getProductDataFromBtn(button);
  const isAdded = toggleWishlist(productData);

  if (isAdded) {
    button.textContent = 'In Wishlist ♥';
    button.classList.add('info__buttons-btn_added');
  } else {
    button.textContent = 'Add to Wishlist';
    button.classList.remove('info__buttons-btn_added');
  }
}
