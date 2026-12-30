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

  // ---- Tanya MBB demonstration (predefined, no network/API) ----------------
  var tanyaDemo = document.querySelector('[data-tanya-demo]');
  if (tanyaDemo) {
    var tanyaAnswer = tanyaDemo.querySelector('[data-tanya-answer]');
    var tanyaChips = Array.prototype.slice.call(tanyaDemo.querySelectorAll('[data-tanya-topic]'));
    var tanyaReplies = {
      overview: {
        ms: 'Bahan pendidikan MBB membincangkan dua jenis senaman utama: latihan beban/rintangan untuk membina dan mengekalkan otot, dan senaman kardio seperti berjalan, berbasikal, berjoging ringan atau berenang untuk daya tahan dan stamina. Ini panduan pendidikan komuniti, bukan preskripsi peribadi.',
        en: 'MBB educational materials discuss two main types of exercise: weight/resistance training to build and maintain muscle, and cardio such as walking, cycling, light jogging or swimming for endurance and stamina. This is community education, not a personal prescription.'
      },
      cardio: {
        ms: 'Senaman kardio seperti berjalan, berbasikal, berenang atau berjoging ringan membantu meningkatkan stamina, daya tahan dan kecergasan jantung-paru. Bahan MBB menekankan intensiti rendah hingga sederhana dan peningkatan beransur-ansur. Ini pendidikan kesihatan umum, bukan rawatan atau jaminan sembuh.',
        en: 'Cardio exercise such as walking, cycling, swimming or light jogging helps improve stamina, endurance and cardiovascular fitness. MBB materials emphasise low-to-moderate intensity and gradual progression; this is general health education, not a treatment or guaranteed cure.'
      },
      strength: {
        ms: 'Latihan rintangan atau angkat berat membantu merangsang pertumbuhan dan kekuatan otot, menyokong fungsi harian serta kesihatan tulang. Dalam bahan MBB, latihan ini dibincangkan sebagai sebahagian daripada pengurusan tenaga, bermula dengan beban ringan dan teknik yang betul. Ia bukan jaminan sembuh dan beban berat perlu mengikut kesediaan individu.',
        en: 'Resistance or weight training helps stimulate muscle growth and strength and supports daily function and bone health. MBB materials discuss it as part of energy management, starting with light loads and good technique. It is not a guarantee of recovery, and heavier loads should match individual readiness.'
      },
      start: {
        ms: 'Pelan permulaan dalam bahan MBB menekankan pemanasan 5–10 minit, latihan kekuatan 3 hari seminggu (hari tidak berturut-turut) dengan gerakan ringan seperti wall push-up atau chair squat, kardio rendah impak 3–4 hari seminggu (berjalan 5–20 minit atau basikal 15–20 minit), regangan dan hari rehat. Mulakan perlahan, minum air dan hentikan jika tidak selesa.',
        en: 'The beginner plan in MBB materials emphasises a 5–10 minute warm-up, strength training 3 non-consecutive days a week with gentle movements such as wall push-ups or chair squats, low-impact cardio 3–4 days a week (walking 5–20 minutes or cycling 15–20 minutes), stretching and a rest day. Start slowly, hydrate and stop if unwell.'
      }
    };
    function renderTanyaReply(topic) {
      var reply = tanyaReplies[topic] || tanyaReplies.overview;
      if (!tanyaAnswer) return;
      tanyaAnswer.textContent = '';
      ['ms', 'en'].forEach(function (lang) {
        var span = document.createElement('span');
        span.setAttribute('data-lang', lang);
        span.textContent = reply[lang];
        tanyaAnswer.appendChild(span);
      });
      tanyaAnswer.classList.remove('is-updated');
      void tanyaAnswer.offsetWidth;
      tanyaAnswer.classList.add('is-updated');
      tanyaChips.forEach(function (chip) {
        chip.setAttribute('aria-pressed', chip.getAttribute('data-tanya-topic') === topic ? 'true' : 'false');
      });
    }
    tanyaChips.forEach(function (chip) {
      chip.addEventListener('click', function () {
        renderTanyaReply(chip.getAttribute('data-tanya-topic'));
      });
    });
  }

  // ---- Light / dark app gallery (real local screenshots, no network) -------
  var galleryStage = document.getElementById('gallery-stage');
  if (galleryStage) {
    var galleryImg = document.getElementById('gallery-image');
    var galleryCaption = document.getElementById('gallery-caption');
    var galleryState = { theme: 'light', module: 'today' };
    var galleryModules = {
      today: {
        ms: 'Hari Ini', en: 'Today',
        light: 'assets/gallery/today_light.webp', dark: 'assets/gallery/today_dark.webp',
        altMs: 'Skrin Hari Ini MBB Companion dengan rekod demonstrasi',
        altEn: 'MBB Companion Today screen with demo records'
      },
      food: {
        ms: 'Makanan', en: 'Food',
        light: 'assets/gallery/food_light.webp', dark: 'assets/gallery/food_dark.webp',
        altMs: 'Skrin Makanan MBB Companion dengan anggaran kalori dan makronutrien',
        altEn: 'MBB Companion Food screen with estimated calories and macronutrients'
      },
      tanya: {
        ms: 'Tanya MBB', en: 'Tanya MBB',
        light: 'assets/gallery/tanya_light.webp', dark: 'assets/gallery/tanya_dark.webp',
        altMs: 'Skrin Tanya MBB dengan perbualan contoh dan rujukan MBB',
        altEn: 'Tanya MBB screen with a sample conversation and MBB references'
      },
      diary: {
        ms: 'Diari Harian', en: 'Daily Diary',
        light: 'assets/gallery/diary_light.webp', dark: 'assets/gallery/diary_dark.webp',
        altMs: 'Skrin Diari Harian dengan garis masa demonstrasi',
        altEn: 'Daily Diary screen with a demo timeline'
      },
      temani: {
        ms: 'Temani Saya', en: 'Temani Saya',
        light: 'assets/gallery/temani_light.webp', dark: 'assets/gallery/temani_dark.webp',
        altMs: 'Skrin Temani Saya dengan pilihan emosi dan latihan pernafasan',
        altEn: 'Temani Saya screen with emotion choices and breathing exercises'
      }
    };
    function galleryThemeLabel(theme, lang) {
      if (lang === 'en') return theme === 'dark' ? 'dark theme' : 'light theme';
      return theme === 'dark' ? 'tema gelap' : 'tema cerah';
    }
    function galleryMeta() {
      var mod = galleryModules[galleryState.module] || galleryModules.today;
      var theme = galleryState.theme === 'dark' ? 'dark' : 'light';
      return {
        mod: mod,
        theme: theme,
        url: mod[theme],
        capMs: mod.ms + ' — ' + galleryThemeLabel(theme, 'ms'),
        capEn: mod.en + ' — ' + galleryThemeLabel(theme, 'en'),
        altMs: mod.altMs + ' (' + galleryThemeLabel(theme, 'ms') + ')',
        altEn: mod.altEn + ' (' + galleryThemeLabel(theme, 'en') + ')'
      };
    }
    function syncGalleryMeta() {
      var meta = galleryMeta();
      var lang = currentLang();
      galleryStage.setAttribute('href', meta.url);
      galleryStage.setAttribute('data-full', meta.url);
      galleryStage.setAttribute('data-cap-ms', meta.capMs);
      galleryStage.setAttribute('data-cap-en', meta.capEn);
      galleryStage.setAttribute('aria-label', lang === 'en' ? 'Enlarge: ' + meta.capEn : 'Besarkan: ' + meta.capMs);
      if (galleryImg) galleryImg.setAttribute('alt', lang === 'en' ? meta.altEn : meta.altMs);
      if (galleryCaption) {
        galleryCaption.textContent = '';
        ['ms', 'en'].forEach(function (l) {
          var span = document.createElement('span');
          span.setAttribute('data-lang', l);
          span.textContent = l === 'en' ? meta.capEn : meta.capMs;
          galleryCaption.appendChild(span);
        });
      }
    }
    function showGallery(animate) {
      var meta = galleryMeta();
      syncGalleryMeta();
      if (!galleryImg) return;
      if (!animate) { galleryImg.src = meta.url; return; }
      galleryStage.classList.add('is-switching');
      var preload = new Image();
      var done = function () {
        galleryImg.src = meta.url;
        syncGalleryMeta();
        requestAnimationFrame(function () { galleryStage.classList.remove('is-switching'); });
      };
      preload.onload = done;
      preload.onerror = done;
      preload.src = meta.url;
    }
    Array.prototype.slice.call(document.querySelectorAll('[data-theme-choice]')).forEach(function (btn) {
      btn.addEventListener('click', function () {
        var next = btn.getAttribute('data-theme-choice') === 'dark' ? 'dark' : 'light';
        if (next === galleryState.theme) return;
        galleryState.theme = next;
        document.querySelectorAll('[data-theme-choice]').forEach(function (b) {
          b.setAttribute('aria-pressed', b.getAttribute('data-theme-choice') === next ? 'true' : 'false');
        });
        showGallery(true);
      });
    });
    Array.prototype.slice.call(document.querySelectorAll('[data-gallery-module]')).forEach(function (btn) {
      btn.addEventListener('click', function () {
        var next = btn.getAttribute('data-gallery-module');
        if (!galleryModules[next] || next === galleryState.module) return;
        galleryState.module = next;
        document.querySelectorAll('[data-gallery-module]').forEach(function (b) {
          b.setAttribute('aria-pressed', b.getAttribute('data-gallery-module') === next ? 'true' : 'false');
        });
        showGallery(true);
      });
    });
    document.addEventListener('mbb-lang', syncGalleryMeta);
  }

  // ---- Recipe count from the verified app recipe manifest ------------------
  var recipeTotal = null;
  function applyRecipeCount() {
    if (!recipeTotal) return;
    document.querySelectorAll('[data-recipe-count]').forEach(function (el) {
      var holder = el.closest ? el.closest('[data-lang]') : null;
      var lang = holder ? holder.getAttribute('data-lang') : currentLang();
      el.textContent = lang === 'en'
        ? recipeTotal + ' photo-backed community recipes'
        : recipeTotal + ' resipi komuniti bergambar';
    });
  }
  if (typeof fetch === 'function' && document.querySelector('[data-recipe-count]')) {
    fetch('data/recipes.json')
      .then(function (r) { return r.ok ? r.json() : null; })
      .then(function (d) {
        if (d && d.total) {
          recipeTotal = d.total;
          applyRecipeCount();
        }
      })
      .catch(function () {});
  }
  document.addEventListener('mbb-lang', applyRecipeCount);
})();
