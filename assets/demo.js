/* Velour live demo — Prestige & Broadcast editorial interactions */
(function () {
  'use strict';
  var P = window.VELOUR_PRODUCTS, I18N = window.VELOUR_I18N, FN = window.VELOUR_FINISH_NAMES;
  var LANGS = [['en', 'English', 'EN'], ['ja', '日本語', 'JA'], ['zh-Hant', '繁體中文', '繁'], ['zh-Hans', '简体中文', '简'], ['ko', '한국어', 'KO'], ['es', 'Español', 'ES']];
  var FREE_SHIP = 150;
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };

  var PROD_IMG = {
    'luna-hoops': 'assets/images/prod-luna-hoops.jpg',
    'arc-cuff': 'assets/images/prod-arc-cuff.jpg',
    'solene-pendant': 'assets/images/prod-solene-pendant.jpg',
    'forme-signet': 'assets/images/prod-forme-signet.jpg',
    'terra-bowl': 'assets/images/prod-terra-bowl.jpg',
    'still-carafe': 'assets/images/prod-still-carafe.jpg',
    'onda-cups': 'assets/images/prod-onda-cups.jpg',
    'linea-plate': 'assets/images/prod-linea-plate.jpg',
    'neroli-oil': 'assets/images/prod-neroli-oil.jpg',
    'sillon-vase': 'assets/images/prod-sillon-vase.jpg',
    'fig-candle': 'assets/images/prod-fig-candle.jpg',
    'olive-soap': 'assets/images/prod-olive-soap.jpg'
  };
  var CAT_EDITORIAL = {
    jewelry: 'assets/images/look-tall.jpg',
    tableware: 'assets/images/look-table.jpg',
    botanical: 'assets/images/look-botanical.jpg'
  };
  var MARQUEE_THUMBS = [
    'assets/images/prod-luna-hoops.jpg',
    'assets/images/prod-terra-bowl.jpg',
    'assets/images/prod-neroli-oil.jpg',
    'assets/images/prod-forme-signet.jpg',
    'assets/images/prod-still-carafe.jpg',
    'assets/images/prod-fig-candle.jpg'
  ];

  var lang = document.documentElement.lang || 'en';
  if (!I18N[lang]) lang = 'en';
  var filter = 'all', query = '';
  var cart = [];
  try { cart = JSON.parse(localStorage.getItem('velour-cart') || '[]') || []; } catch (e) { cart = []; }
  var pdState = null;
  var lastFocus = null;

  function t(k, vars) {
    var v = (I18N[lang] && I18N[lang][k] != null) ? I18N[lang][k] : I18N.en[k];
    if (typeof v === 'string' && vars) Object.keys(vars).forEach(function (n) { v = v.replace('{' + n + '}', vars[n]); });
    return v;
  }
  function money(n) {
    try { return new Intl.NumberFormat(lang === 'zh-Hant' ? 'zh-TW' : lang, { style: 'currency', currency: 'USD', maximumFractionDigits: n % 1 ? 2 : 0 }).format(n); }
    catch (e) { return '$' + n; }
  }
  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  function byId(id) { return P.filter(function (p) { return p.id === id; })[0]; }
  function fname(f) { return (FN[f] && (FN[f][lang] || FN[f].en)) || f; }
  function pname(p) { return p.name[lang] || p.name.en; }
  function pimg(p) { return PROD_IMG[p.id] || 'assets/images/prod-luna-hoops.jpg'; }

  /* ---------- language ---------- */
  function buildLangMenus() {
    var menu = $('#langMenu'), m = $('#mLang');
    menu.innerHTML = LANGS.map(function (l) { return '<button role="menuitemradio" data-lang="' + l[0] + '" lang="' + l[0] + '">' + l[1] + '<span>' + l[2] + '</span></button>'; }).join('');
    m.innerHTML = LANGS.map(function (l) { return '<button role="radio" data-lang="' + l[0] + '" lang="' + l[0] + '">' + l[1] + '</button>'; }).join('');
  }
  function applyLang(next, persist) {
    if (!I18N[next]) next = 'en';
    lang = next;
    document.documentElement.lang = lang;
    if (persist) { try { localStorage.setItem('velour-lang', lang); } catch (e) {} }
    $$('[data-i18n]').forEach(function (el) { el.textContent = t(el.getAttribute('data-i18n')); });
    $$('[data-i18n-ph]').forEach(function (el) { el.placeholder = t(el.getAttribute('data-i18n-ph')); });
    $('#announce').textContent = t('announce', { amount: money(FREE_SHIP) });
    var cur = LANGS.filter(function (l) { return l[0] === lang; })[0];
    $('#langCur').textContent = cur[2];
    $$('[data-lang]').forEach(function (b) { b.setAttribute('aria-checked', b.getAttribute('data-lang') === lang ? 'true' : 'false'); });
    var mq = t('marquee');
    var one = mq.map(function (s, idx) {
      var th = MARQUEE_THUMBS[idx % MARQUEE_THUMBS.length];
      return '<span class="mq-item"><img class="mq-thumb" src="' + th + '" alt="" width="34" height="42" ><span>' + esc(s) + '</span></span>';
    }).join('');
    $('#marquee').innerHTML = one + one;
    renderGrid(false);
    renderCart();
    if (pdState && $('#pd').classList.contains('open')) renderPD();
    document.documentElement.classList.remove('i18n-pending');
  }

  /* ---------- grid ---------- */
  function cardHTML(p, i) {
    var badge = p.badge ? '<span class="badge">' + esc(t(p.badge === 'new' ? 'badge_new' : 'badge_bestseller')) + '</span>' : '';
    var swatches = p.finishes.map(function (f, idx) {
      return '<button role="radio" data-card-sw="' + p.id + '" data-finish="' + f[0] + '" aria-checked="' + (idx === 0) + '" aria-label="' + esc(fname(f[0])) + '" style="background:' + f[1] + '"></button>';
    }).join('');
    return '<article class="card rv" data-id="' + p.id + '" style="--d:' + (i % 4) * 0.06 + 's">' +
      '<div class="media" data-open="' + p.id + '" role="button" tabindex="0" aria-label="' + esc(pname(p)) + '">' + badge +
      '<img src="' + pimg(p) + '" alt="' + esc(pname(p)) + '" loading="lazy" width="864" height="1152">' +
      '<button class="quick" data-quick="' + p.id + '">' + esc(t('quick_add')) + ' <span aria-hidden="true">+</span></button></div>' +
      '<div class="card-info"><div><h3><button data-open="' + p.id + '">' + esc(pname(p)) + '</button></h3>' +
      '<div class="swatches" role="radiogroup" aria-label="' + esc(t('finish')) + '">' + swatches + '</div></div>' +
      '<div class="price">' + money(p.price) + '</div></div></article>';
  }

  function renderGrid(animate) {
    var q = query.trim().toLowerCase();
    var list = P.filter(function (p) {
      if (filter !== 'all' && p.cat !== filter) return false;
      if (!q) return true;
      return (pname(p) + ' ' + p.name.en + ' ' + p.cat + ' ' + (p.desc[lang] || '')).toLowerCase().indexOf(q) >= 0;
    });
    $$('[data-filter]').forEach(function (b) { b.setAttribute('aria-pressed', b.getAttribute('data-filter') === filter ? 'true' : 'false'); });
    $('#colCount').textContent = t('pieces', { n: list.length });
    $('#grid').innerHTML = list.map(cardHTML).join('');
    $('#emptyNote').hidden = list.length > 0;
    if (animate) {
      requestAnimationFrame(function () { $$('#grid .rv').forEach(function (el) { el.classList.add('in'); }); });
    } else {
      observeReveals();
    }
  }

  /* ---------- cart ---------- */
  function saveCart() { try { localStorage.setItem('velour-cart', JSON.stringify(cart)); } catch (e) {} }
  function addToCart(id, finish, size, qty) {
    var key = id + '|' + finish + '|' + size;
    var found = false;
    cart.forEach(function (l) { if (l.key === key) { l.qty += qty; found = true; } });
    if (!found) cart.push({ key: key, id: id, finish: finish, size: size, qty: qty });
    saveCart();
    renderCart();
    toast(t('added'));
    var c = $('#bagCount'); c.classList.remove('bump'); void c.offsetWidth; c.classList.add('bump');
  }
  function cartCount() { return cart.reduce(function (a, l) { return a + l.qty; }, 0); }
  function subtotal() { return cart.reduce(function (a, l) { var p = byId(l.id); return a + (p ? p.price * l.qty : 0); }, 0); }
  function renderCart() {
    cart = cart.filter(function (l) { return byId(l.id); });
    var n = cartCount();
    $('#bagCount').textContent = n;
    $('#cartCountLabel').textContent = '(' + n + ')';
    var empty = cart.length === 0;
    $('#cartEmpty').hidden = !empty;
    $('#cartItems').hidden = empty;
    $('#cartFoot').hidden = empty;
    $('#ship').hidden = empty;
    $('#cartItems').innerHTML = cart.map(function (l) {
      var p = byId(l.id);
      var meta = fname(l.finish) + (l.size ? ' · ' + l.size : '');
      return '<div class="ci" data-key="' + esc(l.key) + '"><div class="th"><img src="' + pimg(p) + '" alt="' + esc(pname(p)) + '" width="72" height="96"></div><div>' +
        '<div style="display:flex;justify-content:space-between;gap:10px"><h3>' + esc(pname(p)) + '</h3><div class="price">' + money(p.price * l.qty) + '</div></div>' +
        '<div class="meta">' + esc(meta) + '</div>' +
        '<div class="ci-row"><div class="qty"><button data-dec="' + esc(l.key) + '" aria-label="' + esc(t('decrease')) + '">−</button><span>' + l.qty + '</span><button data-inc="' + esc(l.key) + '" aria-label="' + esc(t('increase')) + '">+</button></div>' +
        '<button class="rm" data-rm="' + esc(l.key) + '">' + esc(t('remove')) + '</button></div></div></div>';
    }).join('');
    var st = subtotal();
    $('#subtotal').textContent = money(st);
    var pct = Math.min(100, (st / FREE_SHIP) * 100);
    $('#shipBar').style.width = pct + '%';
    $('#ship').classList.toggle('done', st >= FREE_SHIP);
    $('#shipText').textContent = st >= FREE_SHIP ? t('ship_done') : t('ship_away', { amount: money(FREE_SHIP - st) });
  }

  /* ---------- overlays ---------- */
  function openOverlay(el) {
    lastFocus = document.activeElement;
    $('#scrim').classList.add('on');
    el.classList.add('open'); el.setAttribute('aria-hidden', 'false');
    document.body.classList.add('lock');
    var x = $('.x', el); if (x) setTimeout(function () { x.focus({ preventScroll: true }); }, 350);
  }
  function closeAll() {
    $$('.drawer.open,.pd.open').forEach(function (el) { el.classList.remove('open'); el.setAttribute('aria-hidden', 'true'); });
    $('#scrim').classList.remove('on');
    document.body.classList.remove('lock');
    if (lastFocus && lastFocus.focus) lastFocus.focus({ preventScroll: true });
  }
  function openCart() { $$('.pd.open').forEach(function (e) { e.classList.remove('open'); }); $('#cartMsg').textContent = ''; renderCart(); openOverlay($('#cart')); }

  var toastTimer;
  function toast(msg) { var el = $('#toast'); el.textContent = msg; el.classList.add('on'); clearTimeout(toastTimer); toastTimer = setTimeout(function () { el.classList.remove('on'); }, 1800); }

  /* ---------- product detail ---------- */
  function openPD(id) {
    var p = byId(id); if (!p) return;
    pdState = { id: id, finish: p.finishes[0][0], size: p.sizes[0] || '', qty: 1, view: 0 };
    $$('.drawer.open').forEach(function (e) { e.classList.remove('open'); });
    renderPD();
    openOverlay($('#pd'));
    $('.pd-info').scrollTop = 0;
  }
  function pdViews(p) {
    return [
      { src: pimg(p), cls: '', alt: pname(p) + ' — studio view' },
      { src: pimg(p), cls: 'macro', alt: pname(p) + ' — material detail' },
      { src: CAT_EDITORIAL[p.cat] || 'assets/images/look-tall.jpg', cls: '', alt: pname(p) + ' — editorial pairing' }
    ];
  }
  function renderPD() {
    var p = byId(pdState.id);
    var views = pdViews(p);
    $('#pdStage').innerHTML = views.map(function (v, i) {
      return '<div class="art' + (i === pdState.view ? ' on' : '') + '"><img class="' + v.cls + '" src="' + v.src + '" alt="' + esc(v.alt) + '"></div>';
    }).join('');
    $('#pdThumbs').innerHTML = views.map(function (v, i) {
      return '<button data-view="' + i + '" aria-current="' + (i === pdState.view) + '" aria-label="Image ' + (i + 1) + '"><img class="' + v.cls + '" src="' + v.src + '" alt=""></button>';
    }).join('');
    var sizeBlock = p.sizes.length ? '<div class="opt"><div class="opt-h"><span>' + esc(t('size')) + '</span><span class="link">' + esc(t('size_guide')) + '</span></div><div class="sizes" role="radiogroup">' +
      p.sizes.map(function (s) { return '<button role="radio" data-size="' + esc(s) + '" aria-checked="' + (s === pdState.size) + '">' + esc(s) + '</button>'; }).join('') + '</div></div>' : '';
    $('#pdInfo').innerHTML =
      '<span class="eyebrow cat">' + esc(t('cat_' + p.cat)) + '</span>' +
      '<h2 id="pdTitle">' + esc(pname(p)) + '</h2>' +
      '<div class="pd-price">' + money(p.price) + '</div>' +
      '<p class="pd-desc">' + esc(p.desc[lang] || p.desc.en) + '</p>' +
      '<div class="opt"><div class="opt-h"><span>' + esc(t('finish')) + '</span><b id="finishName">' + esc(fname(pdState.finish)) + '</b></div><div class="sw" role="radiogroup" aria-label="' + esc(t('finish')) + '">' +
      p.finishes.map(function (f) { return '<button role="radio" data-finish="' + f[0] + '" aria-checked="' + (f[0] === pdState.finish) + '" aria-label="' + esc(fname(f[0])) + '" style="background:' + f[1] + '"></button>'; }).join('') + '</div></div>' +
      sizeBlock +
      '<div class="buy"><div class="qty"><button data-pdq="-1" aria-label="' + esc(t('decrease')) + '">−</button><output id="pdQty">' + pdState.qty + '</output><button data-pdq="1" aria-label="' + esc(t('increase')) + '">+</button></div>' +
      '<button class="btn" id="pdAdd"><span>' + esc(t('add_to_bag')) + '</span><span aria-hidden="true">·</span><span>' + money(p.price * pdState.qty) + '</span></button></div>' +
      '<div class="acc"><details open><summary>' + esc(t('details')) + '</summary><p>' + esc(t('details_body')) + '</p></details>' +
      '<details><summary>' + esc(t('shipping')) + '</summary><p>' + esc(t('shipping_body', { amount: money(FREE_SHIP) })) + '</p></details>' +
      '<details><summary>' + esc(t('care')) + '</summary><p>' + esc(t('care_body')) + '</p></details></div>';
  }

  /* ---------- events ---------- */
  document.addEventListener('click', function (e) {
    var el;
    if ((el = e.target.closest('[data-card-sw]'))) {
      e.stopPropagation();
      var card = el.closest('.card');
      $$('[data-card-sw]', card).forEach(function (b) { b.setAttribute('aria-checked', b === el ? 'true' : 'false'); });
      return;
    }
    if ((el = e.target.closest('[data-quick]'))) {
      e.stopPropagation();
      var card2 = el.closest('.card');
      var activeSw = card2 ? $('[data-card-sw][aria-checked="true"]', card2) : null;
      var p = byId(el.getAttribute('data-quick'));
      var chosenFinish = activeSw ? activeSw.getAttribute('data-finish') : p.finishes[0][0];
      addToCart(p.id, chosenFinish, p.sizes[0] || '', 1);
      el.classList.add('done'); var orig = el.innerHTML; el.textContent = t('added');
      setTimeout(function () { el.classList.remove('done'); el.innerHTML = orig; }, 1200);
      setTimeout(openCart, 360);
      return;
    }
    if ((el = e.target.closest('[data-open]'))) { openPD(el.getAttribute('data-open')); return; }
    if ((el = e.target.closest('[data-filter]'))) { filter = el.getAttribute('data-filter'); renderGrid(true); return; }
    if ((el = e.target.closest('[data-filter-link]'))) { filter = el.getAttribute('data-filter-link'); renderGrid(true); closeMnav(); }
    if ((el = e.target.closest('[data-lang]'))) {
      applyLang(el.getAttribute('data-lang'), true);
      $('#lang').classList.remove('open'); $('#langBtn').setAttribute('aria-expanded', 'false');
      try { var u = new URL(location.href); u.searchParams.set('lang', lang); history.replaceState(null, '', u); } catch (err) {}
      return;
    }
    if (e.target.closest('#langBtn')) { var L = $('#lang'); var o = L.classList.toggle('open'); $('#langBtn').setAttribute('aria-expanded', o); return; }
    if (!e.target.closest('#lang')) { $('#lang').classList.remove('open'); }
    if (e.target.closest('#bagBtn')) { openCart(); return; }
    if (e.target.closest('[data-close]') || e.target.closest('#scrim')) { closeAll(); return; }
    if ((el = e.target.closest('[data-inc]'))) { var k = el.getAttribute('data-inc'); cart.forEach(function (l) { if (l.key === k) l.qty++; }); saveCart(); renderCart(); return; }
    if ((el = e.target.closest('[data-dec]'))) { var k2 = el.getAttribute('data-dec'); cart.forEach(function (l) { if (l.key === k2) l.qty--; }); cart = cart.filter(function (l) { return l.qty > 0; }); saveCart(); renderCart(); return; }
    if ((el = e.target.closest('[data-rm]'))) { var k3 = el.getAttribute('data-rm'); cart = cart.filter(function (l) { return l.key !== k3; }); saveCart(); renderCart(); return; }
    if (e.target.closest('#checkoutBtn')) { $('#cartMsg').textContent = t('demo_checkout'); return; }
    if ((el = e.target.closest('[data-finish]'))) { pdState.finish = el.getAttribute('data-finish'); renderPD(); var b = $('[data-finish="' + pdState.finish + '"]'); if (b) b.focus({ preventScroll: true }); return; }
    if ((el = e.target.closest('[data-size]'))) { pdState.size = el.getAttribute('data-size'); $$('[data-size]').forEach(function (b) { b.setAttribute('aria-checked', b.getAttribute('data-size') === pdState.size); }); return; }
    if ((el = e.target.closest('[data-view]'))) { pdState.view = +el.getAttribute('data-view'); $$('#pdStage .art').forEach(function (a, i) { a.classList.toggle('on', i === pdState.view); }); $$('#pdThumbs button').forEach(function (b, i) { b.setAttribute('aria-current', i === pdState.view); }); return; }
    if ((el = e.target.closest('[data-pdq]'))) { pdState.qty = Math.max(1, pdState.qty + (+el.getAttribute('data-pdq'))); $('#pdQty').textContent = pdState.qty; var p2 = byId(pdState.id); $('#pdAdd').lastElementChild.textContent = money(p2.price * pdState.qty); return; }
    if (e.target.closest('#pdAdd')) { addToCart(pdState.id, pdState.finish, pdState.size, pdState.qty); openCart(); return; }
    if (e.target.closest('#searchBtn')) { var s = $('#searchInput'); $('#collection').scrollIntoView({ behavior: 'smooth' }); setTimeout(function () { s.focus({ preventScroll: true }); }, 500); return; }
    if (e.target.closest('#menuBtn')) { openMnav(); return; }
    if (e.target.closest('#mnavClose')) { closeMnav(); return; }
    if (e.target.closest('#mnav a')) { closeMnav(); }
  });
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') { closeAll(); closeMnav(); $('#lang').classList.remove('open'); }
    if ((e.key === 'Enter' || e.key === ' ') && e.target.matches('.media[data-open]')) { e.preventDefault(); openPD(e.target.getAttribute('data-open')); }
  });
  $('#searchInput').addEventListener('input', function (e) { query = e.target.value; renderGrid(true); });
  $('#newsForm').addEventListener('submit', function (e) { e.preventDefault(); $('#newsOk').textContent = t('news_ok'); e.target.reset(); });

  function openMnav() { $('#mnav').classList.add('open'); $('#mnav').setAttribute('aria-hidden', 'false'); $('#menuBtn').setAttribute('aria-expanded', 'true'); document.body.classList.add('lock'); }
  function closeMnav() { $('#mnav').classList.remove('open'); $('#mnav').setAttribute('aria-hidden', 'true'); $('#menuBtn').setAttribute('aria-expanded', 'false'); if (!$('.drawer.open,.pd.open')) document.body.classList.remove('lock'); }

  window.addEventListener('scroll', function () { $('#header').classList.toggle('scrolled', window.scrollY > 8); }, { passive: true });

  /* reveal */
  var io = 'IntersectionObserver' in window ? new IntersectionObserver(function (entries) {
    entries.forEach(function (en) { if (en.isIntersecting) { en.target.classList.add('in'); io.unobserve(en.target); } });
  }, { threshold: 0.1, rootMargin: '0px 0px -4% 0px' }) : null;
  function observeReveals() { $$('.rv').forEach(function (el) { if (io) io.observe(el); else el.classList.add('in'); }); }

  buildLangMenus();
  applyLang(lang, false);
  observeReveals();

  /* Staged 1.0s Prestige/Broadcast hero entrance */
  requestAnimationFrame(function () {
    requestAnimationFrame(function () {
      var hero = $('.hero');
      if (hero) hero.classList.add('is-ready');
    });
  });

  window.VelourDemo = { getCart: function () { return cart; }, lang: function () { return lang; } };
})();
