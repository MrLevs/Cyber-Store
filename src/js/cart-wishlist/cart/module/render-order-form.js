'use strict';

import { formatPrice } from '../../../format-price'; // Format Price

export function renderOrderForm(arrayCartItems) {
  const formOrder = document.querySelector('#form__order');

  if (!formOrder) return;

  const priceSubtotal = formOrder.querySelector('#subtotal-price');
  const priceTax = formOrder.querySelector('#tax-price');
  const priceShipping = formOrder.querySelector('#shipping-price');
  const priceTotal = formOrder.querySelector('#total-price');

  const hasItems = arrayCartItems.length > 0;
  const subtotal = arrayCartItems.reduce((sum, item) => sum + Number(item.price) * (item.quantity || 1), 0);
  const tax = hasItems ? 50 : 0;
  const delivery = hasItems ? 100 : 0;
  const total = subtotal + tax + delivery;

  if (priceSubtotal) priceSubtotal.textContent = formatPrice(subtotal);
  if (priceTax) priceTax.textContent = formatPrice(tax);
  if (priceShipping) priceShipping.textContent = formatPrice(delivery);
  if (priceTotal) priceTotal.textContent = formatPrice(total);
}
