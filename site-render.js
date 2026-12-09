/* ROLUX STUDIOS - shared rendering. Used by the browser (site.js) and by prerender.js (Node).
   You normally never edit this file. Content lives in site-data.js. */
(function (root, factory) {
  if (typeof module === 'object' && module.exports) module.exports = factory();
  else root.SiteRender = factory();
})(typeof self !== 'undefined' ? self : this, function () {
  'use strict';
  const esc = t => String(t == null ? '' : t).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  const pad = n => String(n).padStart(2, '0');
  const px = (x, s) => (x && s && !/^(https?:|\/|#|mailto:|tel:|data:)/.test(s)) ? x + s : s;
  const tags = t => t && t.length ? '<div class="tags">' + t.map(v => '<span>' + esc(v) + '</span>').join('') + '</div>' : '';
  const paras = a => (a || []).map(t => '<p>' + esc(t) + '</p>').join('');
  const readMin = p => { const w = [p.title, p.summary].concat((p.body || []).map(b => typeof b === 'string' ? b : (b.list || []).join(' '))).join(' ').split(/\s+/).filter(Boolean).length; return Math.max(1, Math.round(w / 200)) + ' min read'; };

  /* ---------- home page pieces ---------- */
  const media = (m, i, x) => {
    if (!m) return '';
    const lab = m.label ? `<span class="project-label">${esc(m.label)}</span>` : '';
    const lz = i > 0 ? ' loading="lazy"' : '';
    if (m.type === 'phone') return `<div class="project-media phone-shot"><img src="${esc(px(x, m.src))}" width="674" height="1536"${lz} alt="${esc(m.alt)}">${lab}</div>`;
    if (m.type === 'image') return `<div class="project-media"><img src="${esc(px(x, m.src))}"${lz} alt="${esc(m.alt)}">${lab}</div>`;
    if (m.type === 'dual') return `<div class="project-media dual">${(m.images || []).map(y => `<img src="${esc(px(x, y.src))}" width="674" height="1536" loading="lazy" alt="${esc(y.alt)}">`).join('')}${lab}</div>`;
    if (m.type === 'specs') return `<div class="project-media specs">${lab}<ul class="spec-list">${(m.items || []).map((v, k) => `<li><i>${pad(k + 1)}</i>${esc(v)}</li>`).join('')}</ul></div>`;
    return '';
  };

  const projects = (D, x = '') => (D.projects || []).map((p, i) => {
    const link = p.link ? `<a class="project-link" href="${esc(p.link.url)}" target="_blank" rel="noopener noreferrer">${esc(p.link.text)} <span>↗</span></a>` : '';
    const cs = p.case && p.slug ? `<a class="project-link" href="${esc(x + 'work/' + p.slug + '.html')}">Read the case study <span>→</span></a>` : '';
    const apps = p.apps && p.apps.length ? `<div class="get-row"><span class="get-title">Get the apps</span>${p.apps.map(a => a.url ? `<a href="${esc(a.url)}" target="_blank" rel="noopener noreferrer">${esc(a.text)} <span>↗</span></a>` : `<span class="soon">${esc(a.text)} · link coming soon</span>`).join('')}</div>` : '';
    return `<article class="project reveal" data-kinds="${esc((p.kinds || []).join(' '))}">${media(p.media, i, x)}<div class="project-info"><div class="project-meta"><span>${pad(i + 1)} / ${esc(p.category)}</span>${p.status ? `<span${p.live ? ' class="live"' : ''}>${p.live ? '● ' : ''}${esc(p.status)}</span>` : ''}</div><h3>${esc(p.title)}</h3><p>${esc(p.description)}</p>${tags(p.tags)}${p.updated ? `<div class="updated">Last updated · ${esc(p.updated)}</div>` : ''}${link || cs ? `<div class="project-links">${cs}${link}</div>` : ''}${apps}${p.note ? `<div class="project-note">${esc(p.note)}</div>` : ''}</div></article>`;
  }).join('');

  const more = D => (D.more || []).map(m => `<div class="more-work reveal" data-kinds="${esc((m.kinds || []).join(' '))}"><div>${m.kicker ? `<div class="mini-kicker">${esc(m.kicker)}</div>` : ''}<h3>${esc(m.title)}</h3>${m.updated ? `<div class="updated">Last updated · ${esc(m.updated)}</div>` : ''}</div><p>${esc(m.description)}</p>${tags(m.tags)}</div>`).join('');

  const filters = D => {
    const L = D.filterLabels || {}, all = [].concat(D.projects || [], D.more || []), c = {};
    all.forEach(p => (p.kinds || []).forEach(k => { c[k] = (c[k] || 0) + 1; }));
    const ks = Object.keys(L).filter(k => c[k]);
    if (ks.length < 2) return '';
    return `<div class="filters" role="group" aria-label="Filter projects"><button class="chip" type="button" data-k="all" aria-pressed="true">All<b>${all.length}</b></button>${ks.map(k => `<button class="chip" type="button" data-k="${esc(k)}" aria-pressed="false">${esc(L[k])}<b>${c[k]}</b></button>`).join('')}</div><p class="sr-only" id="filter-status" aria-live="polite"></p>`;
  };

  const avail = D => {
    const a = D.availability; if (!a) return '';
    return `<a class="avail${a.open ? '' : ' closed'}" href="${esc(a.href || '#brief')}"><i aria-hidden="true"></i><span>${esc(a.label)}${a.detail ? ` · <em>${esc(a.detail)}</em>` : ''}</span></a>`;
  };

  const services = D => (D.services || []).map((s, i) => `<article class="service reveal"><span class="num">${pad(i + 1)}</span><div><h3>${esc(s.title)}</h3><p>${esc(s.description)}</p></div><ul>${(s.deliverables || []).map(d => `<li>${esc(d)}</li>`).join('')}</ul><div class="meta"><div><small>Typical timeline</small><span>${esc(s.timeline)}</span></div><div><small>Investment</small><span>${s.from ? 'From ' + esc(s.from) : 'Quoted per project'}</span></div></div></article>`).join('');

  const steps = D => (D.process || []).map((s, i) => `<li class="step reveal"><small>${pad(i + 1)}</small><h4>${esc(s.title)}</h4><p>${esc(s.text)}</p></li>`).join('');

  const R_PATH = 'M0.00 604.75 L0.00 606.00 L1.00 606.50 L129.75 606.50 L131.25 603.50 L139.25 578.75 L152.50 541.25 L171.75 489.25 L192.75 429.00 L194.25 427.75 L366.75 427.50 L369.00 428.75 L383.50 453.50 L389.75 462.75 L411.00 498.00 L416.75 508.50 L460.25 579.00 L465.25 588.50 L470.75 596.75 L476.00 606.25 L591.00 606.75 L594.00 606.25 L592.50 601.75 L560.00 548.25 L550.00 530.25 L526.25 491.50 L507.50 458.75 L481.75 416.75 L471.75 399.00 L469.75 396.50 L465.75 388.75 L463.75 386.50 L426.25 323.00 L422.75 319.25 L103.00 319.50 L101.25 320.00 L100.00 322.00 L46.00 476.50ZM118.75 270.00 L120.75 270.50 L519.75 270.50 L521.25 269.25 L524.50 259.00 L528.25 249.75 L535.50 226.75 L544.25 203.75 L550.25 185.50 L552.00 178.25 L551.00 177.50 L152.75 177.75 L151.00 180.00 L124.50 253.75 L120.75 262.75ZM132.25 0.75 L115.00 51.25 L97.25 100.75 L96.00 105.50 L96.00 107.00 L96.75 107.50 L548.50 107.00 L556.00 107.50 L566.25 109.25 L576.75 112.75 L588.50 118.50 L600.75 127.50 L607.00 133.75 L613.50 141.75 L621.75 156.00 L625.00 164.75 L628.25 178.50 L629.25 189.75 L629.25 203.50 L628.50 211.50 L624.50 231.75 L618.00 249.25 L613.75 257.50 L607.00 268.25 L595.25 282.50 L583.50 293.00 L576.50 298.25 L569.50 302.50 L554.75 309.75 L543.50 313.75 L524.25 317.75 L512.75 318.75 L480.00 319.25 L476.00 319.75 L475.50 321.25 L538.25 422.75 L577.50 487.50 L592.00 510.00 L615.25 549.50 L636.00 583.25 L640.25 591.25 L650.00 606.50 L772.00 606.50 L775.00 605.75 L771.75 598.75 L734.75 541.25 L712.25 503.75 L664.50 429.25 L660.00 421.00 L652.75 410.50 L639.75 389.00 L639.75 387.75 L641.25 386.25 L649.50 382.25 L660.75 375.50 L680.50 361.50 L696.50 346.50 L711.25 329.50 L726.25 306.75 L731.75 296.50 L739.25 280.25 L744.50 266.25 L747.50 256.25 L752.50 233.50 L754.00 223.75 L755.50 206.00 L755.00 174.00 L754.00 162.75 L751.75 148.75 L749.50 138.75 L744.25 120.75 L736.00 100.75 L723.75 79.00 L711.75 63.00 L695.25 45.75 L689.75 40.75 L674.00 29.00 L657.75 19.25 L644.75 13.00 L624.75 6.00 L609.75 2.50 L595.25 0.50 L588.00 0.00 L136.00 0.00Z';
  const VARIANTS = ['navy', 'cream', 'orange'];
  const coverArt = (D, p, i, x = '', size = '') => {
    const total = (D.journal || []).length, no = pad(total - i), cls = size ? ' cover-' + size : '';
    if (p.cover && p.cover.image) return `<div class="cover cv-img${cls}"><img src="${esc(px(x, p.cover.image))}" alt="${esc(p.cover.alt || p.title)}"></div>`;
    const v = (p.cover && p.cover.variant) || VARIANTS[i % 3];
    return `<div class="cover cv-${v}${cls}" aria-hidden="true"><svg class="cover-r" viewBox="0 0 775 607"><path fill-rule="evenodd" d="${R_PATH}"/></svg><span class="cover-top">${esc(p.date)}</span><span class="cover-num">${no}</span></div>`;
  };
  const postCard = (D, p, i, x = '', lb = 'journal/') => `<a class="post-card reveal" href="${lb}${esc(p.slug)}.html">${coverArt(D, p, i, x)}<div class="pc-body"><div class="post-meta"><span>${esc(p.date)} · ${readMin(p)}</span><b>${esc(p.tag)}</b></div><h3>${esc(p.title)}</h3><p>${esc(p.summary)}</p><span class="more">Read the note →</span></div></a>`;
  const journalCards = (D, n = 3, x = '') => (D.journal || []).slice(0, n).map((p, i) => postCard(D, p, i, x)).join('');

  const faq = D => (D.faq || []).map(f => `<details class="reveal"><summary>${esc(f.q)}</summary><div class="ans"><p>${esc(f.a)}</p></div></details>`).join('');
  const faqLd = D => JSON.stringify({ '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: (D.faq || []).map(f => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })) }).replace(/</g, '\\u003c');

  const briefTypes = D => ((D.form && D.form.types) || []).map(t => `<label class="opt"><input type="checkbox" name="type" value="${esc(t)}"><span>${esc(t)}</span></label>`).join('');
  const options = (list, ph) => `<option value="">${esc(ph)}</option>` + (list || []).map(o => `<option>${esc(o)}</option>`).join('');

  /* ---------- sub-page chrome ---------- */
  const icons = '<svg class="i-sun" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="4"/><path d="M12 2.5v2.5M12 19v2.5M2.5 12H5M19 12h2.5M5.3 5.3l1.8 1.8M16.9 16.9l1.8 1.8M5.3 18.7l1.8-1.8M16.9 7.1l1.8-1.8"/></svg><svg class="i-moon" viewBox="0 0 24 24" aria-hidden="true"><path d="M20 14.5A8 8 0 0 1 9.5 4a8 8 0 1 0 10.5 10.5z"/></svg>';
  const themeBoot = '<script>(function(){var d=document.documentElement;d.classList.add("js");var t=null;try{t=localStorage.getItem("theme")}catch(e){}if(t!=="light"&&t!=="dark"){t=window.matchMedia&&matchMedia("(prefers-color-scheme: dark)").matches?"dark":"light"}d.setAttribute("data-theme",t)})()</script>';
  const header = x => `<header><div class="wrap nav"><a class="brand" href="${x}index.html" aria-label="ROLUX STUDIOS home"><img src="${x}assets/rolux-symbol.png" width="34" height="27" alt=""><span class="wm"><b>ROLUX</b><i>STUDIOS</i></span></a><nav class="navlinks" id="navlinks" aria-label="Main navigation"><a href="${x}index.html#work">Selected work</a><a href="${x}index.html#approach">Approach</a><a href="${x}index.html#capabilities">Capabilities</a><a href="${x}index.html#services">Services</a><a href="${x}index.html#studio">The studio</a><a href="${x}index.html#contact">Contact</a></nav><div class="nav-actions"><a class="nav-cta" href="${x}index.html#brief">Start a conversation ↗</a><button class="theme-toggle" id="themeToggle" type="button" aria-label="Switch to dark theme">${icons}</button></div><button class="menu" id="menu" type="button" aria-label="Open navigation" aria-expanded="false" aria-controls="navlinks">☰</button></div></header>`;
  const footer = (D, x) => `<footer><div class="wrap"><div class="footer-top"><a class="footer-brand" href="${x}index.html#home"><img src="${x}assets/rolux-symbol.png" width="34" height="27" alt=""><span class="wm"><b>ROLUX</b><i>STUDIOS</i></span></a><span class="footer-motto">Innovate · Develop · Inspire</span><div class="footer-contacts"><a href="mailto:${esc(D.contact.email)}">Email</a><a href="https://wa.me/${esc(D.contact.whatsapp)}" target="_blank" rel="noopener noreferrer">WhatsApp</a><a href="${x}journal.html">Journal</a><a href="${x}press.html">Press kit</a><a href="${x}privacy.html">Privacy</a></div><a class="back-top" href="#main">Back to top ↑</a></div><div class="footer-bottom"><span>© <span id="year"></span> ROLUX STUDIOS</span><span>Independent digital product &amp; software studio · Kenya</span></div></div></footer>`;

  const shell = (D, o) => {
    const x = o.prefix || '', url = D.siteUrl + o.path, img = D.siteUrl + 'assets/og-image.jpg';
    return `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="theme-color" content="#141413">
<title>${esc(o.title)}</title>
<meta name="description" content="${esc(o.description)}">
<meta name="robots" content="${o.noindex ? 'noindex,follow' : 'index,follow,max-image-preview:large'}">
${o.noindex ? '' : `<link rel="canonical" href="${esc(url)}">`}
<meta property="og:site_name" content="ROLUX STUDIOS">
<meta property="og:title" content="${esc(o.title)}">
<meta property="og:description" content="${esc(o.description)}">
<meta property="og:type" content="${o.type || 'website'}">
<meta property="og:url" content="${esc(url)}">
<meta property="og:image" content="${esc(img)}">
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:title" content="${esc(o.title)}">
<meta name="twitter:description" content="${esc(o.description)}">
<meta name="twitter:image" content="${esc(img)}">
<link rel="icon" type="image/svg+xml" href="${x}assets/favicon.svg">
<link rel="icon" type="image/png" sizes="32x32" href="${x}assets/icons/favicon-32.png">
<link rel="apple-touch-icon" href="${x}assets/icons/apple-touch-icon.png">
<link rel="manifest" href="${x}manifest.webmanifest">
<link rel="alternate" type="application/rss+xml" title="ROLUX STUDIOS Journal" href="${x}feed.xml">
<meta name="apple-mobile-web-app-title" content="ROLUX">
<meta name="mobile-web-app-capable" content="yes">
${themeBoot}
<link rel="stylesheet" href="${x}site.css">
${o.jsonld ? '<script type="application/ld+json">' + JSON.stringify(o.jsonld).replace(/</g, '\\u003c') + '</script>' : ''}
</head>
<body>
<a class="skip" href="#main">Skip to content</a>
<div class="topline"><span>Independent digital studio <strong>·</strong> Kenya</span><span class="right">Innovate · Develop · Inspire</span></div>
${header(x)}
<main id="main">
${o.body}
</main>
${footer(D, x)}
${wafab(D)}
<script src="${x}site.js"></script>
<script src="${x}site-extras.js"></script>
</body>
</html>
`;
  };

  const crumbs = (x, trail) => `<nav class="crumbs" aria-label="Breadcrumb"><a href="${x}index.html">Home</a>${trail.map(t => '<span>/</span>' + (t.href ? `<a href="${t.href}">${esc(t.label)}</a>` : `<span>${esc(t.label)}</span>`)).join('')}</nav>`;
  const cta = (x, h, p) => `<section class="cta-band"><div class="wrap"><h2>${h}</h2><p class="lede">${esc(p)}</p><a class="btn" href="${x}index.html#brief">Send a project brief <span>↗</span></a></div></section>`;

  /* ---------- case study page ---------- */
  const cover = (m, x) => {
    if (!m) return '';
    if (m.type === 'phone') return `<div class="case-cover"><img class="c-phone" src="${esc(px(x, m.src))}" width="674" height="1536" alt="${esc(m.alt)}"></div>`;
    if (m.type === 'image') return `<div class="case-cover"><img src="${esc(px(x, m.src))}" alt="${esc(m.alt)}"></div>`;
    if (m.type === 'dual') return `<div class="case-cover dual">${(m.images || []).map(y => `<img class="c-phone" src="${esc(px(x, y.src))}" width="674" height="1536" alt="${esc(y.alt)}">`).join('')}</div>`;
    if (m.type === 'specs') return `<div class="case-cover"><ul class="spec-list">${(m.items || []).map((v, k) => `<li><i>${pad(k + 1)}</i>${esc(v)}</li>`).join('')}</ul></div>`;
    return '';
  };

  const casePage = (D, p, next) => {
    const x = '../', c = p.case;
    const meta = [['Role', c.role], ['Platform', c.platform], ['Status', p.status + (p.updated ? ' · ' + p.updated : '')], ['Stack', (p.tags || []).join(' · ')]];
    const CN = { 'The problem': 'What was getting in the way.', 'The approach': 'How we decided what to build, and what to leave out.', 'What we built': 'What shipped, in plain terms.', 'In numbers': 'What it adds up to.' };
    const block = (h, inner) => `<div class="split reveal"><div class="split-head"><h2>${h}</h2>${CN[h] ? `<p>${CN[h]}</p>` : ''}</div><div>${inner}</div></div>`;
    const body = `<section class="page-hero"><div class="wrap">${crumbs(x, [{ label: 'Selected work', href: x + 'index.html#work' }, { label: p.title }])}<div class="kicker">Case study · ${esc(p.category)}</div><h1>${esc(p.title)}</h1><p class="lede">${esc(c.tagline)}</p><div class="actions">${p.link ? `<a class="btn" href="${esc(p.link.url)}" target="_blank" rel="noopener noreferrer">${esc(p.link.text)} <span>↗</span></a>` : ''}<a class="btn outline" href="${x}index.html#brief">Start a similar project <span>↓</span></a></div></div></section>
<div class="wrap"><div class="case-meta">${meta.map(m => `<div><small>${m[0]}</small><strong>${esc(m[1])}</strong></div>`).join('')}</div>${c.gallery && c.gallery.length > 1 ? carousel(c.gallery, x) : cover(p.media, x)}</div>
<div class="wrap case-blocks">${block('The problem', paras(c.problem))}${block('The approach', paras(c.approach))}${block('What we built', `<ul class="ticks">${(c.built || []).map(b => `<li>${esc(b)}</li>`).join('')}</ul>`)}${c.results && c.results.length ? block('In numbers', `<div class="results">${c.results.map(r => `<div><b>${esc(r.value)}</b><span>${esc(r.label)}</span></div>`).join('')}</div>`) : ''}
${next && next !== p ? `<a class="next-case reveal" href="${esc(next.slug)}.html"><div><small>Next case study</small><strong>${esc(next.title)}</strong></div><span aria-hidden="true">→</span></a>` : ''}</div>
${cta(x, 'Have something like this<br>in <em>mind?</em>', 'Tell us the problem you’re trying to solve. A short brief is enough to start the conversation.')}`;
    return shell(D, {
      prefix: x, path: 'work/' + p.slug + '.html', type: 'article',
      title: `${p.title} — Case study · ROLUX STUDIOS`,
      description: c.tagline + ' A case study by ROLUX STUDIOS.',
      jsonld: { '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: [{ '@type': 'ListItem', position: 1, name: 'Home', item: D.siteUrl }, { '@type': 'ListItem', position: 2, name: 'Selected work', item: D.siteUrl + '#work' }, { '@type': 'ListItem', position: 3, name: p.title, item: D.siteUrl + 'work/' + p.slug + '.html' }] },
      body
    });
  };

  /* ---------- journal (magazine) ---------- */
  const topicsOf = D => {
    const c = {}; (D.journal || []).forEach(p => { c[p.tag] = (c[p.tag] || 0) + 1; });
    const defs = (D.journalTopics && D.journalTopics.length) ? D.journalTopics : Object.keys(c).map(t => ({ tag: t, desc: '' }));
    return defs.map(t => ({ tag: t.tag, desc: t.desc, n: c[t.tag] || 0 }));
  };
  const articleBody = b => b.map((t, k) => typeof t === 'string' ? `<p${k === 0 ? ' class="lead"' : ''}>${esc(t)}</p>` : `<ul class="ticks">${t.list.map(i => `<li>${esc(i)}</li>`).join('')}</ul>`).join('');

  const journalPage = D => {
    const J = D.journal || [], lead = J[0], rest = J.slice(1);
    const mins = J.reduce((s, p) => s + parseInt(readMin(p), 10), 0);
    const T = topicsOf(D);
    const body = `<section class="page-hero mag-hero"><div class="wrap mag-hero-grid"><div>${crumbs('', [{ label: 'Journal' }])}<div class="kicker">Studio journal · ${pad(J.length)} notes</div><h1>Notes from<br><em>the workbench.</em></h1><p class="lede">Short notes on what we release, how we decide and what we learn along the way. Written plainly, and published only when there’s something worth saying.</p><div class="actions"><a class="btn" href="#notes">Browse the notes <span>↓</span></a><button class="btn outline" type="button" data-copy="${esc(D.siteUrl)}feed.xml">Copy RSS link</button></div></div>${lead ? `<a class="mag-lead reveal" href="journal/${esc(lead.slug)}.html">${coverArt(D, lead, 0, '', 'big')}<div class="ml-body"><span class="ml-flag">Latest note · ${esc(lead.date)} · ${readMin(lead)}</span><h2>${esc(lead.title)}</h2><p>${esc(lead.summary)}</p><span class="more">Read the note →</span></div></a>` : ''}</div></section>
<div class="wrap"><div class="topics reveal">${T.map((t, k) => { const ns = J.filter(p => p.tag === t.tag); return `<div class="topic"><small>${esc(t.tag)}</small><b>${pad(k + 1)}</b>${t.desc ? `<p>${esc(t.desc)}</p>` : ''}${ns.length ? `<ul class="topic-notes">${ns.map(p => `<li><a href="journal/${esc(p.slug)}.html">${esc(p.title)}</a></li>`).join('')}</ul>` : ''}</div>`; }).join('')}</div></div>
${rest.length ? `<section class="wrap mag-sec" id="notes"><div class="mag-head"><h2>Earlier notes</h2><span>${pad(rest.length)} ${rest.length === 1 ? 'note' : 'notes'} · ${mins} min of reading in total</span></div><div class="journal-grid">${rest.map((p, k) => postCard(D, p, k + 1)).join('')}</div></section>` : '<span id="notes"></span>'}
<section class="mag-quote"><div class="wrap"><p class="reveal">Short, honest and only when there’s something worth writing down.</p><div class="rss-note">Want new notes as they appear? Copy the feed link and paste it into a feed reader such as Feedly or Inoreader.</div><div class="rss-actions"><button class="copy" type="button" data-copy="${esc(D.siteUrl)}feed.xml">Copy RSS link</button></div></div></section>
${cta('', 'Building something<br>of your <em>own?</em>', 'We’d like to hear about it. A short brief is enough to start.')}`;
    return shell(D, {
      prefix: '', path: 'journal.html',
      title: 'Journal — ROLUX STUDIOS',
      description: 'Short notes from ROLUX STUDIOS: releases, decisions and lessons from building web platforms and Android applications.',
      jsonld: { '@context': 'https://schema.org', '@type': 'Blog', name: 'ROLUX STUDIOS Journal', url: D.siteUrl + 'journal.html', publisher: { '@type': 'Organization', name: 'ROLUX STUDIOS' } },
      body
    });
  };

  const articlePage = (D, p, i) => {
    const x = '../', J = D.journal || [], next = J.length > 1 ? J[(i + 1) % J.length] : null;
    const others = J.map((q, k) => [q, k]).filter(o => o[1] !== i).slice(0, 3);
    const rail = [['Written by', 'ROLUX STUDIOS'], ['Published', p.date], ['Reading time', readMin(p)], ['Topic', p.tag]];
    const body = `<section class="page-hero art-hero"><div class="wrap">${crumbs(x, [{ label: 'Journal', href: x + 'journal.html' }, { label: p.title }])}<div class="kicker">${esc(p.tag)} · ${esc(p.date)} · ${readMin(p)}</div><h1>${esc(p.title)}</h1><p class="lede">${esc(p.summary)}</p></div></section>
<div class="wrap">${coverArt(D, p, i, x, 'wide')}</div>
<div class="wrap art-layout"><aside class="art-rail" aria-label="About this note">${rail.map(r => `<div class="rail-row"><small>${r[0]}</small><b>${esc(r[1])}</b></div>`).join('')}<div class="rail-row"><small>Share</small><button class="copy share" type="button" data-share data-title="${esc(p.title)}" data-url="${esc(D.siteUrl + 'journal/' + p.slug + '.html')}">Share this note ↗</button></div>${next ? `<div class="rail-row"><small>Next note</small><a href="${esc(next.slug)}.html">${esc(next.title)} →</a></div>` : ''}<div class="rail-row"><small>Follow</small><button class="copy" type="button" data-copy="${esc(D.siteUrl)}feed.xml">Copy RSS link</button></div></aside><article class="art-body">${articleBody(p.body || [])}</article></div>
${others.length ? `<section class="wrap art-more"><div class="mag-head"><h2>Keep reading</h2><a class="text-link" href="${x}journal.html">All notes <span>→</span></a></div><div class="journal-grid">${others.map(o => postCard(D, o[0], o[1], x, '')).join('')}</div></section>` : ''}
${cta(x, 'Building something<br>of your <em>own?</em>', 'We’d like to hear about it. A short brief is enough to start.')}`;
    return shell(D, {
      prefix: x, path: 'journal/' + p.slug + '.html', type: 'article',
      title: `${p.title} — Journal · ROLUX STUDIOS`, description: p.summary.length < 90 ? p.summary + ' A short note from the ROLUX STUDIOS journal.' : p.summary,
      jsonld: { '@context': 'https://schema.org', '@type': 'Article', headline: p.title, description: p.summary, datePublished: p.iso || undefined, author: { '@type': 'Organization', name: 'ROLUX STUDIOS' }, publisher: { '@type': 'Organization', name: 'ROLUX STUDIOS', logo: { '@type': 'ImageObject', url: D.siteUrl + 'assets/rolux-symbol.png' } }, mainEntityOfPage: D.siteUrl + 'journal/' + p.slug + '.html', image: D.siteUrl + 'assets/og-image.jpg' },
      body
    });
  };

  /* ---------- press kit page ---------- */
  const pressPage = D => {
    const P = D.press, fam = { serif: 'var(--serif)', sans: 'var(--sans)', mono: 'var(--mono)', display: 'var(--display)' };
    const N = P.notes || {}, NK = { About: 'about', Logos: 'logos', Colour: 'colour', Typography: 'type', 'Quick facts': 'facts', 'Using the brand': 'rules', 'Press contact': 'contact' };
    const sec = (h, inner) => `<div class="split reveal"><div class="split-head"><h2>${h}</h2>${N[NK[h]] ? `<p>${esc(N[NK[h]])}</p>` : ''}</div><div>${inner}</div></div>`;
    const bio = (label, text) => `<div class="bio"><small>${label}</small><p>${esc(text)}</p><button class="copy" type="button" data-copy="${esc(text)}">Copy text</button></div>`;
    return shell(D, {
      prefix: '', path: 'press.html',
      title: 'Press kit — ROLUX STUDIOS',
      description: 'Boilerplate, logos, colours and typefaces for writing about or sharing ROLUX STUDIOS.',
      body: `<section class="page-hero"><div class="wrap">${crumbs('', [{ label: 'Press kit' }])}<div class="kicker">Press &amp; brand kit</div><h1>The studio,<br><em>in brief.</em></h1><p class="lede">Everything you need to write about or share ROLUX STUDIOS accurately: boilerplate, logos, colours and typefaces.</p></div></section>
<div class="wrap case-blocks">
${sec('About', bio('Short · one line', P.short) + bio('Long · paragraph', P.long))}
${sec('Logos', `<div class="logo-grid">${P.logos.map(l => `<figure class="logo-tile"><div><img src="${esc(l.src)}" alt="ROLUX STUDIOS ${esc(l.name.toLowerCase())}" style="height:${l.h || 120}px"></div><figcaption><span>${esc(l.name)} · ${esc(l.format)}</span><span class="dl">${(l.files || [{ label: 'Download', href: l.download || l.src }]).map(f => `<a href="${esc(f.href)}" download>${esc(f.label)} ↓</a>`).join('')}</span></figcaption></figure>`).join('')}</div>`)}
${sec('Colour', `<div class="swatches">${P.colors.map(c => `<div class="swatch"><i style="background:${esc(c.hex)}"></i><div><b>${esc(c.name)}</b><code>${esc(c.hex)}</code>${c.note ? `<small>${esc(c.note)}</small>` : ''}<button class="copy" type="button" data-copy="${esc(c.hex)}">Copy hex</button></div></div>`).join('')}</div>`)}
${sec('Typography', `<div class="type-list">${P.type.map(t => `<div class="type-row"><b style="font-family:${fam[t.fam] || 'inherit'}">${esc(t.sample)}</b><span>${esc(t.name)} · ${esc(t.role)}</span></div>`).join('')}</div>`)}
${sec('Quick facts', `<dl class="facts">${P.facts.map(f => `<div><dt>${esc(f[0])}</dt><dd>${esc(f[1])}</dd></div>`).join('')}</dl>`)}
${sec('Using the brand', `<ul class="ticks">${P.rules.map(r => `<li>${esc(r)}</li>`).join('')}</ul>`)}
${sec('Press contact', `<p>For interviews, images or anything not covered here, write to us directly.</p><a class="btn" href="mailto:${esc(D.contact.email)}">${esc(D.contact.email)} <span>↗</span></a>`)}
</div>`
    });
  };

  /* ---------- v3 pieces ---------- */
  const carousel = (g, x) => `<div class="carousel" data-carousel><div class="car-track" tabindex="0" role="group" aria-roledescription="carousel" aria-label="Project screens">${g.map((s, i) => `<figure class="slide" role="group" aria-roledescription="slide" aria-label="${i + 1} of ${g.length}"><img src="${esc(px(x, s.src))}" width="674" height="1536"${i > 0 ? ' loading="lazy"' : ''} alt="${esc(s.alt)}">${s.caption ? `<figcaption>${esc(s.caption)}</figcaption>` : ''}</figure>`).join('')}</div><div class="car-ui"><div class="car-dots">${g.map((s, i) => `<button type="button" aria-label="Show screen ${i + 1}" aria-current="${i === 0}"></button>`).join('')}</div><div class="car-btns"><button class="car-prev" type="button" aria-label="Previous screen">←</button><button class="car-next" type="button" aria-label="Next screen">→</button></div></div></div>`;

  const testimonials = D => {
    const t = (D.testimonials || []).filter(q => q && q.quote);
    if (!t.length) return '';
    return `<section class="quotes${t.length > 1 ? ' multi' : ''}" id="quotes" aria-label="What clients say"><div class="wrap"><div class="quotes-grid">${t.map(q => `<figure class="quote reveal"><blockquote><p>${esc(q.quote)}</p></blockquote><figcaption><b>${esc(q.name)}</b>${q.role ? ' · ' + esc(q.role) : ''}</figcaption></figure>`).join('')}</div></div></section>`;
  };

  const wafab = D => `<a class="wa-fab" href="https://wa.me/${esc(D.contact.whatsapp)}?text=${encodeURIComponent('Hello ROLUX STUDIOS, I’d like to discuss a project.')}" target="_blank" rel="noopener noreferrer" aria-label="Chat with ROLUX STUDIOS on WhatsApp"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z"/></svg></a>`;

  const privacyPage = D => shell(D, {
    prefix: '', path: 'privacy.html',
    title: 'Privacy — ROLUX STUDIOS',
    description: 'How ROLUX STUDIOS handles information when you visit this website or contact the studio.',
    body: `<section class="page-hero"><div class="wrap">${crumbs('', [{ label: 'Privacy' }])}<div class="kicker">Studio information</div><h1>Privacy, <em>plainly.</em></h1><p class="lede">A straightforward explanation of what happens when you visit this website or contact ROLUX STUDIOS.</p><p class="post-meta">Last updated · 8 December 2026</p></div></section>
<section class="wrap art-layout" style="grid-template-columns:minmax(0,760px);justify-content:center"><article class="art-body">
<h2>1. Information you choose to share</h2><p>When you contact ROLUX STUDIOS by email or WhatsApp, the information you include—such as your name, contact details and project description—is shared with the studio so we can respond to your enquiry.</p>
<h2>2. Project brief on this website</h2><p>The project brief form currently prepares a message for you to send by email or WhatsApp. It does not submit your brief to a ROLUX STUDIOS server. Your information is shared only if you choose to send the prepared message through the selected service.</p>
<h2>3. Theme preference</h2><p>If you switch between light and dark appearance, this website stores that preference in your browser's local storage so it can be remembered on your next visit. This preference remains on your device and is not sent to the studio.</p>
<h2>4. Hosting and third-party services</h2><p>This website is published using GitHub Pages. The hosting provider may process technical information as part of delivering and securing the website. If you follow an email or WhatsApp link, that service handles your interaction under its own privacy terms.</p>
<h2>5. Analytics and advertising</h2><p>No advertising or analytics tracking is currently enabled in the website source supplied for this release.</p>
<h2>6. How information is used</h2><p>Information you send directly to the studio is used to respond to your enquiry, discuss a potential project and provide relevant follow-up. ROLUX STUDIOS does not sell your enquiry details.</p>
<h2>7. Your choices</h2><p>You can choose what information to include in a message. You can also clear the saved theme preference through your browser's site-data settings. To ask about information you have sent to the studio, contact us using the details below.</p>
<h2>8. Contact</h2><p>For privacy questions, contact <a href="mailto:roluxstudios735@gmail.com">roluxstudios735@gmail.com</a> or WhatsApp <a href="https://wa.me/254710641256">+254 710 641 256</a>.</p>
<p class="post-meta">This notice describes the current website implementation. It should be reviewed if the site adds analytics, advertising, server-side forms, accounts or other data-processing features.</p>
</article></section>`
  });

  const notFoundPage = D => {
    const x = D.siteUrl;
    return shell(D, {
      prefix: x, path: '404.html', noindex: true,
      title: 'Page not found — ROLUX STUDIOS',
      description: 'This page could not be found.',
      body: `<section class="page-hero nf"><div class="wrap"><div class="kicker">Error 404</div><h1>This page<br><em>wandered off.</em></h1><p class="lede">The link may be old or mistyped. Here are a few good places to go instead.</p><div class="actions"><a class="btn" href="${x}index.html">Back to home <span>→</span></a><a class="btn outline" href="${x}index.html#work">See selected work</a><a class="btn outline" href="${x}journal.html">Read the journal</a></div></div></section>`
    });
  };

  return { esc, projects, more, filters, avail, services, steps, journalCards, faq, faqLd, briefTypes, options, casePage, journalPage, articlePage, pressPage, privacyPage, testimonials, wafab, notFoundPage, readMin };
});
