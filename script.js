/* MBB Companion public site — progressive enhancement only (no dependencies). */
(function () {
  var root = document.documentElement;
  root.classList.add('js');
  var cfg = window.MBB_SITE || {};
  var STORAGE_KEY = 'mbb-site-lang';

  function currentLang() {
    return root.getAttribute('data-lang') === 'en' ? 'en' : 'ms';
  }

  function applyLang(lang) {
    var l = lang === 'en' ? 'en' : 'ms';
    root.setAttribute('data-lang', l);
    root.setAttribute('lang', l);
    var btn = document.getElementById('lang-toggle');
    if (btn) {
      btn.textContent = l === 'ms' ? 'English' : 'Bahasa Melayu';
      btn.setAttribute('aria-label', l === 'ms' ? 'English — tukar bahasa' : 'Bahasa Melayu — tukar bahasa');
    }
    // Mobile menu button label
    var menu = document.getElementById('nav-toggle');
    if (menu) {
      menu.setAttribute('aria-label', l === 'ms' ? 'Buka menu navigasi' : 'Open navigation menu');
    }
    try { localStorage.setItem(STORAGE_KEY, l); } catch (e) {}
    // Search placeholders
    document.querySelectorAll('[data-search-input]').forEach(function (input) {
      input.setAttribute('placeholder', input.getAttribute('data-ph-' + l) || '');
    });
    // Close any open mobile menu on language switch
    closeMenu();
    runSearch();
    document.dispatchEvent(new CustomEvent('mbb-lang', { detail: l }));
  }

  // ---- Language -----------------------------------------------------------
  var saved = 'ms';
  try { saved = localStorage.getItem(STORAGE_KEY) || 'ms'; } catch (e) {}
  var param = new URLSearchParams(location.search).get('lang');
  applyLang(param || saved);

  document.addEventListener('click', function (ev) {
    var t = ev.target.closest ? ev.target.closest('#lang-toggle') : null;
    if (!t) return;
    ev.preventDefault();
    applyLang(currentLang() === 'en' ? 'ms' : 'en');
  });

  // ---- Mobile navigation --------------------------------------------------
  function closeMenu() {
    var nav = document.getElementById('site-nav');
    var menu = document.getElementById('nav-toggle');
    if (!nav || !menu) return;
    nav.classList.remove('open');
    menu.setAttribute('aria-expanded', 'false');
  }

  var menuBtn = document.getElementById('nav-toggle');
  if (menuBtn) {
    menuBtn.addEventListener('click', function () {
      var nav = document.getElementById('site-nav');
      if (!nav) return;
      var open = nav.classList.toggle('open');
      menuBtn.setAttribute('aria-expanded', open ? 'true' : 'false');
    });
    document.addEventListener('keydown', function (ev) {
      if (ev.key === 'Escape') closeMenu();
    });
    var nav = document.getElementById('site-nav');
    if (nav) {
      nav.addEventListener('click', function (ev) {
        if (ev.target && ev.target.closest && ev.target.closest('a')) closeMenu();
      });
    }
  }

  // ---- Support e-mail placeholders + draft banner -------------------------
  var email = cfg.email || '';
  document.querySelectorAll('.js-email').forEach(function (el) {
    if (email) {
      el.textContent = email;
      if (el.tagName === 'A') el.setAttribute('href', 'mailto:' + email);
    }
  });
  if (cfg.draft) {
    var banner = document.getElementById('draft-banner');
    if (banner) banner.hidden = false;
  }

  // ---- Local client-side search (tutorials + FAQs + pages) ----------------
  function norm(s) {
    return String(s || '').toLowerCase();
  }

  function runSearch() {
    var input = document.querySelector('[data-search-input]');
    var box = document.querySelector('[data-search-results]');
    if (!input || !box) return;
    var q = input.value.trim().toLowerCase();
    var lang = currentLang();
    box.innerHTML = '';
    if (!q) return;
    var terms = q.split(/\s+/).filter(Boolean);
    var index = window.MBB_SEARCH_INDEX || [];
    var matches = index.filter(function (item) {
      var hay = [
        item.title && item.title.ms, item.title && item.title.en,
        item.summary && item.summary.ms, item.summary && item.summary.en,
        item.keywords || '',
        item.type || ''
      ].join(' ').toLowerCase();
      return terms.every(function (t) { return hay.indexOf(t) !== -1; });
    }).slice(0, 14);

    if (!matches.length) {
      var empty = document.createElement('p');
      empty.className = 'search-empty';
      empty.setAttribute('data-lang', lang);
      empty.textContent = lang === 'en'
        ? 'No matching tutorials or FAQ answers. Try a simpler keyword such as "backup", "Gemini", "Telegram" or "tidur".'
        : 'Tiada panduan atau jawapan FAQ yang sepadan. Cuba kata kunci lebih mudah seperti "backup", "Gemini", "Telegram" atau "tidur".';
      box.appendChild(empty);
      return;
    }
    matches.forEach(function (item) {
      var a = document.createElement('a');
      a.className = 'search-result';
      a.href = item.url;
      var kind = document.createElement('span');
      kind.className = 'kind';
      kind.textContent = item.type === 'guide'
        ? (lang === 'en' ? 'Tutorial' : 'Panduan')
        : item.type === 'faq'
          ? 'FAQ'
          : (lang === 'en' ? 'Page' : 'Halaman');
      var strong = document.createElement('strong');
      strong.appendChild(kind);
      strong.appendChild(document.createTextNode(item.title[lang] || item.title.ms));
      var span = document.createElement('span');
      span.textContent = item.summary ? (item.summary[lang] || item.summary.ms) : '';
      a.appendChild(strong);
      a.appendChild(span);
      box.appendChild(a);
    });
  }

  var searchInput = document.querySelector('[data-search-input]');
  if (searchInput) {
    searchInput.addEventListener('input', runSearch);
    searchInput.addEventListener('keydown', function (ev) {
      if (ev.key === 'Escape') {
        searchInput.value = '';
        runSearch();
      }
      if (ev.key === 'Enter') {
        var first = document.querySelector('[data-search-results] .search-result');
        if (first) {
          ev.preventDefault();
          location.href = first.getAttribute('href');
        }
      }
    });
  }

  // ---- Screenshot zoom (native <dialog>) ----------------------------------
  var dialog = document.getElementById('lightbox');
  if (dialog && typeof dialog.showModal === 'function') {
    var lbImg = dialog.querySelector('img');
    var lbCap = dialog.querySelector('figcaption');
    document.addEventListener('click', function (ev) {
      var btn = ev.target.closest ? ev.target.closest('.zoom') : null;
      if (!btn) return;
      ev.preventDefault();
      var full = btn.getAttribute('data-full');
      var img = btn.querySelector('img');
      lbImg.src = full || (img && img.currentSrc) || (img && img.src) || '';
      var lang = currentLang();
      lbImg.alt = (img && img.alt) || '';
      lbCap.textContent = btn.getAttribute('data-cap-' + lang) || btn.getAttribute('data-cap-ms') || '';
      dialog.showModal();
    });
    var closeBtn = dialog.querySelector('.lb-close');
    if (closeBtn) closeBtn.addEventListener('click', function () { dialog.close(); });
    dialog.addEventListener('click', function (ev) {
      if (ev.target === dialog) dialog.close();
    });
  }

  // ---- Dynamic scenic hero scenes (visitor local time, no network) --------
  var heroScenes = Array.prototype.slice.call(document.querySelectorAll('.v2-hero .scene'));
  if (heroScenes.length) {
    var sceneParam = (new URLSearchParams(location.search).get('scene') || '').toLowerCase();
    var validScenes = ['morning', 'daytime', 'evening', 'night'];
    function sceneForHour(h) {
      if (h >= 5 && h < 11) return 'morning';
      if (h >= 11 && h < 17) return 'daytime';
      if (h >= 17 && h < 20) return 'evening';
      return 'night';
    }
    var currentScene = null;
    var heroEl = document.querySelector('.v2-hero');
    function applyScene(force) {
      var s = validScenes.indexOf(sceneParam) !== -1 ? sceneParam : sceneForHour(new Date().getHours());
      if (!force && s === currentScene) return;
      currentScene = s;
      heroScenes.forEach(function (img) {
        var on = img.getAttribute('data-scene') === s;
        if (on && !img.getAttribute('src')) {
          var lazy = img.getAttribute('data-src');
          if (lazy) img.setAttribute('src', lazy);
        }
        img.classList.toggle('is-active', on);
      });
      if (heroEl) heroEl.setAttribute('data-period', s);
    }
    applyScene(true);
    // Re-check once a minute so the scene changes when the period changes.
    setInterval(function () { applyScene(false); }, 60000);
  }

  // ---- Gentle scroll reveal (content is visible without JS) ---------------
  var revealEls = Array.prototype.slice.call(document.querySelectorAll('.v2-reveal'));
  if (revealEls.length) {
    var reduceMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!reduceMotion && 'IntersectionObserver' in window) {
      var io = new IntersectionObserver(function (entries) {
        entries.forEach(function (en) {
          if (en.isIntersecting) {
            en.target.classList.add('is-visible');
            io.unobserve(en.target);
          }
        });
      }, { threshold: 0.12, rootMargin: '0px 0px -36px 0px' });
      revealEls.forEach(function (el) { io.observe(el); });
    } else {
      revealEls.forEach(function (el) { el.classList.add('is-visible'); });
    }
  }
})();
