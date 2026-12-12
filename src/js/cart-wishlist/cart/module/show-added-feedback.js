'use strict';

export function showAddedFeedback(button) {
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
