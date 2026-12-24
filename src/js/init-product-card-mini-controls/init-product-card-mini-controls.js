'use strict';

import { updateProductQuantity } from './module/update-product-quantity'; // Update Product Quantity
import { deleteProductCardMini } from './module/delete-product-card-mini'; // Delete Product Card Mini

export function initProductCardMiniControls() {
  document.addEventListener('click', event => {
    const btnDeleteProductCardMini = event.target.closest('.product-card-mini__btn.btn-delete');
    if (btnDeleteProductCardMini) {
      deleteProductCardMini(btnDeleteProductCardMini);
      return;
    }

    const counterBtnProductCardMini = event.target.closest('.counter__btn');
    if (counterBtnProductCardMini) {
      const productId = counterBtnProductCardMini.dataset.id;
      const inputCounterProductCardMini = counterBtnProductCardMini
        .closest('.counter')
        ?.querySelector('.counter__input');

      if (!productId || !inputCounterProductCardMini) return;

      const currentQuantity = Number.parseInt(inputCounterProductCardMini.value, 10) || 1;
      const delta = counterBtnProductCardMini.classList.contains('counter__btn_plus') ? 1 : -1;

      updateProductQuantity(productId, currentQuantity + delta);
    }
  });

  document.addEventListener('change', event => {
    const inputCountProductCardMini = event.target.closest('.counter__input');
    if (inputCountProductCardMini) {
      const productId = inputCountProductCardMini.dataset.id;

      if (!productId) return;

      const parsed = Number.parseInt(inputCountProductCardMini.value, 10);
      const nextQuantity = Number.isNaN(parsed) || parsed < 0 ? 1 : parsed;

      updateProductQuantity(productId, nextQuantity);
    }
  });
}
