/* ROLUX STUDIOS - extra behaviour: parallax, carousels, share, WhatsApp button,
   cost estimator and app install. Content lives in site-data.js. */
(function () {
  'use strict';
  var D = window.SITE || null, R = window.SiteRender || null;
  var SRC = document.currentScript && document.currentScript.src;
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  var reduce = !!(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches);
  var smooth = reduce ? 'auto' : 'smooth';

  /* ---- gentle parallax on phone screenshots ---- */
  var par = $$('.phone-shot img, .case-cover img.c-phone');
  if (par.length && !reduce && window.CSS && CSS.supports && CSS.supports('translate', '0 1px')) {
    var ticking = false;
    var upd = function () {
      ticking = false;
      var vh = window.innerHeight;
      par.forEach(function (el) {
        var r = el.parentNode.getBoundingClientRect();
        if (r.bottom < -120 || r.top > vh + 120) return;
        var c = (r.top + r.height / 2 - vh / 2) / vh;
        el.style.translate = '0 ' + (c * -14).toFixed(1) + 'px';
      });
    };
    window.addEventListener('scroll', function () { if (!ticking) { ticking = true; requestAnimationFrame(upd); } }, { passive: true });
    window.addEventListener('resize', upd);
    upd();
  }

  /* ---- swipeable carousels ---- */
  $$('[data-carousel]').forEach(function (c) {
    var t = $('.car-track', c), sl = $$('.slide', t), dots = $$('.car-dots button', c);
    var fits = function () { c.classList.toggle('fits', t.scrollWidth <= t.clientWidth + 2); };
    var cur = function () {
      var mid = t.scrollLeft + t.clientWidth / 2, best = 0, bd = 1e9;
      sl.forEach(function (s, i) { var d = Math.abs(s.offsetLeft + s.offsetWidth / 2 - mid); if (d < bd) { bd = d; best = i; } });
      return best;
    };
    var mark = function () { var k = cur(); dots.forEach(function (d, i) { d.setAttribute('aria-current', String(i === k)); }); };
    var go = function (i) {
      i = Math.max(0, Math.min(sl.length - 1, i));
      t.scrollTo({ left: sl[i].offsetLeft + sl[i].offsetWidth / 2 - t.clientWidth / 2, behavior: smooth });
    };
    var tick = false;
    t.addEventListener('scroll', function () { if (!tick) { tick = true; requestAnimationFrame(function () { tick = false; mark(); }); } }, { passive: true });
    $('.car-prev', c).addEventListener('click', function () { go(cur() - 1); });
    $('.car-next', c).addEventListener('click', function () { go(cur() + 1); });
    dots.forEach(function (d, i) { d.addEventListener('click', function () { go(i); }); });
    t.addEventListener('keydown', function (e) {
      if (e.key === 'ArrowRight') { e.preventDefault(); go(cur() + 1); }
      if (e.key === 'ArrowLeft') { e.preventDefault(); go(cur() - 1); }
    });
    window.addEventListener('resize', function () { fits(); mark(); });
    fits(); mark();
  });

  /* ---- share button (journal) ---- */
  document.addEventListener('click', function (e) {
    var b = e.target.closest('[data-share]'); if (!b) return;
    var u = b.getAttribute('data-url'), title = b.getAttribute('data-title');
    if (navigator.share) { navigator.share({ title: title, url: u }).catch(function () { }); return; }
    if (!b.getAttribute('data-label')) b.setAttribute('data-label', b.textContent);
    var done = function () { b.textContent = 'Link copied ✓'; b.classList.add('done'); setTimeout(function () { b.textContent = b.getAttribute('data-label'); b.classList.remove('done'); }, 1800); };
    var legacy = function () { var a = document.createElement('textarea'); a.value = u; a.style.cssText = 'position:fixed;opacity:0'; document.body.appendChild(a); a.select(); try { document.execCommand('copy'); done(); } catch (x) { } document.body.removeChild(a); };
    if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(u).then(done, legacy); else legacy();
  });

  /* ---- floating WhatsApp button (phones): appears after the hero ---- */
  var fab = $('.wa-fab');
  if (fab) {
    var home = document.getElementById('home'), contact = document.getElementById('contact');
    var past = false, inContact = false;
    var show = function () { fab.classList.toggle('show', past && !inContact); };
    var sc = function () { past = window.scrollY > (home ? home.offsetHeight * 0.7 : 420); show(); };
    window.addEventListener('scroll', sc, { passive: true }); sc();
    if (contact && 'IntersectionObserver' in window) {
      new IntersectionObserver(function (es) { es.forEach(function (en) { inContact = en.isIntersecting; show(); }); }, { rootMargin: '-20% 0px -20% 0px' }).observe(contact);
    }
  }

  /* ---- cost estimator ---- */
  var E = D && D.estimator, box = document.getElementById('estimator');
  if (box && E && E.enabled && R) {
    box.hidden = false;
    var host = document.getElementById('est-form'), st = { t: -1, s: -1, m: -1 }, current = null;
    var cur0 = E.currency || 'KES';
    var grp = function (n, legend, items) {
      return '<fieldset class="fieldset"><legend>' + legend + '</legend><div class="opts">' + items.map(function (it, i) {
        return '<label class="opt"><input type="radio" name="' + n + '" value="' + i + '"><span>' + R.esc(it.label) + '</span></label>';
      }).join('') + '</div></fieldset>';
    };
    host.innerHTML = grp('est-t', '1 · What are you building?', E.types) + grp('est-s', '2 · How big is it?', E.sizes) + grp('est-m', '3 · When do you need it?', E.timings) + '<div class="est-result" id="est-result" aria-live="polite"></div>';
    var out = document.getElementById('est-result');
    var num = function (n) { return String(n).replace(/\B(?=(\d{3})+(?!\d))/g, ','); };
    var rnd = function (n) { return Math.round(n / 5000) * 5000; };
    var calc = function () {
      if (st.t < 0 || st.s < 0 || st.m < 0) { out.innerHTML = '<p class="est-hint">Choose one option in each group to see an indicative range.</p>'; current = null; return; }
      var t = E.types[st.t], s = E.sizes[st.s], m = E.timings[st.m];
      var lo = rnd(t.low * s.mult * m.mult), hi = rnd(t.high * s.mult * m.mult), mid = (lo + hi) / 2;
      var bi = (E.budgetBreaks || []).filter(function (b) { return mid >= b; }).length;
      current = { t: t, s: s, m: m, lo: lo, hi: hi, bi: bi };
      out.innerHTML = '<small>Indicative range</small><strong>' + cur0 + ' ' + num(lo) + ' – ' + num(hi) + '</strong><p>' + R.esc(t.label) + ' · ' + R.esc(s.label) + (s.note ? ' (' + R.esc(s.note.toLowerCase()) + ')' : '') + ' · ' + R.esc(m.label.toLowerCase()) + '. ' + R.esc(E.disclaimer || '') + '</p><button class="btn" type="button" id="est-use">Use this in my brief <span>↓</span></button>';
    };
    calc();
    var key = { 'est-t': 't', 'est-s': 's', 'est-m': 'm' };
    host.addEventListener('change', function (e) { var i = e.target; if (!key[i.name]) return; st[key[i.name]] = +i.value; calc(); });
    out.addEventListener('click', function (e) {
      if (!e.target.closest('#est-use') || !current) return;
      var F = D.form || {};
      $$('#brief-types input').forEach(function (i) { i.checked = (i.value === current.t.label); });
      var bs = document.getElementById('brief-budget'); if (bs && F.budgets && F.budgets[current.bi]) bs.value = F.budgets[current.bi];
      var ts = document.getElementById('brief-timeline');
      if (ts && $$('option', ts).some(function (o) { return o.value === current.m.label; })) ts.value = current.m.label;
      var ta = document.getElementById('b-message');
      if (ta && !ta.value.trim()) ta.value = 'Estimate from the website: ' + current.t.label + ', ' + current.s.label.toLowerCase() + ', ' + current.m.label.toLowerCase() + ' (about ' + cur0 + ' ' + num(current.lo) + ' – ' + num(current.hi) + ').\n\nAbout the project:\n';
      document.getElementById('brief').scrollIntoView({ behavior: smooth, block: 'start' });
      setTimeout(function () { var n = document.getElementById('b-name'); if (n) n.focus({ preventScroll: true }); }, reduce ? 0 : 600);
    });
  }

  /* ---- app install + offline (service worker) ---- */
  if ('serviceWorker' in navigator && /^https?:$/.test(location.protocol) && SRC) {
    window.addEventListener('load', function () { navigator.serviceWorker.register(new URL('sw.js', SRC).href).catch(function () { }); });
  }
  var deferred = null;
  window.addEventListener('beforeinstallprompt', function (e) {
    e.preventDefault(); deferred = e;
    var h = $('.footer-contacts'); if (!h || $('.install-btn')) return;
    var b = document.createElement('button'); b.type = 'button'; b.className = 'install-btn'; b.textContent = 'Install app';
    b.addEventListener('click', function () { deferred.prompt(); deferred.userChoice.then(function () { b.remove(); deferred = null; }); });
    h.appendChild(b);
  });
})();
