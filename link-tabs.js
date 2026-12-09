(() => {
  function openInNewTab(link) {
    const href = link.getAttribute('href')?.trim();
    if (!href || href.startsWith('#') || link.hasAttribute('download')) return;

    const destination = new URL(href, document.baseURI);
    const current = new URL(location.href);
    if (!['https:', 'http:'].includes(destination.protocol)) return;
    if (destination.hash && destination.origin === current.origin &&
        destination.pathname === current.pathname && destination.search === current.search) return;

    link.target = '_blank';
    link.relList.add('noopener');
  }

  document.querySelectorAll('a[href]').forEach(openInNewTab);
  document.addEventListener('click', (event) => {
    const link = event.target.closest?.('a[href]');
    if (link) openInNewTab(link);
  }, true);
})();
