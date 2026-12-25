'use strict';

import { formatPrice } from '../format-price'; // Format Price

export function createProductCard(elem, array, arrayLike = []) {
  elem.innerHTML = '';
  const fragment = document.createDocumentFragment();
  const likedSerials = new Set((arrayLike || []).map(item => item['serial-number']));
  array.forEach(item => {
    const productCard = document.createElement('article');
    const btnProductCard = document.createElement('button');
    const svgProductCard = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
    const useProductCard = document.createElementNS('http://www.w3.org/2000/svg', 'use');
    const innerProductCard = document.createElement('div');
    const imgProductCard = document.createElement('img');
    const titleProductCard = document.createElement('h3');
    const linkProductCard = document.createElement('a');
    const priceProductCard = document.createElement('p');
    const btnShopProductCard = document.createElement('button');

    const serialNumber = item['serial-number'];
    const productCardInfo = `${item.brand} ${item.name} ${item.memory}GB ${item.color} (${item.serial})`;
    const isLiked = likedSerials.has(serialNumber);

    productCard.className = 'product-card';
    btnProductCard.type = 'button';
    btnProductCard.className = 'product-card__btn';
    btnProductCard.setAttribute('aria-label', `Add ${productCardInfo} to favorites`);
    btnProductCard.setAttribute('aria-pressed', String(isLiked));
    btnProductCard.setAttribute('name', 'btn-like');
    btnProductCard.setAttribute('data-serial-number', serialNumber);

    if (isLiked) {
      btnProductCard.classList.add('product-card__btn_active');
    }

    svgProductCard.setAttribute('class', 'product-card__svg');
    svgProductCard.setAttribute('width', '31');
    svgProductCard.setAttribute('height', '27');
    svgProductCard.setAttribute('viewBox', '2 0 34 27');
    svgProductCard.setAttribute('fill', 'none');
    svgProductCard.setAttribute('aria-hidden', 'true');
    svgProductCard.setAttribute('focusable', 'false');
    useProductCard.setAttribute('href', '/images/sprite-icon.svg#like');

    innerProductCard.className = 'product-card__inner';
    imgProductCard.className = 'product-card__img';
    imgProductCard.width = '160';
    imgProductCard.height = '160';
    imgProductCard.setAttribute('src', item.img);
    imgProductCard.setAttribute('alt', item.brand);
    imgProductCard.setAttribute('loading', 'lazy');

    titleProductCard.className = 'product-card__title';
    linkProductCard.className = 'product-card__link';
    linkProductCard.textContent = productCardInfo;
    linkProductCard.href = '#';

    priceProductCard.className = 'product-card__price';
    priceProductCard.textContent = formatPrice(Number(item.price));

    btnShopProductCard.type = 'button';
    btnShopProductCard.className = 'product-card__btn-shop';
    btnShopProductCard.textContent = 'Buy Now';
    btnShopProductCard.setAttribute('data-serial-number', serialNumber);
    btnShopProductCard.setAttribute('aria-label', `Buy Now ${productCardInfo}`);

    titleProductCard.append(linkProductCard);
    innerProductCard.append(imgProductCard, titleProductCard, priceProductCard, btnShopProductCard);

    svgProductCard.append(useProductCard);
    btnProductCard.append(svgProductCard);

    productCard.append(btnProductCard, innerProductCard);
    fragment.append(productCard);
  });
  elem.append(fragment);
}
