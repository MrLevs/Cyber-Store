'use strict';

export function getProductDataFromBtn(button) {
  return {
    id: button.dataset.id,
    title: button.dataset.title,
    price: Number(button.dataset.price),
    image: button.dataset.image,
    url: window.location.href,
  };
}
