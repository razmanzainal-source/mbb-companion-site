/* MBB Companion public site — small progressive-enhancement script. */
(function () {
  var root = document.documentElement;
  var cfg = window.MBB_SITE || {};
  var STORAGE_KEY = 'mbb-site-lang';

  function applyLang(lang) {
    var l = lang === 'en' ? 'en' : 'ms';
    root.setAttribute('data-lang', l);
    root.setAttribute('lang', l);
    var btn = document.getElementById('lang-toggle');
    if (btn) {
      btn.textContent = l === 'ms' ? 'English' : 'Bahasa Melayu';
      btn.setAttribute('aria-label', l === 'ms' ? 'Tukar ke Bahasa Inggeris' : 'Switch to Bahasa Melayu');
    }
    try { localStorage.setItem(STORAGE_KEY, l); } catch (e) {}
  }

  var saved = 'ms';
  try { saved = localStorage.getItem(STORAGE_KEY) || 'ms'; } catch (e) {}
  var param = new URLSearchParams(location.search).get('lang');
  applyLang(param || saved);

  document.addEventListener('click', function (ev) {
    var t = ev.target.closest ? ev.target.closest('#lang-toggle') : null;
    if (!t) return;
    ev.preventDefault();
    applyLang(root.getAttribute('data-lang') === 'en' ? 'ms' : 'en');
  });

  // Fill support e-mail placeholders and show the draft banner if configured.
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
})();
