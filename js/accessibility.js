/* Accessibility settings: a round button in the bottom-right corner of every
   page that opens a panel (a bottom sheet on phones).
   Loaded in <head> so saved settings apply before first paint:
   - text size, 1.0x to 2.0x: --user-text-scale on <html>; every font-size and
     line-height in css/ is multiplied by it
   - text spacing and underlined links: classes on <html>
   - dark mode: the row is #dark-mode-toggle, which each page's theme script
     binds on DOMContentLoaded (after this file has created it)
   - language: window.__setLanguage, from i18n.js or 404.html
   Styles are in css/accessibility.css. The markup is created here, so all
   pages share one copy. */
(function () {
  var MIN = 10, MAX = 20, STEP = 1;   // in tenths, to avoid 1.2000000000000002
  var SIZE_KEY = 'textScale';
  var root = document.documentElement;
  var phone = window.matchMedia('(max-width: 767px)');

  var STRINGS = {
    en: {
      title: 'Accessibility settings', close: 'Close', size: 'Text size',
      less: 'Decrease text size', more: 'Increase text size',
      language: 'Language', theme: 'Dark mode', spacing: 'More text spacing', links: 'Underline links',
      reset: 'Reset settings'
    },
    es: {
      title: 'Ajustes de accesibilidad', close: 'Cerrar', size: 'Tamaño del texto',
      less: 'Reducir el tamaño del texto', more: 'Aumentar el tamaño del texto',
      language: 'Idioma', theme: 'Modo oscuro', spacing: 'Más espacio en el texto', links: 'Subrayar enlaces',
      reset: 'Restablecer ajustes'
    }
  };

  function load(key) { try { return localStorage.getItem(key); } catch (e) { return null; } }
  function save(key, value) { try { localStorage.setItem(key, value); } catch (e) {} }

  /* ---- Settings ---- */

  // On/off settings: saved under `key`, shown as a class on <html>
  var toggles = {
    spacing: { key: 'a11ySpacing', cls: 'a11y-spacing', on: false },
    links: { key: 'a11yLinks', cls: 'a11y-links', on: false }
  };
  var size = MIN;
  var ui = null;

  function clamp(n) { return Math.min(MAX, Math.max(MIN, n)); }
  function sizeLabel() { return (size / 10).toFixed(1); }

  function readAll() {
    var saved = Math.round(parseFloat(load(SIZE_KEY)) * 10);
    size = isNaN(saved) ? MIN : clamp(saved);
    Object.keys(toggles).forEach(function (name) {
      toggles[name].on = load(toggles[name].key) === '1';
    });
  }

  function apply() {
    root.style.setProperty('--user-text-scale', sizeLabel());
    root.classList.toggle('text-scaled', size > MIN);
    root.classList.toggle('text-scaled-lg', size >= 15);
    Object.keys(toggles).forEach(function (name) {
      root.classList.toggle(toggles[name].cls, toggles[name].on);
    });
    syncUi();
  }

  function saveAll() {
    save(SIZE_KEY, sizeLabel());
    Object.keys(toggles).forEach(function (name) {
      save(toggles[name].key, toggles[name].on ? '1' : '0');
    });
    apply();
    // Scripts that measure the layout (nav spy, story) listen to resize
    window.dispatchEvent(new Event('resize'));
  }

  function isDark() { return root.getAttribute('data-theme') === 'dark'; }

  function syncUi() {
    if (!ui) return;
    ui.value.textContent = sizeLabel() + 'x';
    // aria-disabled, not disabled: the button keeps focus at the limit
    ui.less.setAttribute('aria-disabled', String(size <= MIN));
    ui.more.setAttribute('aria-disabled', String(size >= MAX));
    ui.spacing.setAttribute('aria-checked', String(toggles.spacing.on));
    ui.links.setAttribute('aria-checked', String(toggles.links.on));
    ui.theme.setAttribute('aria-checked', String(isDark()));
    ui.en.setAttribute('aria-pressed', String(root.lang.slice(0, 2) !== 'es'));
    ui.es.setAttribute('aria-pressed', String(root.lang.slice(0, 2) === 'es'));
  }

  readAll();
  apply();

  /* ---- Button and panel ---- */

  function row(name) {
    return '<button type="button" class="a11y-row" role="switch" data-a11y="' + name + '">' +
      '<span data-a11y-text="' + name + '"></span><span class="a11y-switch" aria-hidden="true"></span></button>';
  }

  function build() {
    var fab = document.createElement('button');
    fab.type = 'button';
    fab.className = 'a11y-fab';
    fab.setAttribute('aria-haspopup', 'dialog');
    fab.setAttribute('aria-expanded', 'false');
    fab.setAttribute('aria-controls', 'a11y-panel');
    fab.innerHTML = '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" focusable="false"><path d="M20.5 6c-2.61.7-5.67 1-8.5 1s-5.89-.3-8.5-1L3 8c1.86.5 4 .83 6 1v13h2v-6h2v6h2V9c2-.17 4.14-.5 6-1l-.5-2zM12 6c1.1 0 2-.9 2-2s-.9-2-2-2-2 .9-2 2 .9 2 2 2z"/></svg>';
    // Sits above "Go to top"; takes the corner itself where there is none
    if (document.querySelector('.top-button')) fab.classList.add('a11y-fab--stacked');

    var panel = document.createElement('dialog');
    panel.id = 'a11y-panel';
    panel.className = 'a11y-panel';
    panel.setAttribute('aria-labelledby', 'a11y-title');
    panel.innerHTML =
      '<div class="a11y-head"><h2 class="a11y-title" id="a11y-title" data-a11y-text="title"></h2>' +
      '<button type="button" class="a11y-close" data-a11y="close"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true" focusable="false"><path d="M6 6l12 12M18 6L6 18"/></svg></button></div>' +
      '<div class="a11y-size" role="group" aria-labelledby="a11y-size-label">' +
        '<span id="a11y-size-label" data-a11y-text="size"></span>' +
        '<div class="a11y-stepper">' +
          '<button type="button" data-a11y="less">\u2212</button>' +
          '<span class="a11y-value" aria-live="polite"></span>' +
          '<button type="button" data-a11y="more">+</button>' +
        '</div></div>' +
      '<div class="a11y-row a11y-language" role="group" aria-labelledby="a11y-language-label">' +
        '<span id="a11y-language-label" data-a11y-text="language"></span>' +
        '<div class="a11y-segments">' +
          '<button type="button" lang="en" data-a11y="en">English</button>' +
          '<button type="button" lang="es" data-a11y="es">Español</button>' +
        '</div></div>' +
      row('theme') + row('spacing') + row('links') +
      '<button type="button" class="a11y-reset" data-a11y="reset"><span data-a11y-text="reset"></span></button>';

    document.body.appendChild(fab);
    document.body.appendChild(panel);

    ui = { fab: fab, panel: panel, value: panel.querySelector('.a11y-value') };
    ['close', 'less', 'more', 'theme', 'spacing', 'links', 'reset', 'en', 'es'].forEach(function (name) {
      ui[name] = panel.querySelector('[data-a11y="' + name + '"]');
    });
    // What the theme scripts look for (404.html uses the data attribute)
    ui.theme.id = 'dark-mode-toggle';
    ui.theme.setAttribute('data-theme-toggle', '');
    // Pages without translations (401 and old templates) have no language option
    if (!window.__setLanguage) panel.querySelector('.a11y-language').hidden = true;
  }

  function translate() {
    var t = STRINGS[root.lang.slice(0, 2) === 'es' ? 'es' : 'en'];
    ui.panel.querySelectorAll('[data-a11y-text]').forEach(function (el) {
      el.textContent = t[el.getAttribute('data-a11y-text')];
    });
    [[ui.fab, t.title], [ui.close, t.close], [ui.less, t.less], [ui.more, t.more]].forEach(function (p) {
      p[0].setAttribute('aria-label', p[1]);
      p[0].title = p[1];
    });
  }

  var closing = 0;

  function isOpen() { return ui.panel.open && ui.panel.classList.contains('is-open'); }

  function open() {
    clearTimeout(closing);
    if (ui.panel.open) ui.panel.close();
    // Phones: modal, which dims the page and keeps focus inside the sheet
    if (phone.matches) {
      ui.panel.showModal();
      root.classList.add('a11y-lock');
    } else {
      ui.panel.show();
    }
    void ui.panel.offsetWidth; // start the transition from the closed state
    ui.panel.classList.add('is-open');
    ui.fab.setAttribute('aria-expanded', 'true');
  }

  function close(returnFocus) {
    if (!isOpen()) return;
    ui.panel.classList.remove('is-open');
    ui.fab.setAttribute('aria-expanded', 'false');
    root.classList.remove('a11y-lock');
    closing = setTimeout(function () {
      var inside = ui.panel.contains(document.activeElement);
      ui.panel.close();
      if (returnFocus && inside) ui.fab.focus({ preventScroll: true });
    }, 250); // the transition in accessibility.css
  }

  function bind() {
    ui.fab.addEventListener('click', function () { if (isOpen()) close(true); else open(); });
    ui.close.addEventListener('click', function () { close(true); });

    function step(by) {
      var next = clamp(size + by);
      if (next === size) return;
      size = next;
      saveAll();
    }
    ui.less.addEventListener('click', function () { step(-STEP); });
    ui.more.addEventListener('click', function () { step(STEP); });

    ['spacing', 'links'].forEach(function (name) {
      ui[name].addEventListener('click', function () {
        toggles[name].on = !toggles[name].on;
        saveAll();
      });
    });

    ['en', 'es'].forEach(function (lang) {
      ui[lang].addEventListener('click', function () {
        if (window.__setLanguage && root.lang.slice(0, 2) !== lang) window.__setLanguage(lang);
      });
    });

    ui.reset.addEventListener('click', function () {
      size = MIN;
      toggles.spacing.on = toggles.links.on = false;
      saveAll();
    });

    // Escape and clicks outside close it
    ui.panel.addEventListener('cancel', function (e) { e.preventDefault(); close(true); });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && isOpen()) { e.preventDefault(); close(true); }
    });
    document.addEventListener('pointerdown', function (e) {
      if (!isOpen() || ui.fab.contains(e.target)) return;
      var r = ui.panel.getBoundingClientRect();
      if (e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom) close(false);
    });
    // Panel and sheet open differently: close it when crossing the breakpoint
    phone.addEventListener('change', function () { close(false); });
  }

  /* ---- Promo bar ----
     The page header is pushed down by it, and it wraps when text is larger */
  function watchPromoBar() {
    var bar = document.querySelector('.promo-bar');
    if (!bar || !window.ResizeObserver) return;
    new ResizeObserver(function () {
      if (size > MIN && bar.offsetHeight) root.style.setProperty('--promo-bar-height', bar.offsetHeight + 'px');
      else root.style.removeProperty('--promo-bar-height');
    }).observe(bar);
  }

  /* ---- Top bar ----
     One row: when larger text does not fit, drop things step by
     step. All of them are in the menu too. See .nav-fit-1 to 3 in the CSS. */
  var navBar = null;

  function fitNav() {
    if (!navBar) return;
    var row = navBar.querySelector('.navigation, .g-navbar__inner');
    // While open, Webflow's menu is out of the row: measured when it closes
    if (!row || navBar.querySelector('[data-nav-menu-open]')) return;
    var webflow = navBar.classList.contains('w-nav');

    function setLevel(level) {
      [1, 2, 3].forEach(function (n) { root.classList.toggle('nav-fit-' + n, level >= n); });
      // What Webflow's own CSS uses to swap the links for the menu button
      if (webflow) navBar.setAttribute('data-collapse', level >= 2 ? 'all' : 'medium');
    }

    setLevel(0);
    for (var level = 1; size > MIN && level <= 3 && row.scrollWidth > row.clientWidth + 1; level++) setLevel(level);
  }

  // Before first paint: as soon as the bar has been parsed
  var parsing = new MutationObserver(function () {
    navBar = document.querySelector('.navbar, .g-navbar');
    if (!navBar || !navBar.nextElementSibling) return;
    parsing.disconnect();
    fitNav();
  });
  parsing.observe(root, { childList: true, subtree: true });

  function watchNav() {
    parsing.disconnect();
    navBar = document.querySelector('.navbar, .g-navbar');
    if (!navBar) return;
    fitNav();
    window.addEventListener('resize', fitNav);
    window.addEventListener('load', fitNav);
    if (document.fonts) document.fonts.ready.then(fitNav);
    var menu = navBar.querySelector('.nav-menu');
    if (menu) new MutationObserver(fitNav).observe(menu, { attributes: true, attributeFilter: ['data-nav-menu-open'] });
  }

  document.addEventListener('DOMContentLoaded', function () {
    build();
    bind();
    translate();
    syncUi();
    watchPromoBar();
    watchNav();
    // i18n.js and the theme scripts change these attributes on <html>
    new MutationObserver(function () { translate(); syncUi(); requestAnimationFrame(fitNav); })
      .observe(root, { attributes: true, attributeFilter: ['lang', 'data-theme'] });
  });

  // Keep other open tabs in step
  window.addEventListener('storage', function (e) {
    if (e.key === SIZE_KEY || /^a11y/.test(e.key || '')) { readAll(); apply(); fitNav(); }
  });
})();
