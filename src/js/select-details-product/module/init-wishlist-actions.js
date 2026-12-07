'use strict';

export function initWishlistActions() {
  const wishlist = JSON.parse(localStorage.getItem('wishlist')) || [];
  const wishlistBtns = document.querySelectorAll('.js-add-to-wishlist');

  wishlistBtns.forEach(btn => {
    if (wishlist.some(item => item.id === btn.dataset.id)) {
      btn.textContent = 'In Wishlist ♥';
      btn.classList.add('info__buttons-btn_added');
    }
  });
} // доделать cart.js выбор цвета и памяти, реализовать панель корзины и Wishlist
