/* Site chrome: the top bar (navbar) and the footer of every page, kept here
   so a change is made once.

   1. In <head>, with the same path prefix as the page's other scripts:
        <script src="js/site-chrome.js"></script>
   2. Where each one goes in <body>:
        <script>SiteChrome.navbar()</script>
        …
        <script>SiteChrome.footer()</script>

   Each call writes the HTML in place of its own <script> tag while the page
   is still loading, so the bar is there before the first paint and before
   webflow.js, i18n.js and accessibility.js look for it.

   Two styles:
   - Webflow (default): .navbar / .footer-section, translated by i18n.js
     through data-i18n.
   - Glue: .g-navbar / .g-footer, for pages styled with glue.css (404 and the
     freelance pages). Options:
       style: 'glue'
       secondary: { href, label, lang }  replaces the "Download CV" button
       email: false                      leaves the email out of the footer
     Their labels follow <html lang>; 404.html translates them again through
     data-t.

   To add, remove or rename a link, edit NAV below: the navbar, the mobile
   menu and the footer all use it. Add its translations to js/i18n.js
   (nav-… and footer-…) and, for 404.html, to the strings in that page. */
(function () {
  var script = document.currentScript;

  // "js/site-chrome.js", "../../js/site-chrome.js" or "/js/site-chrome.js":
  // the part before "js/" leads back to the site root from this page
  var base = script.getAttribute('src').replace(/js\/site-chrome\.js.*$/, '');
  var siteRoot = new URL('../', script.src).href;
  var here = location.href.split(/[?#]/)[0];
  var isHome = here === siteRoot || here === siteRoot + 'index.html';

  // Sections of the home page, in page order
  var NAV = [
    { id: 'home-sec', key: 'home', en: 'Home', es: 'Inicio' },
    { id: 'portfolio-sec', key: 'portfolio', en: 'Portfolio', es: 'Portafolio' },
    { id: 'story-sec', key: 'about', en: 'About', es: 'Sobre mí' },
    { id: 'companies-sec', key: 'companies', en: 'Companies', es: 'Empresas' },
    { id: 'contact-sec', key: 'contact', en: 'Contact', es: 'Contacto' },
    { id: 'glue-sec', key: 'glue', en: 'Glue', es: 'Glue', footerKey: 'glue-nav' }
  ];

  var SOCIAL = [
    ['IxDF', 'https://ixdf.org/members/rodrigo-meono?r=rodrigo-meono'],
    ['Dribbble', 'https://dribbble.com/uxrodrigo'],
    ['LinkedIn', 'https://www.linkedin.com/in/ux-rodrigo/'],
    ['Goodreads', 'https://www.goodreads.com/user/show/125711399-rodrigo-manuel'],
    ['GitHub', 'https://github.com/rmeoni'],
    ['Instagram', 'https://www.instagram.com/uxrodrigo'],
    ['WhatsApp', 'https://wa.me/50231092159']
  ];

  var EMAIL = 'hello@uxrodrigo.com';
  var RESUME = 'case-study/rodrigo_meono_resume_no_ref_compressed.pdf';

  var TEXT = {
    en: {
      cv: 'Download CV', book: 'Book a call', bookHref: 'book-a-call.html',
      homeLabel: 'UXRodrigo, home', menu: 'Open menu', menuNav: 'Menu',
      footerNav: 'Footer', footerTitle: "Let's get in touch", footerText: "I'd love to hear from you! Please reach out.",
      socialNav: 'Social links', newTab: ' (opens in a new tab)',
      privacy: 'Privacy Policy', terms: 'Terms of Service', glue: 'Glue Design System'
    },
    es: {
      cv: 'Descargar CV', book: 'Agendar llamada', bookHref: 'agendar-video-llamada.html',
      homeLabel: 'UXRodrigo, inicio', menu: 'Abrir menú', menuNav: 'Menú',
      footerNav: 'Pie de página', footerTitle: '¡Pongámonos en contacto!', footerText: '¡Me encantaría saber de ti! Por favor contáctame.',
      socialNav: 'Redes sociales', newTab: ' (se abre en una pestaña nueva)',
      privacy: 'Política de Privacidad', terms: 'Términos de Servicio', glue: 'Sistema de Diseño Glue'
    }
  };

  function lang() { return (document.documentElement.lang || 'en').slice(0, 2) === 'es' ? 'es' : 'en'; }
  function sectionHref(item) { return (isHome ? '' : base + 'index.html') + '#' + item.id; }
  function current(item) { return isHome && item.id === 'home-sec'; }

  // Replaces the <script> tag that called it
  function put(html) {
    var tag = document.currentScript;
    tag.insertAdjacentHTML('beforebegin', html);
    tag.parentNode.removeChild(tag);
  }

  /* ---- Webflow style ---- */

  function webflowNavbar() {
    var l = lang(), t = TEXT[l];
    var links = NAV.map(function (item) {
      return '<a href="' + sectionHref(item) + '"' + (current(item) ? ' aria-current="page"' : '') +
        ' class="nav-link w-inline-block' + (current(item) ? ' w--current' : '') + '">' +
        '<div data-i18n="nav-' + item.key + '">' + item[l] + '</div><div class="hover-line"></div></a>';
    }).join('');
    return '<div data-collapse="medium" data-animation="over-right" data-duration="400" data-easing="ease-out-quart"' +
      ' data-easing2="ease-out-quart" data-w-id="00820dc2-eebe-9efc-6e5f-f888f60782a0" role="banner" class="navbar w-nav">' +
      '<div class="navigation">' +
        '<div class="nav-left"><a href="' + base + 'index.html"' + (isHome ? ' aria-current="page"' : '') +
          ' class="brand w-nav-brand' + (isHome ? ' w--current' : '') + '"><img src="' + base + 'images/Logo-Dark-M.svg"' +
          ' width="200" height="0" alt="" class="logo"></a></div>' +
        '<nav role="navigation" class="nav-menu w-nav-menu">' + links +
          '<div class="nav-mobile-extras">' +
            '<a href="' + base + 'book-a-call.html" class="nav-mobile-book" data-i18n="nav-book-call">' + t.book + '</a>' +
            '<a href="' + base + RESUME + '" download target="_blank" class="nav-mobile-cv" data-i18n="nav-download-cv">' + t.cv + '</a>' +
          '</div>' +
        '</nav>' +
        '<div class="nav-right">' +
          '<a href="' + base + RESUME + '" download target="_blank" class="button-secondary nav-button-secondary" data-i18n="nav-download-cv">' + t.cv + '</a>' +
          '<a href="' + base + 'book-a-call.html" class="button nav-button w-button" data-i18n="nav-book-call">' + t.book + '</a>' +
          '<div class="menu-button w-clearfix w-nav-button"><div class="menu-icon">' +
            '<div class="menu-icon-line-top"></div><div class="menu-icon-line-middle"></div><div class="menu-icon-line-bottom"></div>' +
          '</div></div>' +
        '</div>' +
      '</div></div>';
  }

  function webflowFooter() {
    var l = lang(), t = TEXT[l];
    var line = '<div class="hover-line white"></div>';
    var nav = NAV.map(function (item) {
      return '<a href="' + sectionHref(item) + '"' + (current(item) ? ' aria-current="page"' : '') +
        ' class="footer-nav-link w-inline-block' + (current(item) ? ' w--current' : '') + '">' +
        '<div data-i18n="footer-' + (item.footerKey || item.key) + '">' + item[l] + '</div>' + line + '</a>';
    }).join('');
    var social = SOCIAL.map(function (s) {
      return '<a href="' + s[1] + '" target="_blank" rel="noopener" class="footer-link w-inline-block"><div>' + s[0] + '</div>' + line + '</a>';
    }).join('');
    var dot = '<div class="footer-bottom-divider"></div>';
    return '<div class="footer-section wf-section">' +
      '<div class="footer">' +
        '<div id="w-node-_039a8aaa-fb17-70ae-93eb-1d914075d988-4075d986" class="footer-nav">' + nav + '</div>' +
        '<div class="footer-contact">' +
          '<h3 class="footer-heading" data-i18n="footer-heading">' + (l === 'es' ? '¡Pongámonos en Contacto!' : "Let's Get In Touch") + '</h3>' +
          '<div class="footer-contact-text" data-i18n="footer-text">' + t.footerText + '</div>' +
          '<div class="footer-contact-item"><img src="' + base + 'images/email-white.svg" alt="" class="footer-contact-icon">' +
            '<div><a href="mailto:' + EMAIL + '" style="color:#fff;">' + EMAIL + '</a></div></div>' +
        '</div>' +
        '<div class="footer-links">' + social + '</div>' +
      '</div>' +
      '<div class="footer-bottom">' +
        '<div>© 2026 Rodrigo Meoño</div>' + dot +
        '<a href="' + base + 'privacy-policy.html" class="footer-bottom-link w-inline-block"><div data-i18n="footer-privacy">' + t.privacy + '</div>' + line + '</a>' + dot +
        '<a href="' + base + 'terms-of-service.html" class="footer-bottom-link w-inline-block"><div data-i18n="footer-terms">' + t.terms + '</div>' + line + '</a>' + dot +
        '<a href="https://glue.uxrodrigo.com" target="_blank" rel="noopener" class="footer-bottom-link w-inline-block"><div data-i18n="footer-glue">' + t.glue + '</div>' + line + '</a>' +
      '</div>' +
    '</div>';
  }

  /* ---- Glue style ---- */

  function glueLinks(cls) {
    var l = lang();
    return NAV.map(function (item) {
      var label = item.key === 'glue' ? '' : ' data-t="nav-' + item.key + '"';
      return (cls ? '<li><a class="' + cls + '"' : '<a') + ' href="' + sectionHref(item) + '"' + label + '>' + item[l] + '</a>' + (cls ? '</li>' : '');
    }).join('');
  }

  function glueNavbar(opts) {
    var l = lang(), t = TEXT[l];
    var logo = 'https://glue.uxrodrigo.com/assets/logo/uxrodrigo-logo';
    var book = '<a class="g-button g-button--md{block}" href="' + base + t.bookHref + '" data-t="book" data-t-href="book-href">' + t.book + '</a>';
    var second = opts.secondary
      ? '<a class="g-button g-button--secondary g-button--md{block}" href="' + opts.secondary.href + '" hreflang="' + opts.secondary.lang + '" lang="' + opts.secondary.lang + '">' + opts.secondary.label + '</a>'
      : '<a class="g-button g-button--secondary g-button--md{block}" href="' + base + RESUME + '" download target="_blank" data-t="cv">' + t.cv + '</a>';
    function inBar(html) { return html.replace('{block}', ''); }
    function inPanel(html) { return html.replace('{block}', ' g-button--block'); }
    return '<header class="g-navbar"><div class="g-container">' +
      '<div class="g-navbar__inner">' +
        '<a class="g-navbar__brand g-logo" href="' + (base === '/' ? '/' : base + 'index.html') + '" data-t-label="home-label" aria-label="' + t.homeLabel + '">' +
          '<img class="g-logo__on-light" src="' + logo + '.svg" alt="" width="199" height="30">' +
          '<img class="g-logo__on-dark" src="' + logo + '-white.svg" alt="" width="199" height="30"></a>' +
        '<ul class="g-navbar__links">' + glueLinks('g-navbar__link') + '</ul>' +
        '<div class="g-navbar__actions">' + inBar(second) + inBar(book) +
          '<button class="g-icon-button g-icon-button--plain g-navbar__menu-button" type="button" data-menu aria-controls="menu" aria-expanded="false" aria-label="' + t.menu + '" data-t-label="menu">' +
            '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true" focusable="false"><path d="M4 7h16M4 12h16M4 17h16"/></svg>' +
          '</button>' +
        '</div>' +
      '</div>' +
      '<nav class="g-navbar__panel" id="menu" data-open="false" aria-label="' + t.menuNav + '" data-t-label="menu-nav">' +
        '<ul>' + glueLinks('g-navbar__link') + '</ul>' + inPanel(book) + inPanel(second) +
      '</nav>' +
    '</div></header>';
  }

  function glueFooter(opts) {
    var t = TEXT[lang()];
    var newTab = '<span class="g-visually-hidden" data-t="new-tab">' + t.newTab + '</span>';
    var social = SOCIAL.map(function (s) {
      return '<a href="' + s[1] + '" target="_blank" rel="noopener">' + s[0] + newTab + '</a>';
    }).join('');
    var email = opts.email === false ? '' :
      '<div class="g-footer__email"><svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path fill="currentColor" d="M20,4 L4,4 C2.9,4 2.01,4.9 2.01,6 L2,18 C2,19.1 2.9,20 4,20 L20,20 C21.1,20 22,19.1 22,18 L22,6 C22,4.9 21.1,4 20,4 Z M19.6,8.25 L12.53,12.67 C12.21,12.87 11.79,12.87 11.47,12.67 L4.4,8.25 C4.15,8.09 4,7.82 4,7.53 C4,6.86 4.73,6.46 5.3,6.81 L12,11 L18.7,6.81 C19.27,6.46 20,6.86 20,7.53 C20,7.82 19.85,8.09 19.6,8.25 Z"/></svg>' +
      '<a href="mailto:' + EMAIL + '">' + EMAIL + '</a></div>';
    var dot = '<span class="g-footer__dot" aria-hidden="true"></span>';
    return '<footer class="g-footer">' +
      '<div class="g-container"><div class="g-footer__main">' +
        '<nav class="g-footer__nav" aria-label="' + t.footerNav + '" data-t-label="footer-nav">' + glueLinks('') + '</nav>' +
        '<div class="g-footer__contact">' +
          '<h2 class="g-footer__title" data-t="footer-title">' + t.footerTitle + '</h2>' +
          '<p class="g-footer__text" data-t="footer-text">' + t.footerText + '</p>' + email +
        '</div>' +
        '<nav class="g-footer__links" aria-label="' + t.socialNav + '" data-t-label="social-nav">' + social + '</nav>' +
      '</div></div>' +
      '<div class="g-footer__bottom"><div class="g-container g-footer__bottom-inner">' +
        '<span>© 2026 Rodrigo Meoño</span>' + dot +
        '<a href="' + base + 'privacy-policy.html" data-t="privacy">' + t.privacy + '</a>' + dot +
        '<a href="' + base + 'terms-of-service.html" data-t="terms">' + t.terms + '</a>' + dot +
        '<a href="https://glue.uxrodrigo.com" target="_blank" rel="noopener">Glue Design System</a>' +
      '</div></div>' +
    '</footer>';
  }

  window.SiteChrome = {
    navbar: function (opts) {
      opts = opts || {};
      put(opts.style === 'glue' ? glueNavbar(opts) : webflowNavbar());
    },
    footer: function (opts) {
      opts = opts || {};
      put(opts.style === 'glue' ? glueFooter(opts) : webflowFooter());
    }
  };
})();
