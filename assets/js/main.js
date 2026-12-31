/* ============================================================
   SITE CONFIGURATION: edit these two values
   WhatsApp: digits only, with country code and no "+" (starts with 62 in Indonesia)
   ============================================================ */
const WHATSAPP_NUMBER = "6281288052340"; // 0812-8805-2340
// <!-- SLOT NOMOR WA KE-2 --> isi di antara tanda kutip, format 62xxxxxxxxxx
const WHATSAPP_NUMBER_2 = "";
const OFFICIAL_EMAIL = "montessoriglobal.unggul@gmail.com";

(function () {
  'use strict';
  if (window.PKBM) return; // never bind listeners twice

  // Shared interaction standard for every page
  var style = document.createElement('style');
  style.textContent = 'a,button,summary{transition:color .3s ease-in-out,background-color .3s ease-in-out,border-color .3s ease-in-out,box-shadow .3s ease-in-out,opacity .3s ease-in-out,transform .3s ease-in-out,translate .3s ease-in-out,scale .3s ease-in-out;-webkit-tap-highlight-color:transparent}' +
    'button:active,a[class*="btn"]:active,nav a:active,#mobile-menu a:active{scale:.96}' +
    '#back-to-top,[data-wa-float]{margin-bottom:env(safe-area-inset-bottom,0px)}' +
    '#site-footer a{display:inline-block;padding:4px 0}body:has(form input:focus,form textarea:focus,form select:focus) #back-to-top{display:none}' +
    '@media (prefers-reduced-motion:reduce){*,*::before,*::after{transition:none!important;animation:none!important;scroll-behavior:auto!important}button:active,a:active{scale:none}}';
  style.textContent +=
    '.goog-te-banner-frame,.goog-te-banner-frame.skiptranslate,body>.skiptranslate,#goog-gt-tt{display:none!important}' +
    'body{top:0!important}.goog-te-gadget{font-size:0!important}.goog-logo-link,.goog-te-gadget span{display:none!important}' +
    '.goog-text-highlight{background:none!important;box-shadow:none!important}' +
    '#google_translate_element{position:absolute;left:-9999px;top:0}';
  document.head.appendChild(style);

  var CONFIG = Object.freeze({
    name: 'PKBM SEKOLAH MONTESSORI GLOBAL INDONESIA UNGGUL',
    email: OFFICIAL_EMAIL,
    address: 'Komplek Depok Maharaja Blok D7, Jl. Sawangan, Depok, Jawa Barat, Indonesia.',
    whatsapp: WHATSAPP_NUMBER,
    whatsapp2: WHATSAPP_NUMBER_2,
    hours: ['Monday – Saturday: 08.00 – 16.00 WIB']
  });

  // Shared Tailwind theme (this file loads right after the Tailwind CDN)
  if (window.tailwind) {
    window.tailwind.config = { theme: { extend: {
      colors: { navy: '#0A192F', gold: '#D4AF37', ivory: '#FAF9F6', muted: '#4A5568' },
      fontFamily: { serif: ['"Playfair Display"', 'Georgia', 'serif'], sans: ['"Plus Jakarta Sans"', 'system-ui', 'sans-serif'] }
    } } };
  }

  // Image fallback, registered immediately so early load errors are caught
  var FALLBACK = 'data:image/svg+xml,' + encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" width="800" height="600"><rect width="100%" height="100%" fill="#1d2d49"/><path d="M340 300h120M400 240v120" stroke="#D4AF37" stroke-width="3"/></svg>');
  function fixImage(img) {
    if (img.dataset.fallback) return;
    img.dataset.fallback = '1';
    img.removeAttribute('srcset');
    img.src = FALLBACK;
  }
  document.addEventListener('error', function (e) {
    var img = e.target;
    // An inline onerror gets the first attempt; the neutral placeholder covers a second failure
    if (img && img.tagName === 'IMG' && !img.onerror && !img.getAttribute('onerror')) fixImage(img);
    else if (img && img.tagName === 'IMG' && img.getAttribute('onerror') && img.dataset.tried) fixImage(img);
    else if (img && img.tagName === 'IMG') img.dataset.tried = '1';
  }, true);

  var GROUPS = [
    ['Academic', [['academic.html', 'Academic Programs'], ['academies.html', 'Global Academies'], ['inclusive.html', 'Inclusive Education'], ['language.html', 'Language Center']]],
    ['Career & Future', [['career.html', 'Global Career'], ['university.html', 'University Center']]],
    ['Global Network', [['partnership.html', 'Global Partnership'], ['research.html', 'Research & Innovation'], ['news.html', 'News & Events']]]
  ];

  // Lucide placeholder; the fallback text stays on pages without the library
  function icon(name, fallback) {
    return '<i data-lucide="' + name + '" class="inline-block w-4 h-4 shrink-0 align-middle text-gold empty:hidden" aria-hidden="true">' + (fallback || '') + '</i>';
  }
  function drawIcons() {
    if (window.lucide && window.lucide.createIcons) window.lucide.createIcons();
  }
  function reducedMotion() {
    return !!(window.matchMedia('(prefers-reduced-motion: reduce)') || {}).matches;
  }

  function chevron() {
    return '<i data-lucide="chevron-down" class="inline-block w-4 h-4 shrink-0 align-middle text-gold transition-transform duration-300 group-aria-expanded:rotate-180" aria-hidden="true">▾</i>';
  }

  // Three-line institutional brand, shared by header and footer
  function brand() {
    return '<span class="flex items-center gap-3 notranslate" translate="no">' +
      '<span class="flex w-10 h-10 shrink-0 items-center justify-center border border-gold text-gold">' + icon('graduation-cap', 'M') + '</span>' +
      '<span class="block whitespace-nowrap font-serif leading-[1.15] text-white"><span class="block text-[11px] text-gold">PKBM SEKOLAH</span><span class="block text-sm">MONTESSORI GLOBAL</span><span class="block text-sm">INDONESIA UNGGUL</span></span></span>';
  }

  function switcher() {
    function button(code, label) {
      return '<button type="button" data-lang="' + code + '" aria-pressed="false" aria-label="' + label + '" class="min-w-[44px] min-h-[44px] px-2 text-sm font-semibold aria-pressed:bg-gold aria-pressed:text-navy">' + code.toUpperCase() + '</button>';
    }
    return '<div role="group" aria-label="Language" translate="no" class="notranslate flex items-center border border-gold/50 text-white">' + button('en', 'English') + '<span aria-hidden="true" class="text-gold">|</span>' + button('id', 'Bahasa Indonesia') + '</div>';
  }

  /* ---------- Google Website Translator: loaded only when Indonesian is chosen ---------- */
  // The visitor's own choice is the authority. Google rewrites its cookie in its own format,
  // so the cookie alone cannot tell us which language the page is in.
  var LANGUAGE_KEY = 'pkbm-language';
  var chosenLanguage = null;
  var translatorCreated = false;
  var pollTimer = null;
  var reloading = false;

  function cookieSaysIndonesian() {
    // Matches /en/id, /auto/id and the percent-encoded forms
    return /(?:^|;\s*)googtrans=(?:\/|%2F)[^;]*?(?:\/|%2F)id(?:;|$)/i.test(document.cookie);
  }

  function savedLanguage() {
    if (chosenLanguage) return chosenLanguage;
    try {
      var stored = window.localStorage.getItem(LANGUAGE_KEY);
      if (stored === 'en' || stored === 'id') return stored;
    } catch (e) { /* storage blocked: fall back to the cookie */ }
    return cookieSaysIndonesian() ? 'id' : 'en';
  }

  function saveLanguage(code) {
    chosenLanguage = code;
    try { window.localStorage.setItem(LANGUAGE_KEY, code); } catch (e) { /* kept in memory only */ }
  }

  function pageIsTranslated() {
    return /\btranslated-(ltr|rtl)\b/.test(document.documentElement.className) ||
      !!document.querySelector('main font, header font, footer font');
  }

  // Sets or expires only the googtrans cookie, across every domain and path it can live on
  function writeLanguageCookie(indonesian) {
    var expiry = indonesian ? '' : ';expires=Thu, 01 Jan 1970 00:00:00 GMT;max-age=0';
    var base = 'googtrans=' + (indonesian ? '/en/id' : '');
    var paths = ['/'];
    var domains = [''];
    var parts = location.hostname.split('.');
    if (!indonesian) {
      location.pathname.split('/').slice(1, -1).reduce(function (prefix, folder) {
        var path = prefix + '/' + folder;
        paths.push(path, path + '/');
        return path;
      }, '');
    }
    if (location.hostname) domains.push(location.hostname, '.' + location.hostname);
    while (parts.length > 2) {
      parts.shift();
      domains.push('.' + parts.join('.'));
    }
    paths.forEach(function (path) {
      domains.forEach(function (domain) {
        document.cookie = base + ';path=' + path + (domain ? ';domain=' + domain : '') + expiry;
      });
    });
  }

  function markLanguage(code) {
    document.querySelectorAll('[data-lang]').forEach(function (b) { b.setAttribute('aria-pressed', String(b.getAttribute('data-lang') === code)); });
  }

  function translationFailed() {
    clearTimeout(pollTimer);
    saveLanguage('en');
    writeLanguageCookie(false);
    markLanguage('en');
    var script = document.getElementById('google-translate-script');
    if (script && !translatorCreated) script.remove(); // allows a clean retry
    if (document.getElementById('translate-error')) return;
    var note = document.createElement('p');
    note.id = 'translate-error';
    note.setAttribute('role', 'alert');
    note.className = 'fixed inset-x-4 bottom-24 z-50 mx-auto max-w-md bg-white text-navy border border-gold p-4 text-sm shadow-xl';
    note.textContent = 'Translation is unavailable right now. Please try again later.';
    document.body.appendChild(note);
    setTimeout(function () { note.remove(); }, 6000);
  }

  function loadTranslator() {
    if (document.getElementById('google-translate-script')) return;
    if (!document.getElementById('google_translate_element')) {
      var box = document.createElement('div');
      box.id = 'google_translate_element';
      box.setAttribute('aria-hidden', 'true');
      document.body.appendChild(box);
    }
    window.googleTranslateElementInit = function () {
      if (translatorCreated) return;
      translatorCreated = true;
      new window.google.translate.TranslateElement({ pageLanguage: 'en', includedLanguages: 'en,id', autoDisplay: false }, 'google_translate_element');
    };
    var script = document.createElement('script');
    script.id = 'google-translate-script';
    script.src = 'https://translate.google.com/translate_a/element.js?cb=googleTranslateElementInit';
    script.async = true;
    script.onerror = translationFailed;
    document.body.appendChild(script);
  }

  // The dropdown appears some time after the script loads, so wait for it (up to 30 seconds)
  function selectIndonesian(tries) {
    clearTimeout(pollTimer);
    if (savedLanguage() !== 'id') return;
    var combo = document.querySelector('#google_translate_element select.goog-te-combo');
    if (combo && combo.querySelector('option[value="id"]')) {
      combo.value = 'id';
      combo.dispatchEvent(new Event('change'));
    } else if (tries < 150) {
      pollTimer = setTimeout(function () { selectIndonesian(tries + 1); }, 200);
    } else {
      translationFailed();
    }
  }

  function translate() {
    loadTranslator();
    selectIndonesian(0);
  }

  function chooseLanguage(code) {
    if (code !== 'en' && code !== 'id') return;
    saveLanguage(code);
    writeLanguageCookie(code === 'id');
    markLanguage(code);
    if (code === 'id') {
      if (!pageIsTranslated()) translate();
      return;
    }
    clearTimeout(pollTimer);
    // A clean reload restores the untouched English page. It happens only on this click, never on load.
    if (!reloading && (pageIsTranslated() || document.getElementById('google-translate-script'))) {
      reloading = true;
      if (location.hash.indexOf('googtrans') !== -1) history.replaceState(null, '', location.pathname + location.search);
      location.reload();
    }
  }

  function initLanguage() {
    var shown = savedLanguage();
    markLanguage(shown);
    // Delegated, so clicks on elements nested inside a button still count
    document.addEventListener('click', function (e) {
      var button = e.target.closest('[data-lang]');
      if (button) chooseLanguage(button.getAttribute('data-lang'));
    }, true);
    window.addEventListener('pageshow', function (e) {
      // A page restored by Back/Forward may still show the previous language
      if (!e.persisted) return;
      chosenLanguage = null;
      if (savedLanguage() !== shown) location.reload();
    });
    writeLanguageCookie(shown === 'id');
    if (shown === 'id') translate();
  }

  function currentPage() {
    var file = location.pathname.split('/').pop() || 'index.html';
    return file.indexOf('.') === -1 ? file + '.html' : file;
  }

  function link(href, label, cls) {
    var active = href === currentPage();
    return '<a href="' + href + '" class="' + cls + (active ? ' underline decoration-gold decoration-2 underline-offset-8' : '') + '"' + (active ? ' aria-current="page"' : '') + '>' + label + '</a>';
  }

  function headerHTML() {
    var top = 'px-3 py-2 text-sm font-medium hover:text-gold';
    var desktop = GROUPS.map(function (g, i) {
      var active = g[1].some(function (p) { return p[0] === currentPage(); });
      return '<div class="relative" data-dropdown><button type="button" class="group ' + top + (active ? ' text-gold' : '') + '" aria-expanded="false" aria-controls="dd' + i + '">' + g[0] + ' ' + chevron() + '</button>' +
        '<div id="dd' + i + '" class="invisible opacity-0 translate-y-2 absolute left-0 top-full w-60 pt-2 z-50 transition-all duration-300 ease-in-out"><div class="bg-white text-navy border-t-2 border-gold shadow-xl py-2">' +
        g[1].map(function (p) { return link(p[0], p[1], 'block px-5 py-2.5 text-sm hover:bg-ivory'); }).join('') + '</div></div></div>';
    }).join('');
    var row = 'flex items-center min-h-[52px] border-b border-white/10';
    var mobile = link('index.html', 'Home', row) + link('about.html', 'About Us', row) + GROUPS.map(function (g, i) {
      var here = g[1].some(function (p) { return p[0] === currentPage(); });
      return '<div class="border-b border-white/10"><button type="button" id="subb' + i + '" data-accordion-trigger aria-controls="sub' + i + '" aria-expanded="false"' + (here ? ' data-open' : '') +
        ' class="group flex w-full items-center justify-between min-h-[52px] text-left' + (here ? ' text-gold' : '') + '">' + g[0] + chevron() + '</button>' +
        '<div id="sub' + i + '" data-accordion-panel><div class="pl-4 pb-3">' + g[1].map(function (p) { return link(p[0], p[1], 'flex items-center min-h-[48px] text-white/80'); }).join('') + '</div></div></div>';
    }).join('') + link('admission.html', 'Admission', 'btn-drawer block mt-6 py-4 text-center rounded-lg bg-gold text-navy font-semibold');
    var drawer = '<div id="mobile-menu" class="xl:hidden fixed inset-0 z-50 overflow-hidden invisible text-white transition-all duration-300 ease-in-out">' +
      '<div data-drawer-close class="absolute inset-0 bg-navy/60 backdrop-blur-sm opacity-0 transition-opacity duration-300 touch-none" aria-hidden="true"></div>' +
      '<div data-drawer-panel role="dialog" aria-modal="true" aria-label="Menu" class="absolute inset-y-0 right-0 w-[min(90%,24rem)] flex flex-col bg-navy shadow-2xl translate-x-full transition-transform duration-300 ease-in-out">' +
      '<div class="flex items-center justify-between p-4">' + switcher() + '<button type="button" data-drawer-close class="w-12 h-12 text-2xl" aria-label="Close menu">' + icon('x', '✕') + '</button></div>' +
      '<nav aria-label="Mobile" data-accordion data-multiple class="grow overflow-y-auto overscroll-contain px-6 pb-10">' + mobile + '</nav></div></div>';

    return '<a href="#main" class="sr-only focus:not-sr-only focus:absolute focus:z-50 focus:bg-gold focus:text-navy focus:p-3">Skip to content</a>' +
      '<header class="fixed inset-x-0 top-0 z-40 bg-transparent text-white border-b border-transparent transition duration-300"><div class="max-w-7xl mx-auto h-20 px-5 flex items-center justify-between">' +
      '<a href="index.html" aria-label="' + CONFIG.name + ', home" class="shrink-0">' + brand() + '</a>' +
      '<nav aria-label="Main" class="hidden xl:flex items-center gap-1">' + link('index.html', 'Home', top) + link('about.html', 'About Us', top) + desktop + link('admission.html', 'Admission', 'ml-3 px-4 py-2.5 text-sm font-semibold bg-gold text-navy hover:bg-white') + '<div class="ml-3">' + switcher() + '</div></nav>' +
      '<button type="button" id="menu-btn" class="xl:hidden w-12 h-12 text-2xl" aria-expanded="false" aria-controls="mobile-menu" aria-label="Open menu">' + icon('menu', '☰') + '</button></div>' +
      '</header>' + drawer;
  }

  function footerHTML() {
    function column(title, items) {
      return '<div><h2 class="font-serif text-lg text-gold mb-4">' + title + '</h2><ul class="space-y-2">' + items.map(function (i) { return '<li>' + i + '</li>'; }).join('') + '</ul></div>';
    }
    function a(href, label) { return '<a class="hover:text-gold" href="' + href + '">' + label + '</a>'; }
    var academies = ['International Hospitality', 'Caregiver & Elderly Care', 'Culinary & Food Services', 'Digital Technology & Creative Media', 'Beauty, Spa & Herbal Wellness'];
    return '<footer class="bg-navy text-white/80 text-sm border-t-4 border-gold"><div class="max-w-7xl mx-auto px-5 py-16 grid gap-10 sm:grid-cols-2 lg:grid-cols-5">' +
      '<div><div class="mb-4">' + brand() + '</div><p>A learning community connecting equivalency education, practical skills, inclusion and global perspectives.</p></div>' +
      column('Quick Links', [a('index.html', 'Home'), a('about.html', 'About Us'), a('admission.html', 'Admission'), a('news.html', 'News & Events')]) +
      column('Academic Programs', [a('academic.html', 'Programs Overview'), a('inclusive.html', 'Inclusive Education'), a('language.html', 'Language Center'), a('university.html', 'University Center')]) +
      column('Global Academies', academies.map(function (n) { return a('academies.html', n); })) +
      column('Contact', [icon('mail') + ' <a class="break-all hover:text-gold" href="mailto:' + CONFIG.email + '">' + CONFIG.email + '</a>', icon('map-pin') + ' <address class="not-italic inline">' + CONFIG.address + '</address>'].concat(CONFIG.hours.map(function (h) { return icon('clock') + ' ' + h; }))) +
      '</div><p class="border-t border-white/10 py-6 px-5 text-center">© ' + new Date().getFullYear() + ' <span class="notranslate" translate="no">' + CONFIG.name + '</span>. All Rights Reserved.</p></footer>';
  }

  function initNav() {
    var drops = Array.prototype.slice.call(document.querySelectorAll('[data-dropdown]'));
    function set(d, open) {
      d.querySelector('button').setAttribute('aria-expanded', String(open));
      clearTimeout(d.closeTimer);
      ['invisible', 'opacity-0', 'translate-y-2'].forEach(function (c) { d.lastElementChild.classList.toggle(c, !open); });
      if (!open) delete d.dataset.hover;
    }
    function closeAll(except) { drops.forEach(function (d) { if (d !== except) set(d, false); }); }
    drops.forEach(function (d) {
      var btn = d.querySelector('button');
      d.addEventListener('pointerenter', function (e) {
        if (e.pointerType === 'mouse') { clearTimeout(d.closeTimer); closeAll(d); set(d, true); d.dataset.hover = '1'; }
      });
      d.addEventListener('pointerleave', function (e) { if (e.pointerType === 'mouse') d.closeTimer = setTimeout(function () { set(d, false); }, 150); });
      btn.addEventListener('click', function () {
        // The first click after hovering keeps the menu open
        var open = d.dataset.hover ? true : btn.getAttribute('aria-expanded') !== 'true';
        delete d.dataset.hover;
        closeAll(d);
        set(d, open);
      });
      d.addEventListener('focusout', function (e) { if (e.relatedTarget && !d.contains(e.relatedTarget)) set(d, false); });
    });
    document.addEventListener('click', function (e) { if (!e.target.closest('[data-dropdown]')) closeAll(); });

    var menu = document.getElementById('mobile-menu');
    var menuBtn = document.getElementById('menu-btn');
    function isOpen() { return !!menu && !menu.classList.contains('invisible'); }
    function setMenu(open) {
      if (!menu || !menuBtn || open === isOpen()) return;
      menu.classList.toggle('invisible', !open);
      menu.querySelector('[data-drawer-close]').classList.toggle('opacity-0', !open);
      menu.querySelector('[data-drawer-panel]').classList.toggle('translate-x-full', !open);
      menuBtn.setAttribute('aria-expanded', String(open));
      menuBtn.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
      document.body.classList.toggle('overflow-hidden', open);
      // Take everything behind the drawer out of the tab order and screen reader tree
      document.querySelectorAll('#site-header header, main, #site-footer, #back-to-top, [data-wa-float]').forEach(function (el) { el.toggleAttribute('inert', open); });
      if (open) setTimeout(function () { if (isOpen()) menu.querySelector('button[data-drawer-close]').focus(); }, 80);
      else menuBtn.focus({ preventScroll: true });
      updateScroll();
    }
    if (menu && menuBtn) {
      menuBtn.addEventListener('click', function () { setMenu(true); });
      menu.addEventListener('click', function (e) { if (e.target.closest('a, [data-drawer-close]')) setMenu(false); });
      menu.addEventListener('keydown', function (e) {
        if (e.key !== 'Tab') return;
        var items = Array.prototype.filter.call(menu.querySelectorAll('a, button'), function (el) { return window.getComputedStyle(el).visibility !== 'hidden'; });
        var edge = e.shiftKey ? items[0] : items[items.length - 1];
        if (document.activeElement === edge) { e.preventDefault(); items[e.shiftKey ? items.length - 1 : 0].focus(); }
      });
      window.matchMedia('(min-width: 1280px)').addEventListener('change', function (e) { if (e.matches) setMenu(false); });
    }
    document.addEventListener('keydown', function (e) {
      if (e.key !== 'Escape') return;
      drops.forEach(function (d) {
        if (d.contains(document.activeElement)) d.querySelector('button').focus();
        set(d, false);
      });
      setMenu(false);
    });
  }

  // Glass header and back-to-top share one scroll handler
  function updateScroll() {
    var header = document.querySelector('#site-header header');
    var menu = document.getElementById('mobile-menu');
    var menuOpen = !!menu && !menu.classList.contains('invisible');
    var scrolled = window.scrollY > 24;
    if (header) {
      header.classList.toggle('bg-transparent', !scrolled && !menuOpen);
      header.classList.toggle('border-transparent', !scrolled && !menuOpen);
      header.classList.toggle('bg-navy', menuOpen);
      header.classList.toggle('bg-navy/80', scrolled && !menuOpen);
      header.classList.toggle('backdrop-blur-md', scrolled && !menuOpen);
      header.classList.toggle('border-gold/30', scrolled);
      header.classList.toggle('shadow-lg', scrolled);
    }
    var top = document.getElementById('back-to-top');
    if (top) {
      var show = window.scrollY > 500;
      top.classList.toggle('opacity-0', !show);
      top.classList.toggle('invisible', !show);
    }
  }

  function backToTop() {
    var b = document.createElement('button');
    b.type = 'button';
    b.id = 'back-to-top';
    b.setAttribute('aria-label', 'Back to top');
    b.className = 'fixed left-4 bottom-4 sm:left-6 sm:bottom-6 z-30 w-12 h-12 flex items-center justify-center bg-navy text-gold border border-gold shadow-lg transition-all opacity-0 invisible';
    b.innerHTML = icon('arrow-up', '↑');
    b.addEventListener('click', function () { window.scrollTo({ top: 0, behavior: reducedMotion() ? 'auto' : 'smooth' }); });
    document.body.appendChild(b);
  }

  // [data-tabs] > [data-tablist] with [data-tab] buttons, plus matching [data-tab-panel] elements
  function initTabs() {
    document.querySelectorAll('[data-tabs]').forEach(function (group, g) {
      var tabs = Array.prototype.slice.call(group.querySelectorAll('[data-tab]'));
      var panels = group.querySelectorAll('[data-tab-panel]');
      function select(index, focus) {
        tabs.forEach(function (tab, i) {
          var on = i === index;
          tab.setAttribute('aria-selected', String(on));
          tab.tabIndex = on ? 0 : -1;
          panels[i].hidden = !on;
          panels[i].classList.toggle('hidden', !on);
          if (on && focus) tab.focus();
        });
        if (panels[index].animate && !reducedMotion()) panels[index].animate([{ opacity: 0 }, { opacity: 1 }], 350);
      }
      group.querySelector('[data-tablist]').setAttribute('role', 'tablist');
      tabs.forEach(function (tab, i) {
        tab.id = tab.id || 'tab-' + g + '-' + i;
        panels[i].id = panels[i].id || 'panel-' + g + '-' + i;
        tab.setAttribute('role', 'tab');
        tab.setAttribute('aria-controls', panels[i].id);
        panels[i].setAttribute('role', 'tabpanel');
        panels[i].setAttribute('aria-labelledby', tab.id);
        panels[i].tabIndex = 0;
        tab.addEventListener('click', function () { select(i); });
        tab.addEventListener('keydown', function (e) {
          var next = { ArrowRight: i + 1, ArrowDown: i + 1, ArrowLeft: i - 1, ArrowUp: i - 1, Home: 0, End: tabs.length - 1 }[e.key];
          if (next === undefined) return;
          e.preventDefault();
          select((next + tabs.length) % tabs.length, true);
        });
      });
      select(0);
    });
  }

  // [data-accordion] with [data-accordion-trigger] buttons whose aria-controls names a [data-accordion-panel]
  function initAccordions() {
    document.querySelectorAll('[data-accordion]').forEach(function (group) {
      var triggers = group.querySelectorAll('[data-accordion-trigger]');
      var multiple = group.hasAttribute('data-multiple');
      function set(trigger, open, instant) {
        var panel = document.getElementById(trigger.getAttribute('aria-controls'));
        trigger.setAttribute('aria-expanded', String(open));
        panel.style.transition = instant || reducedMotion() ? 'none' : 'max-height .35s ease-in-out, opacity .3s ease-in-out, visibility .35s';
        if (!open) {
          panel.style.maxHeight = panel.scrollHeight + 'px';
          void panel.offsetHeight; // start the closing animation from the current height
        }
        panel.style.maxHeight = open ? (instant || reducedMotion() ? 'none' : panel.scrollHeight + 'px') : '0px';
        panel.style.opacity = open ? '1' : '0';
        panel.style.visibility = open ? 'visible' : 'hidden';
      }
      triggers.forEach(function (trigger, i) {
        var panel = document.getElementById(trigger.getAttribute('aria-controls'));
        panel.style.overflow = 'hidden';
        panel.addEventListener('transitionend', function (e) {
          if (e.target === panel && e.propertyName === 'max-height' && trigger.getAttribute('aria-expanded') === 'true') { panel.style.maxHeight = 'none'; if (window.AOS) window.AOS.refresh(); }
        });
        set(trigger, multiple ? trigger.hasAttribute('data-open') : i === 0, true);
        trigger.addEventListener('click', function () {
          var open = trigger.getAttribute('aria-expanded') !== 'true';
          if (open && !multiple) triggers.forEach(function (other) {
            if (other !== trigger && other.getAttribute('aria-expanded') === 'true') set(other, false);
          });
          set(trigger, open);
        });
      });
    });
  }

  function initSmoothScroll() {
    document.addEventListener('click', function (e) {
      var a = e.target.closest('a[href^="#"]');
      if (!a || e.defaultPrevented || e.button !== 0 || e.ctrlKey || e.metaKey || e.shiftKey) return;
      var target = document.getElementById(a.getAttribute('href').slice(1));
      if (!target) return;
      e.preventDefault();
      window.scrollTo({ top: target.getBoundingClientRect().top + window.scrollY - 80, behavior: reducedMotion() ? 'auto' : 'smooth' });
      target.setAttribute('tabindex', '-1');
      target.focus({ preventScroll: true });
      history.pushState(null, '', a.getAttribute('href'));
    });
  }

  function initAOS() {
    if (window.AOS) {
      window.AOS.init({ duration: 850, easing: 'ease-out-cubic', once: true, offset: 60, disable: reducedMotion });
    } else {
      // Library failed to load: remove the hooks so no content stays hidden
      document.querySelectorAll('[data-aos]').forEach(function (el) { el.removeAttribute('data-aos'); });
    }
  }

  function whatsappURL(message) {
    var url = 'https://wa.me/' + CONFIG.whatsapp;
    return message ? url + '?text=' + encodeURIComponent(message) : url;
  }

  function openWhatsApp(message) {
    window.open(whatsappURL(message), '_blank', 'noopener,noreferrer');
  }

  // Usage: <form data-wa-form="Subject"> with named fields; mark mandatory ones "required"
  function handleWhatsAppForm(event) {
    event.preventDefault();
    var form = event.currentTarget;
    var fields = Array.prototype.filter.call(form.elements, function (f) {
      return f.name && !f.disabled && ['submit', 'button', 'reset', 'file', 'password', 'hidden'].indexOf(f.type) === -1;
    });
    fields.forEach(function (f) {
      f.setCustomValidity('');
      if (['checkbox', 'radio', 'select-one', 'select-multiple'].indexOf(f.type) === -1) f.value = f.value.trim();
      if (f.required && !f.value) f.setCustomValidity('Please complete this field.');
      f.oninput = function () { f.setCustomValidity(''); };
    });
    if (!form.reportValidity()) return;
    var lines = [form.getAttribute('data-wa-form') || 'Website enquiry'];
    fields.forEach(function (f) {
      if ((f.type === 'checkbox' || f.type === 'radio') && !f.checked) return;
      if (f.value) lines.push((f.getAttribute('data-label') || f.name) + ': ' + f.value);
    });
    openWhatsApp(lines.join('\n'));
    var status = form.querySelector('[data-form-status]');
    if (status) status.textContent = 'WhatsApp is opening. Please press Send there to deliver your message.';
  }

  function floatingButton() {
    var a = document.createElement('a');
    a.href = whatsappURL('Hello, I would like information about ' + CONFIG.name + '.');
    a.setAttribute('data-wa-float', '');
    a.target = '_blank';
    a.rel = 'noopener noreferrer';
    a.setAttribute('aria-label', 'Contact us on WhatsApp (opens in a new tab)');
    a.className = 'fixed right-4 bottom-4 sm:right-6 sm:bottom-6 z-30 w-14 h-14 rounded-full bg-[#1f8f55] text-white border-2 border-gold shadow-lg flex items-center justify-center hover:bg-navy';
    a.innerHTML = '<svg aria-hidden="true" viewBox="0 0 24 24" class="w-7 h-7" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"><path d="M3 21l1.7-5A9 9 0 1 1 8 19.3z"/><path d="M9 8c0 4 3 7 7 7l1-2-2.5-1-1 1c-1.5-.5-2-1-2.500-2.500l1-1L11 7z"/></svg>';
    document.body.appendChild(a);
  }

  window.PKBM = Object.freeze({ config: CONFIG, whatsappURL: whatsappURL, openWhatsApp: openWhatsApp, handleWhatsAppForm: handleWhatsAppForm });

  document.addEventListener('DOMContentLoaded', function () {
    var header = document.getElementById('site-header');
    var footer = document.getElementById('site-footer');
    if (header) header.innerHTML = headerHTML(); // static, trusted markup only
    if (footer) footer.innerHTML = footerHTML();
    initNav();
    initLanguage();
    floatingButton();
    backToTop();
    initTabs();
    initAccordions();
    initSmoothScroll();
    drawIcons();
    initAOS();
    updateScroll();
    window.addEventListener('scroll', updateScroll, { passive: true });
    document.querySelectorAll('form[data-wa-form]').forEach(function (f) {
      f.noValidate = true;
      f.addEventListener('submit', handleWhatsAppForm);
    });
    document.querySelectorAll('[data-year]').forEach(function (el) { el.textContent = new Date().getFullYear(); });
    document.querySelectorAll('img').forEach(function (img) {
      if (!img.getAttribute('onerror') && img.loading !== 'lazy' && img.complete && !img.naturalWidth) fixImage(img);
    });
  });
})();
