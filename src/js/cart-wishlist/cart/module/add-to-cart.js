'use strict';

export function addToCart(objProductData) {
  const cart = JSON.parse(localStorage.getItem('cart')) || [];
  const existingItem = cart.find(item => item.id === objProductData.id);

  if (existingItem) {
    existingItem.quantity += 1;
  } else {
    cart.push({ ...objProductData, quantity: 1 });
  }

  localStorage.setItem('cart', JSON.stringify(cart));
  return cart;
}
