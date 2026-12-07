'use strict';

import { selectBigImg } from './module/select-big-img'; // Select Big Img
import { initWishlistActions } from './module/init-wishlist-actions'; // Init Wishlist Actions
import { addProductToCartAndWishlist } from './module/add-product-to-cart-and-wishlist'; // Add Product to Cart and Wishlist
import { viewMoreInfo } from './module/view-more-info'; // View More Info
import { sendComment } from './module/send-comment/send-comment'; // Send and Validation Comment
import { initDataReviews } from './module/init-data-reviews'; // Get dataReviews from IndexedDB
import { initLightbox } from './module/init-lightbox'; // init Lightbox

export function initProductPage() {
  // Get dataReviews from IndexedDB
  initDataReviews();

  // Select Big Img
  selectBigImg();

  // View More Info
  viewMoreInfo();

  // Send and Validation Comment
  sendComment();

  // init Lightbox
  initLightbox();

  // Init Wishlist Actions
  initWishlistActions();

  // Add Product to Cart and Wishlist
  addProductToCartAndWishlist();
}
