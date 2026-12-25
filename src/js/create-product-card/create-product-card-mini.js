'use strict';

import { formatPrice } from '../format-price'; // Format Price

export function createProductCardMini(elem, arrayProductAddCart) {
  elem.innerHTML = '';

  arrayProductAddCart.forEach(item => {
    const productCardMini = document.createElement('article');
    const imgProductCardMini = document.createElement('img');
    const innerProductCardMini = document.createElement('div');
    const counter = document.createElement('div');
    const priceProductCardMini = document.createElement('span');
    const btnDeleteProductCardMini = document.createElement('button');

    const linkProductCardMini = document.createElement('a');
    const idProductCardMini = document.createElement('span');
    const btnCounterMinus = document.createElement('button');
    const inputCounter = document.createElement('input');
    const btnCounterPlus = document.createElement('button');

    productCardMini.className = 'product-card-mini';
    imgProductCardMini.className = 'product-card-mini__img';
    imgProductCardMini.width = 90;
    imgProductCardMini.height = 115;
    imgProductCardMini.loading = 'lazy';
    imgProductCardMini.src = item.image;
    imgProductCardMini.alt = item.title;

    innerProductCardMini.className = 'product-card-mini__info';
    counter.className = 'counter';
    priceProductCardMini.className = 'product-card-mini__price';
    priceProductCardMini.textContent = formatPrice(item.price * (item.quantity || 1));

    btnDeleteProductCardMini.type = 'button';
    btnDeleteProductCardMini.className = 'product-card-mini__btn btn-delete';
    btnDeleteProductCardMini.dataset.id = item.id;
    btnDeleteProductCardMini.ariaLabel = `Remove ${item.title} from cart`;

    linkProductCardMini.className = 'product-card-mini__link';
    linkProductCardMini.href = item.url || '#';
    linkProductCardMini.textContent = item.title;
    idProductCardMini.className = 'product-card-mini__id';
    idProductCardMini.textContent = `#${item.id}`;

    btnCounterMinus.type = 'button';
    btnCounterMinus.className = 'counter__btn counter__btn_minus';
    btnCounterMinus.dataset.id = item.id;
    btnCounterMinus.ariaLabel = 'reduce the number';

    inputCounter.className = 'counter__input';
    inputCounter.type = 'text';
    inputCounter.inputMode = 'numeric';
    inputCounter.pattern = '[0-9]*';
    inputCounter.name = 'count';
    inputCounter.value = item.quantity || 1;
    inputCounter.dataset.id = item.id;
    inputCounter.ariaLabel = 'Enter the quantity of the product';
    inputCounter.autocomplete = 'off';

    btnCounterPlus.type = 'button';
    btnCounterPlus.className = 'counter__btn counter__btn_plus';
    btnCounterPlus.dataset.id = item.id;
    btnCounterPlus.ariaLabel = 'increase the number';

    innerProductCardMini.append(linkProductCardMini, idProductCardMini);
    counter.append(btnCounterMinus, inputCounter, btnCounterPlus);
    productCardMini.append(
      imgProductCardMini,
      innerProductCardMini,
      counter,
      priceProductCardMini,
      btnDeleteProductCardMini,
    );

    elem.append(productCardMini);
  });
}
