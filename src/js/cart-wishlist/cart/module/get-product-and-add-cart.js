'use strict';

import { getProductDataFromBtn } from '../../get-product-data-from-btn'; // Get product Data from button
import { cartBadge } from './cart-badge'; // Cart Badge
import { addToCart } from './add-to-cart'; // Add to Cart
import { showAddedFeedback } from './show-added-feedback'; // Show Added Feedback

const activeCleanups = new WeakMap();

export function getProductAndAddCart(event) {
  const button = event.currentTarget;
  const inputsColor = document.querySelectorAll('input[name="input-form-colors"]');
  const inputsMemory = document.querySelectorAll('input[name="input-form-memory"]');

  const productData = getProductDataFromBtn(button);

  if (inputsColor.length > 0 && inputsMemory.length > 0) {
    const selectedColor = document.querySelector('input[name="input-form-colors"]:checked');
    const selectedMemory = document.querySelector('input[name="input-form-memory"]:checked');

    if (!selectedColor || !selectedMemory) {
      if (!selectedColor) {
        const spanSelectColor = document.querySelector('#span-select-color');
        highlightError(inputsColor, spanSelectColor);
      }
      if (!selectedMemory) {
        highlightError(inputsMemory);
      }
      return;
    }

    productData.color = selectedColor.value;
    productData.memory = selectedMemory.value;
    productData.id = `${productData.id}-${productData.color}-${productData.memory}`;
  }

  cartBadge(addToCart(productData));
  showAddedFeedback(button);
}

function highlightError(inputs, extraElement = null) {
  const key = inputs[0];

  activeCleanups.get(key)?.();

  inputs.forEach(input => input.labels?.[0]?.classList.add('info_form-error'));
  extraElement?.classList.add('info__colors-text_error');

  const cleanup = () => {
    inputs.forEach(input => {
      input.labels?.[0]?.classList.remove('info_form-error');
      input.removeEventListener('change', cleanup);
    });
    extraElement?.classList.remove('info__colors-text_error');
    clearTimeout(timerId);
    activeCleanups.delete(key);
  };

  inputs.forEach(input => input.addEventListener('change', cleanup, { once: true }));
  const timerId = setTimeout(cleanup, 5000);

  activeCleanups.set(key, cleanup);
}
