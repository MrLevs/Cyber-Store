'use strict';

import { getProductDataFromBtn } from '../get-product-data-from-btn'; // Get product Data from button
import { addToCart } from './module/add-to-cart'; // Add to Cart

export function cart(event) {
  const button = event.currentTarget;
  const inputColor = document.querySelector('input[name="input-form-colors"]');
  const inputMemory = document.querySelector('input[name="input-form-memory"]');

  const productData = getProductDataFromBtn(button);

  if (inputColor && inputMemory) {
    const selectedColor = document.querySelector('input[name="input-form-colors"]:checked');
    const selectedMemory = document.querySelector('input[name="input-form-memory"]:checked');

    if (!selectedColor || !selectedMemory) {
      alert('select color and memory!');
      return;
    }

    productData.color = selectedColor.value;
    productData.memory = selectedMemory.value;
    productData.id = `${productData.id}-${productData.color}-${productData.memory}`;
  }

  addToCart(productData);

  const originalText = button.textContent;
  button.textContent = 'Added ✓';
  button.classList.add('info__buttons-btn_added');
  button.disabled = true;
  setTimeout(() => {
    button.textContent = originalText;
    button.classList.remove('info__buttons-btn_added');
    button.disabled = false;
  }, 1000);
}
