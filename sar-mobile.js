(() => {
  const nav = document.querySelector('nav.sar-nav');
  if (!nav) return;
  const toggle = nav.querySelector('.sar-menu-toggle');
  const links = nav.querySelector('.nav-links');
  if (!toggle || !links) return;
  const mobile = window.matchMedia('(max-width: 900px)');
  const isOpen = () => toggle.getAttribute('aria-expanded') === 'true';
  function setOpen(open, restoreFocus = false) {
    toggle.setAttribute('aria-expanded', String(open));
    toggle.setAttribute('aria-label', open ? 'Zamknij menu' : 'Otwórz menu');
    links.classList.toggle('sar-menu-open', open);
    if (restoreFocus && mobile.matches) toggle.focus();
  }
  toggle.addEventListener('click', () => setOpen(!isOpen()));
  links.addEventListener('click', e => {
    if (e.target.closest('a')) setOpen(false);
  });
  document.addEventListener('click', e => {
    if (isOpen() && !nav.contains(e.target)) setOpen(false);
  });
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape' && isOpen()) setOpen(false, true);
  });
  function reset() { setOpen(false); }
  if (mobile.addEventListener) mobile.addEventListener('change', reset);
  else mobile.addListener(reset);
  window.addEventListener('pageshow', reset);
  const current = location.pathname === '/index.html' ? '/' : location.pathname;
  links.querySelectorAll('a').forEach(link => {
    if (new URL(link.href).pathname === current) link.setAttribute('aria-current', 'page');
  });
  nav.classList.add('sar-nav-ready');
})();
