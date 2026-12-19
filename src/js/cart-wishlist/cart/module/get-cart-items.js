'use strict';

export function getCartItems(arrayCartItems) {
  if (Array.isArray(arrayCartItems)) return arrayCartItems;
  try {
    return JSON.parse(localStorage.getItem('cart')) || [];
  } catch {
    return [];
  }
}
