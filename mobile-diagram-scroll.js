const mobileDiagramQuery = matchMedia('(max-width: 760px)');

document.querySelectorAll('.mobile-screen-pan, .cap-journey-scroll').forEach((scroller) => {
  const track = document.createElement('div');
  const thumb = document.createElement('span');
  track.className = 'diagram-scroll-track';
  track.hidden = true;
  track.setAttribute('aria-hidden', 'true');
  track.append(thumb);
  (scroller.closest('.cap-journey-panel') || scroller).after(track);

  function sync() {
    const visible = scroller.clientWidth;
    const total = scroller.scrollWidth;
    const remaining = total - visible;
    track.hidden = !mobileDiagramQuery.matches || !visible || remaining <= 1;
    if (track.hidden) return;

    const width = Math.max(14, (visible / total) * 100);
    const progress = Math.min(1, Math.max(0, scroller.scrollLeft / remaining));
    thumb.style.width = width + '%';
    thumb.style.left = ((100 - width) * progress) + '%';
  }

  const observer = new ResizeObserver(sync);
  observer.observe(scroller);
  scroller.querySelectorAll('img, svg').forEach((media) => {
    observer.observe(media);
    media.addEventListener('load', sync);
  });
  scroller.addEventListener('scroll', sync, { passive: true });
  mobileDiagramQuery.addEventListener('change', sync);
  sync();
});
