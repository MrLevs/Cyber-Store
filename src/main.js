'use strict';

import './sass/style.scss';

import { initCatalog } from './js/init-catalog.js'; // Init Catalog

import { theme } from './js/theme/theme.js'; // Slider Theme
import { burgerMenu } from './js/burger-menu.js'; // Burger Menu
import { slider } from './js/slider/slider.js'; // Slider
import { toggleProducts } from './js/toggle-products.js'; // Toggle Products
import { initProductPage } from './js/select-details-product/init-product-page.js'; // Init Product Page
import { payment } from './js/payment/payment.js'; // Payment
import { cart } from './js/cart-wishlist/cart/cart.js'; // Cart

// Init Catalog
initCatalog();

// Slider Theme
theme();

// Burger Menu
burgerMenu();

// Slider
slider();

// Toggle Products
toggleProducts();

// Init Product Page
initProductPage();

// Payment
payment();

// Cart
cart();
