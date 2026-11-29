(() => {
  const root = document.documentElement;
  const openPopup = '.sale-popup.on, dialog.sale-popup[open]';
  let frame = 0;

  function fit(keepFieldVisible = false) {
    const viewport = window.visualViewport;
    const height = viewport?.height || window.innerHeight;
    root.toggleAttribute('data-popup-compact', height < 420);
    root.style.setProperty('--popup-height', height + 'px');
    root.style.setProperty('--popup-width', (viewport?.width || window.innerWidth) + 'px');
    root.style.setProperty('--popup-top', (viewport?.offsetTop || 0) + 'px');
    root.style.setProperty('--popup-left', (viewport?.offsetLeft || 0) + 'px');

    const field = document.activeElement;
    const popup = keepFieldVisible && field?.matches('input,textarea,select') && field.closest(openPopup);
    if (!popup) return;
    const bounds = popup.getBoundingClientRect();
    const header = popup.firstElementChild?.getBoundingClientRect();
    const top = Math.max(bounds.top, header?.bottom ?? bounds.top) + 8;
    const bottom = bounds.bottom - 8;
    const fieldRect = field.getBoundingClientRect();
    if (fieldRect.top < top) popup.scrollTop += fieldRect.top - top;
    else if (fieldRect.bottom > bottom) popup.scrollTop += Math.min(fieldRect.top - top, fieldRect.bottom - bottom);
  }

  function scheduleFit() {
    if (frame || !document.querySelector(openPopup)) return;
    frame = requestAnimationFrame(() => {
      frame = 0;
      fit(true);
    });
  }

  window.addEventListener('resize', scheduleFit);
  window.visualViewport?.addEventListener('resize', scheduleFit);
  window.visualViewport?.addEventListener('scroll', scheduleFit);
  window.SalePopup = {fit};
})();
