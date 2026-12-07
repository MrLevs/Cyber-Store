'use strict';

export function toggleWishlist(objProductData) {
  const wishlist = JSON.parse(localStorage.getItem('wishlist')) || [];
  const existingIndex = wishlist.findIndex(item => item.id === objProductData.id);
  let isAdded;

  if (existingIndex !== -1) {
    wishlist.splice(existingIndex, 1);
    isAdded = false;
  } else {
    wishlist.push(objProductData);
    isAdded = true;
  }

  localStorage.setItem('wishlist', JSON.stringify(wishlist));
  return isAdded;
}
