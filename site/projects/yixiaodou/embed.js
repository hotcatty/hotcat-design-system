/* Presentation-only integration. The native library remains unchanged outside embed mode. */
(() => {
  if (new URLSearchParams(location.search).get('embed') !== '1') return;
  const apply = () => {
    document.querySelectorAll('.embed-hidden').forEach(node => node.classList.remove('embed-hidden'));
    const [page, item] = location.hash.slice(1).split('/');
    document.body.dataset.embedDetail = String(Boolean(item));
    if (page === 'motion' && item) {
      document.querySelectorAll('[data-motion]').forEach(card => {
        const hidden = card.dataset.motion !== item;
        card.hidden = hidden;
        card.classList.toggle('embed-hidden', hidden);
      });
    } else if (item) {
      const active = document.getElementById(item);
      const section = document.getElementById(page);
      if (active && section) section.querySelectorAll('.doc-rule').forEach(rule => rule.classList.toggle('embed-hidden', rule !== active));
    }
    window.scrollTo(0, 0);
    requestAnimationFrame(() => window.dispatchEvent(new Event('resize')));
  };
  window.addEventListener('library-route', apply);
  apply();
})();
