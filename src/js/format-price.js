'use strict';

export function formatPrice(value) {
  return `$${Number(value.toFixed(2))}`;
}
