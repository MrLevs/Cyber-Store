'use strict';

import { selectBigImg } from './module/select-big-img'; // Select Big Img
import { viewMoreInfo } from './module/view-more-info'; // View More Info
import { sendComment } from './module/send-comment/send-comment'; // Send and Validation Comment
import { initDataReviews } from './module/init-data-reviews'; // Get dataReviews from IndexedDB
import { initLightbox } from './module/init-lightbox'; // init Lightbox

export function initProductPage() {
  // Get dataReviews from IndexedDB
  initDataReviews();

  // Select Big Img
  selectBigImg();

  // View More Info
  viewMoreInfo();

  // Send and Validation Comment
  sendComment();

  // init Lightbox
  initLightbox();
}
