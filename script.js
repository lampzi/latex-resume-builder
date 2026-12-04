// Lampzi LaTeX Resume Builder page. Small progressive enhancements; the page works without them.
(() => {
  // Campaign tags on links to lampzi.com, added for visitors only, so the HTML (what search
  // engines read) links to clean URLs. data-utm on a link names the place on the page.
  document.querySelectorAll('a[href^="https://lampzi.com"]').forEach((a) => {
    const url = new URL(a.href);
    url.searchParams.set('utm_source', 'github-pages');
    url.searchParams.set('utm_medium', 'latex-resume-builder');
    url.searchParams.set('utm_campaign', a.dataset.utm || 'page');
    a.href = url.toString();
  });

  // Header: a hairline once the page scrolls
  const header = document.querySelector('.site-header');
  const onScroll = () => header.classList.toggle('scrolled', window.scrollY > 8);
  onScroll();
  window.addEventListener('scroll', onScroll, { passive: true });

  // Light/dark toggle. The inline script in <head> sets the starting theme; a click saves the
  // visitor's choice. Until they choose, the page keeps following their system setting.
  const root = document.documentElement;
  const themeBtn = document.querySelector('.theme-toggle');
  const themeMeta = document.querySelector('meta[name="theme-color"]');
  const applyTheme = (t) => {
    root.dataset.theme = t;
    themeMeta.content = t === 'dark' ? '#0e1311' : '#fbfbf8';
    const label = t === 'dark' ? 'Switch to light theme' : 'Switch to dark theme';
    themeBtn.setAttribute('aria-label', label);
    themeBtn.title = label;
  };
  applyTheme(root.dataset.theme === 'dark' ? 'dark' : 'light');
  themeBtn.addEventListener('click', () => {
    const t = root.dataset.theme === 'dark' ? 'light' : 'dark';
    applyTheme(t);
    try { localStorage.setItem('theme', t); } catch (e) { /* private mode: the choice lasts for this page only */ }
  });
  matchMedia('(prefers-color-scheme: dark)').addEventListener('change', (e) => {
    let saved = null;
    try { saved = localStorage.getItem('theme'); } catch (err) { /* ignore */ }
    if (!saved) applyTheme(e.matches ? 'dark' : 'light');
  });

  // Mobile menu
  const toggle = document.querySelector('.nav-toggle');
  const nav = document.getElementById('site-nav');
  const setMenu = (open) => {
    nav.classList.toggle('open', open);
    toggle.setAttribute('aria-expanded', String(open));
    toggle.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
  };
  toggle.addEventListener('click', () => setMenu(!nav.classList.contains('open')));
  nav.addEventListener('click', (e) => { if (e.target.closest('a')) setMenu(false); });
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape') setMenu(false); });

  // Hero: colour themes swap the preview (real Lampzi renders of the Jake's Resume template)
  const preview = document.getElementById('theme-preview');
  const swatches = [...document.querySelectorAll('.swatches [role="radio"]')];
  const pick = (btn) => {
    swatches.forEach((b) => b.setAttribute('aria-checked', String(b === btn)));
    swatches.forEach((b) => (b.tabIndex = b === btn ? 0 : -1));
    const src = `assets/themes/jakes-resume-${btn.dataset.theme}.webp`;
    if (preview.getAttribute('src') === src) return;
    preview.classList.add('swapping');
    const next = new Image();
    next.onload = () => { preview.src = src; preview.classList.remove('swapping'); };
    next.src = src;
  };
  swatches.forEach((btn, i) => {
    btn.tabIndex = i === 0 ? 0 : -1;
    btn.addEventListener('click', () => pick(btn));
    btn.addEventListener('keydown', (e) => {
      const step = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 }[e.key];
      if (!step) return;
      e.preventDefault();
      const next = swatches[(i + step + swatches.length) % swatches.length];
      next.focus();
      pick(next);
    });
  });

  // Templates: filter by category
  const filters = [...document.querySelectorAll('.filter')];
  const cards = [...document.querySelectorAll('.tpl')];
  filters.forEach((f) => f.addEventListener('click', () => {
    filters.forEach((x) => x.setAttribute('aria-pressed', String(x === f)));
    cards.forEach((c) => { c.hidden = f.dataset.filter !== 'all' && c.dataset.cat !== f.dataset.filter; });
  }));

  document.getElementById('year').textContent = new Date().getFullYear();
})();
