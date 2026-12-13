'use strict';

import { getProductAndAddCart } from '../../cart-wishlist/cart/module/get-product-and-add-cart'; // Get Product and Add Cart
import { wishlist } from '../../cart-wishlist/wishlist/wishlist'; // Wishlist

export function addProductToCartAndWishlist() {
  const btnAddToCart = document.querySelector('#add-to-cart');
  const btnAddToWishlist = document.querySelector('#add-to-wishlist');

  btnAddToCart?.addEventListener('click', getProductAndAddCart);
  btnAddToWishlist?.addEventListener('click', wishlist);
}
