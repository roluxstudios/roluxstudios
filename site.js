/* ROLUX STUDIOS - page behaviour (all pages). Content lives in site-data.js. */
(function () {
  'use strict';
  var D = window.SITE || null, R = window.SiteRender || null;
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  var set = function (id, h) { var e = document.getElementById(id); if (e) e.innerHTML = h; };

  /* ---- render data-driven blocks (home page) ---- */
  if (D && R) {
    var F0 = D.form || {};
    set('avail-slot', R.avail(D));
    set('filters', R.filters(D));
    set('projects', R.projects(D));
    set('more', R.more(D));
    set('services-list', R.services(D));
    set('steps', R.steps(D));
    set('journal-cards', R.journalCards(D));
    set('faq-list', R.faq(D));
    set('quotes-slot', R.testimonials(D));
    set('brief-types', R.briefTypes(D));
    set('brief-budget', R.options(F0.budgets, 'Select a range'));
    set('brief-timeline', R.options(F0.timelines, 'Select timing'));
  }

  /* ---- mobile menu ---- */
  var menu = document.getElementById('menu'), links = document.getElementById('navlinks');
  if (menu && links) {
    var close = function () { links.classList.remove('open'); document.body.classList.remove('nav-open'); menu.setAttribute('aria-expanded', 'false'); menu.setAttribute('aria-label', 'Open navigation'); menu.textContent = '☰'; };
    menu.addEventListener('click', function () {
      var open = links.classList.toggle('open');
      document.body.classList.toggle('nav-open', open);
      menu.setAttribute('aria-expanded', String(open));
      menu.setAttribute('aria-label', open ? 'Close navigation' : 'Open navigation');
      menu.textContent = open ? '×' : '☰';
    });
    $$('a', links).forEach(function (a) { a.addEventListener('click', close); });
    document.addEventListener('click', function (e) { if (links.classList.contains('open') && !links.contains(e.target) && !menu.contains(e.target)) close(); });
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape') close(); });
  }

  /* ---- year ---- */
  var yr = document.getElementById('year'); if (yr) yr.textContent = new Date().getFullYear();

  /* ---- reveal on scroll ---- */
  var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if ('IntersectionObserver' in window && !reduce) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) { if (en.isIntersecting) { en.target.classList.add('visible'); io.unobserve(en.target); } });
    }, { threshold: .1 });
    $$('.reveal').forEach(function (el) { io.observe(el); });
  } else { $$('.reveal').forEach(function (el) { el.classList.add('visible'); }); }

  /* ---- nav highlight while scrolling (home page only) ---- */
  if ($('#home') && 'IntersectionObserver' in window) {
    var map = {};
    $$('#navlinks a').forEach(function (a) { var h = a.getAttribute('href'); if (h && h.charAt(0) === '#') map[h.slice(1)] = a; });
    var mark = function (id) {
      Object.keys(map).forEach(function (k) {
        var on = k === id; map[k].classList.toggle('active', on);
        if (on) map[k].setAttribute('aria-current', 'true'); else map[k].removeAttribute('aria-current');
      });
    };
    var so = new IntersectionObserver(function (es) { es.forEach(function (e) { if (e.isIntersecting) mark(e.target.id === 'home' ? '' : e.target.id); }); }, { rootMargin: '-45% 0px -50% 0px' });
    ['home', 'work', 'approach', 'capabilities', 'services', 'studio', 'journal', 'faq', 'contact'].forEach(function (id) { var el = document.getElementById(id); if (el) so.observe(el); });
  }

  /* ---- project filter ---- */
  var fl = document.getElementById('filters');
  if (fl) fl.addEventListener('click', function (e) {
    var b = e.target.closest('.chip'); if (!b) return;
    var k = b.getAttribute('data-k'), n = 0;
    $$('.chip', fl).forEach(function (c) { c.setAttribute('aria-pressed', String(c === b)); });
    $$('#projects > [data-kinds], #more > [data-kinds]').forEach(function (el) {
      var show = k === 'all' || (el.getAttribute('data-kinds') || '').split(' ').indexOf(k) > -1;
      el.hidden = !show; if (show) n++;
    });
    var st = document.getElementById('filter-status'); if (st) st.textContent = 'Showing ' + n + (n === 1 ? ' project' : ' projects');
  });

  /* ---- project brief form ---- */
  var form = document.getElementById('brief-form');
  if (form && D) {
    var C = D.contact || {}, F = D.form || {};
    var status = document.getElementById('brief-status'), panel = document.getElementById('brief-fallback');
    var submit = form.querySelector('button[type=submit]');
    var say = function (t, cls) { status.textContent = t; status.className = 'form-status' + (cls ? ' ' + cls : ''); };
    var val = function (fd, k) { return String(fd.get(k) || '').trim(); };
    var compose = function (fd) {
      var types = fd.getAll('type').join(', ');
      return 'Hello ROLUX STUDIOS,\n\nI’d like to discuss a project.\n\nName: ' + val(fd, 'name') + '\nContact: ' + val(fd, 'contact') + '\nNeed: ' + (types || 'Not sure yet') + '\nBudget: ' + (val(fd, 'budget') || 'Not sure yet') + '\nTiming: ' + (val(fd, 'timeline') || 'Flexible') + '\n\nAbout the project:\n' + val(fd, 'message');
    };
    var fallback = function (fd, text) {
      var name = val(fd, 'name');
      document.getElementById('send-wa').href = 'https://wa.me/' + C.whatsapp + '?text=' + encodeURIComponent(text);
      document.getElementById('send-mail').href = 'mailto:' + C.email + '?subject=' + encodeURIComponent('Project brief — ' + name) + '&body=' + encodeURIComponent(text);
      document.getElementById('send-copy').setAttribute('data-copy', text);
      panel.hidden = false;
      document.getElementById('send-wa').focus();
    };
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      if (!form.checkValidity()) { form.reportValidity(); return; }
      var fd = new FormData(form);
      if (val(fd, 'company')) return; /* honeypot */
      var text = compose(fd);
      if (!F.endpoint) { say('Your brief is ready. Choose how to send it.', 'ok'); fallback(fd, text); return; }
      submit.disabled = true; say('Sending…');
      fetch(F.endpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', 'Accept': 'application/json' },
        body: JSON.stringify({ name: val(fd, 'name'), contact: val(fd, 'contact'), need: fd.getAll('type').join(', '), budget: val(fd, 'budget'), timeline: val(fd, 'timeline'), message: val(fd, 'message'), _subject: 'New project brief from ' + val(fd, 'name') })
      }).then(function (r) {
        if (!r.ok) throw new Error('bad');
        form.reset(); panel.hidden = true; say('Thank you. Your brief has arrived and we’ll be in touch soon.', 'ok');
      }).catch(function () {
        say('That didn’t go through. Please send it with one of the options below.', 'err'); fallback(fd, text);
      }).then(function () { submit.disabled = false; });
    });
  }

  /* ---- copy buttons (press kit, brief fallback) ---- */
  document.addEventListener('click', function (e) {
    var b = e.target.closest('[data-copy]'); if (!b) return;
    var t = b.getAttribute('data-copy');
    if (!b.getAttribute('data-label')) b.setAttribute('data-label', b.textContent);
    var done = function () { b.textContent = 'Copied ✓'; b.classList.add('done'); setTimeout(function () { b.textContent = b.getAttribute('data-label'); b.classList.remove('done'); }, 1600); };
    var legacy = function () { var a = document.createElement('textarea'); a.value = t; a.style.cssText = 'position:fixed;opacity:0'; document.body.appendChild(a); a.select(); try { document.execCommand('copy'); done(); } catch (x) { } document.body.removeChild(a); };
    if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(t).then(done, legacy); else legacy();
  });

  /* ---- theme toggle ---- */
  var d = document.documentElement, tb = document.getElementById('themeToggle');
  if (tb) {
    var label = function () { tb.setAttribute('aria-label', d.getAttribute('data-theme') === 'dark' ? 'Switch to light theme' : 'Switch to dark theme'); };
    label();
    tb.addEventListener('click', function () {
      var n = d.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
      d.setAttribute('data-theme', n); try { localStorage.setItem('theme', n); } catch (e) { } label();
    });
    if (window.matchMedia) {
      var q = matchMedia('(prefers-color-scheme: dark)');
      var f = function (e) { var v = null; try { v = localStorage.getItem('theme'); } catch (x) { } if (!v) { d.setAttribute('data-theme', e.matches ? 'dark' : 'light'); label(); } };
      if (q.addEventListener) q.addEventListener('change', f);
    }
  }

  /* ---- reading progress (articles and case studies) + header state ---- */
  var hdr = document.querySelector('header');
  var bar = null;
  if (document.querySelector('.art-layout, .case-meta')) { bar = document.createElement('div'); bar.className = 'read-progress'; bar.setAttribute('aria-hidden', 'true'); document.body.appendChild(bar); }
  var tick = false;
  var onScroll = function () {
    if (tick) return; tick = true;
    requestAnimationFrame(function () {
      tick = false;
      var y = window.pageYOffset || document.documentElement.scrollTop;
      if (hdr) hdr.classList.toggle('scrolled', y > 8);
      if (bar) { var m = document.documentElement.scrollHeight - window.innerHeight; bar.style.transform = 'scaleX(' + (m > 0 ? Math.min(1, y / m) : 0) + ')'; }
    });
  };
  window.addEventListener('scroll', onScroll, { passive: true }); onScroll();
})();
