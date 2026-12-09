(() => {
  const siteHosts = new Set([location.hostname, 'anyabiaro.com', 'www.anyabiaro.com']);

  function openExternalLinkInNewTab(link) {
    const href = link.getAttribute('href')?.trim();
    if (!href || href.startsWith('#') || link.hasAttribute('download')) return;

    const destination = URL.canParse(href, document.baseURI) ? new URL(href, document.baseURI) : null;
    if (!destination || !['https:', 'http:'].includes(destination.protocol) ||
        siteHosts.has(destination.hostname)) return;

    link.target = '_blank';
    link.relList.add('noopener');
  }

  document.querySelectorAll('a[href]').forEach(openExternalLinkInNewTab);
  document.addEventListener('click', (event) => {
    const link = event.target.closest?.('a[href]');
    if (link) openExternalLinkInNewTab(link);
  }, true);
})();
