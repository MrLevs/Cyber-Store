'use strict';

import { cart } from '../../cart-wishlist/cart/cart'; // Cart
import { wishlist } from '../../cart-wishlist/wishlist/wishlist'; // Wishlist

export function addProductToCartAndWishlist() {
  const btnAddToCart = document.querySelector('#add-to-cart');
  const btnAddToWishlist = document.querySelector('#add-to-wishlist');

  btnAddToCart?.addEventListener('click', cart);
  btnAddToWishlist?.addEventListener('click', wishlist);
}
