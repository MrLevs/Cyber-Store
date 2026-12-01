'use strict';

export function viewMoreInfo() {
  const btnMoreInfo = document.querySelector('#btn-more-info');
  const containerMoreInfo = document.querySelector('#container-more-info');
  const btnCollapseInfo = document.querySelector('#collapse-info');
  const btnViewMoreInfo = document.querySelector('#view-more-info');
  const containerViewMoreInfo = document.querySelector('#container-view-more-info');

  const toggleContainer = container => {
    const isActive = container.classList.toggle('container-more-info_active');
    container.style.maxHeight = isActive ? `${container.scrollHeight}px` : null;

    if (!isActive) {
      container.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }

    return isActive;
  };

  if (btnMoreInfo && containerMoreInfo && btnCollapseInfo) {
    btnCollapseInfo.disabled = true;

    btnMoreInfo.addEventListener('click', event => {
      event.preventDefault();
      toggleContainer(containerMoreInfo);
      btnMoreInfo.classList.add('info__description-btn_hidden');
      btnCollapseInfo.disabled = false;
    });

    btnCollapseInfo.addEventListener('click', event => {
      event.preventDefault();
      if (containerMoreInfo.classList.contains('container-more-info_active')) {
        toggleContainer(containerMoreInfo);
        btnMoreInfo.classList.remove('info__description-btn_hidden');
      }
      btnCollapseInfo.blur();
      btnCollapseInfo.disabled = true;
    });
  }

  if (btnViewMoreInfo && containerViewMoreInfo) {
    btnViewMoreInfo.addEventListener('click', event => {
      event.preventDefault();
      const isExpanded = toggleContainer(containerViewMoreInfo);

      btnViewMoreInfo.classList.toggle('view-more_active', isExpanded);
      btnViewMoreInfo.textContent = isExpanded ? 'Collapse' : 'View More';
      btnViewMoreInfo.blur();
    });
  }
}
