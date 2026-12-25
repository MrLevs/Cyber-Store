'use strict';

export function getProductDataFromBtn(button) {
  const currentPath = `${window.location.pathname}${window.location.search}`;
  return {
    id: button.dataset.id ?? '',
    title: button.dataset.title ?? '',
    price: Number(button.dataset.price),
    image: button.dataset.image ?? '',
    url: button.dataset.url || currentPath,
  };
}
