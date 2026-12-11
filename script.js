/* Five small things: theme toggle, mobile menu, condensing header, the
   current section in the menu and the project picker.
   The page works without this file. */

/* ---------- Theme toggle ---------- */
(function () {
  var root = document.documentElement;
  var button = document.querySelector('.theme-toggle');
  function apply(theme) {
    root.dataset.theme = theme;
    document.querySelector('meta[name=theme-color]').content = theme === 'dark' ? '#121020' : '#f6f6f9';   /* browser bar on phones */
    button.setAttribute('aria-label', 'Switch to ' + (theme === 'dark' ? 'light' : 'dark') + ' theme');
  }

  apply(root.dataset.theme);

  button.addEventListener('click', function () {
    var next = root.dataset.theme === 'dark' ? 'light' : 'dark';
    apply(next);
    try { localStorage.setItem('theme', next); } catch (e) {}
  });
})();

/* ---------- Mobile menu ---------- */
(function () {
  var toggle = document.querySelector('.menu-toggle');
  var nav = document.getElementById('site-nav');

  function isOpen() {
    return nav.classList.contains('is-open');
  }
  function setOpen(open) {
    nav.classList.toggle('is-open', open);
    toggle.setAttribute('aria-expanded', String(open));
    toggle.textContent = open ? 'Close' : 'Menu';
  }

  toggle.addEventListener('click', function () {
    var open = !isOpen();
    setOpen(open);
    /* The links come before this button in the page, so Tab would skip them */
    if (open) nav.querySelector('a').focus();
  });
  nav.addEventListener('click', function (event) {
    if (event.target.closest('a')) setOpen(false);
  });
  /* The menu closes when you tab out of it, tap elsewhere or press Escape */
  nav.addEventListener('focusout', function (event) {
    var next = event.relatedTarget;
    if (next && next !== toggle && !nav.contains(next)) setOpen(false);
  });
  document.addEventListener('click', function (event) {
    if (isOpen() && !nav.contains(event.target) && !toggle.contains(event.target)) setOpen(false);
  });
  document.addEventListener('keydown', function (event) {
    if (event.key === 'Escape' && isOpen()) {
      setOpen(false);
      toggle.focus();
    }
  });
})();

/* ---------- Condense the header after scrolling ---------- */
(function () {
  var header = document.querySelector('.site-header');
  function update() {
    var y = window.scrollY;
    /* Two thresholds so the header does not flicker around one point */
    if (y > 48) header.classList.add('is-scrolled');
    else if (y < 8) header.classList.remove('is-scrolled');
  }
  window.addEventListener('scroll', update, { passive: true });
  update();
})();

/* ---------- Mark the section being read in the menu ---------- */
(function () {
  var items = [];
  document.querySelectorAll('.site-nav a[href^="#"]').forEach(function (link) {
    var section = document.querySelector(link.getAttribute('href'));
    if (section) items.push({ link: link, section: section });
  });
  if (!items.length) return;                   /* blog pages link elsewhere */

  function update() {
    var line = window.innerHeight * 0.3;
    var atEnd = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 2;
    var current = null;
    items.forEach(function (item) {
      if (item.section.getBoundingClientRect().top <= line) current = item;
    });
    /* The last section may be too short to ever reach the line */
    if (atEnd) current = items[items.length - 1];
    items.forEach(function (item) {
      if (item === current) item.link.setAttribute('aria-current', 'location');
      else item.link.removeAttribute('aria-current');
    });
  }

  window.addEventListener('scroll', update, { passive: true });
  window.addEventListener('resize', update);
  update();
})();

/* ---------- Project picker: a small card fills the big panel ---------- */
(function () {
  var showcase = document.querySelector('.showcase');
  if (!showcase) return;                       /* blog pages have none */
  var panels = showcase.querySelectorAll('[data-project]');
  var picks = document.querySelectorAll('.project-pick');

  function find(hash) {
    for (var i = 0; i < panels.length; i++) {
      if ('#' + panels[i].id === hash) return panels[i];
    }
    return null;
  }
  function show(panel) {
    panels.forEach(function (p) { p.classList.toggle('is-active', p === panel); });
    picks.forEach(function (pick) {
      var chosen = pick.getAttribute('href') === '#' + panel.id;
      pick.closest('.project').classList.toggle('is-selected', chosen);
      if (chosen) pick.setAttribute('aria-current', 'true');
      else pick.removeAttribute('aria-current');
    });
  }

  showcase.classList.add('is-ready');
  show(find(location.hash) || panels[0]);

  /* Any link to a project (a card, or the "Latest" strip) selects it */
  document.addEventListener('click', function (event) {
    var link = event.target.closest('a[href^="#"]');
    var panel = link && find(link.getAttribute('href'));
    if (!panel || event.ctrlKey || event.metaKey || event.shiftKey) return;
    event.preventDefault();
    show(panel);
    history.replaceState(null, '', '#' + panel.id);
    panel.focus({ preventScroll: true });
    panel.scrollIntoView({ block: 'start' });
  });

  window.addEventListener('hashchange', function () {
    var panel = find(location.hash);
    if (panel) show(panel);
  });
})();
