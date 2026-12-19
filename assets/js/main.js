/* Woodmoon Enterprises: shared site script (header, footer, language, WhatsApp, page tools) */
{
const S = window.SITE, I = window.I18N;
const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
const store = { get(k){ try { return localStorage.getItem(k) } catch(e){ return null } }, set(k,v){ try { localStorage.setItem(k,v) } catch(e){} } };
let lang = store.get('lang') === 'si' ? 'si' : 'en';
const page = document.body.dataset.page || 'home';

function t(key, vars = {}) {
  let s = (I[lang] && I[lang][key]) ?? I.en[key] ?? key;
  const all = { years: S.years, phone: S.phoneDisplay, email: S.email, yearNow: new Date().getFullYear(), areas: S.deliveryAreas[lang].join(', '), ...vars };
  return s.replace(/\{(\w+)\}/g, (m, k) => all[k] ?? m);
}
const esc = s => String(s).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const waLink = text => `https://wa.me/${S.whatsapp}?text=${encodeURIComponent(text)}`;

const ICON = {
  phone:'<path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1.9.4 1.8.7 2.7a2 2 0 0 1-.5 2.1L8 9.8a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.8.6 2.7.7a2 2 0 0 1 1.7 2z"/>',
  mail:'<rect x="2" y="4" width="20" height="16" rx="2"/><path d="M22 6l-10 7L2 6"/>',
  pin:'<path d="M12 22s8-6.6 8-13a8 8 0 0 0-16 0c0 6.4 8 13 8 13z"/><circle cx="12" cy="9" r="3"/>',
  clock:'<circle cx="12" cy="12" r="10"/><path d="M12 6v6l4 2"/>',
  menu:'<path d="M4 7h16M4 12h16M4 17h16"/>',
  close:'<path d="M6 6l12 12M18 6L6 18"/>',
  left:'<path d="M15 18l-6-6 6-6"/>', right:'<path d="M9 18l6-6-6-6"/>',
  play:'<circle cx="12" cy="12" r="10"/><path d="M10 8l6 4-6 4z" fill="currentColor"/>',
  user:'<circle cx="12" cy="8" r="4"/><path d="M4 21a8 8 0 0 1 16 0"/>',
  star:'<path d="M12 2l3 6.9 7.5.6-5.7 5 1.7 7.4L12 18l-6.5 3.9 1.7-7.4-5.7-5 7.5-.6z" fill="currentColor"/>',
  fb:'<path d="M14 9h3V5h-3a4 4 0 0 0-4 4v3H7v4h3v7h4v-7h3l1-4h-4V9.5a.5.5 0 0 1 .5-.5z"/>',
  yt:'<rect x="2" y="5" width="20" height="14" rx="4"/><path d="M10 9l5 3-5 3z" fill="currentColor"/>',
  tt:'<path d="M15 3c.4 2.6 2.1 4.3 5 4.6v3.3a8 8 0 0 1-5-1.7V16a6 6 0 1 1-6-6v3.3A2.7 2.7 0 1 0 12 16V3z"/>'
};
const svg = (n, extra='') => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" ${extra}>${ICON[n]}</svg>`;
const WA_SVG = '<svg viewBox="0 0 32 32" aria-hidden="true"><path fill="currentColor" d="M16 3a13 13 0 0 0-11.2 19.6L3 29l6.6-1.7A13 13 0 1 0 16 3zm0 23.7a10.7 10.7 0 0 1-5.5-1.5l-.4-.2-3.9 1 1-3.8-.2-.4A10.7 10.7 0 1 1 16 26.7zm5.9-8c-.3-.2-1.9-1-2.2-1s-.5-.2-.7.2-.8 1-1 1.2-.4.2-.7 0a8.8 8.8 0 0 1-4.4-3.8c-.3-.6.3-.5.9-1.7.1-.2 0-.4 0-.6l-1-2.4c-.3-.6-.5-.5-.7-.5h-.6a1.2 1.2 0 0 0-.9.4 3.6 3.6 0 0 0-1.1 2.7 6.3 6.3 0 0 0 1.3 3.3 14.4 14.4 0 0 0 5.5 4.9c2 .9 2.9 1 3.9.8a3.3 3.3 0 0 0 2.2-1.5 2.7 2.7 0 0 0 .2-1.5c-.1-.2-.3-.3-.6-.4z"/></svg>';
const LOGO = '<span class="logo-mark"><img src="assets/img/woodmoon-logo-earthy-on-light-emblem.svg" alt="" width="75" height="66"></span>';

const NAV = [['home','index.html'],['products','products.html'],['services','services.html'],['guide','guide.html'],['gallery','gallery.html'],['about','about.html'],['contact','contact.html']];
const logoHTML = () => `<a class="logo" href="index.html">${LOGO}<span><b data-i18n="brand.name"></b><small data-i18n="brand.tag"></small></span></a>`;

function buildHeader() {
  const h = $('#site-header'); if (!h) return;
  h.className = 'site-header';
  h.innerHTML = `<div class="wrap nav">${logoHTML()}
    <ul class="menu-links" id="menu-links">${NAV.map(([k,u]) => `<li><a href="${u}" data-i18n="nav.${k}" ${k===page?'aria-current="page"':''}></a></li>`).join('')}
      <li class="m-quote"><a class="btn amber" href="contact.html#quote" data-i18n="nav.quote"></a></li></ul>
    <a class="btn amber sm quote-btn" href="contact.html#quote" data-i18n="nav.quote"></a>
    <button class="lang" type="button" data-i18n="lang.switch" data-i18n-aria="lang.label"></button>
    <button class="burger" type="button" aria-expanded="false" aria-controls="menu-links" data-i18n-aria="nav.menu">${svg('menu')}</button></div>`;
  const b = $('.burger', h);
  b.addEventListener('click', () => { const o = h.classList.toggle('open'); b.setAttribute('aria-expanded', o); b.innerHTML = svg(o ? 'close' : 'menu'); document.body.style.overflow = o ? 'hidden' : ''; });
  const shut = () => { h.classList.remove('open'); b.setAttribute('aria-expanded', false); b.innerHTML = svg('menu'); document.body.style.overflow = ''; };
  addEventListener('keydown', e => { if (e.key === 'Escape') shut() });
  const fit = () => { const n = $('.nav', h); h.classList.remove('compact'); if (n.scrollWidth > n.clientWidth + 1 || innerWidth < 900) h.classList.add('compact'); else shut(); };
  addEventListener('resize', fit); document.addEventListener('langchange', fit);
  if (document.fonts) document.fonts.ready.then(fit);
  $$('.menu-links a', h).forEach(a => a.addEventListener('click', shut));
  $('.lang', h).addEventListener('click', () => { lang = lang === 'en' ? 'si' : 'en'; store.set('lang', lang); apply(); });
  const onScroll = () => h.classList.toggle('scrolled', scrollY > 10);
  addEventListener('scroll', onScroll, { passive: true }); onScroll();
}

function buildFooter() {
  const f = $('#site-footer'); if (!f) return;
  f.className = 'site-footer';
  const soc = [['facebook','fb','Facebook'],['youtube','yt','YouTube'],['tiktok','tt','TikTok']].filter(([k]) => S.social[k]);
  f.innerHTML = `<div class="wrap"><div class="cols">
    <div><a class="foot-logo" href="index.html"><img src="assets/img/woodmoon-logo-earthy-on-dark.svg" alt="Woodmoon Enterprises logo" width="932" height="397" loading="lazy"></a><p data-i18n="foot.tag"></p>
      <div class="socials" aria-label="Social media">${soc.map(([k,i,n]) => `<a href="${esc(S.social[k])}" target="_blank" rel="noopener" aria-label="${n}">${svg(i)}</a>`).join('')}</div></div>
    <div><h4 data-i18n="foot.links"></h4><ul>${NAV.map(([k,u]) => `<li><a href="${u}" data-i18n="nav.${k}"></a></li>`).join('')}</ul></div>
    <div><h4 data-i18n="foot.contact"></h4><ul>
      <li><span data-i18n="addr"></span></li>
      <li><a data-tel href="#">${esc(S.phoneDisplay)}</a></li>
      <li><a data-wa="wa.default" href="#" target="_blank" rel="noopener">WhatsApp: ${esc(S.phoneDisplay)}</a></li>
      <li><a href="mailto:${esc(S.email)}">${esc(S.email)}</a></li></ul></div>
    <div><h4 data-i18n="foot.hours"></h4><ul><li data-i18n="hours.week"></li><li data-i18n="hours.sun"></li></ul></div>
  </div><div class="legal"><span data-i18n="foot.rights"></span><span data-i18n="foot.photos"></span></div></div>`;
  const wa = document.createElement('a');
  wa.className = 'wa-float'; wa.dataset.wa = 'wa.default'; wa.target = '_blank'; wa.rel = 'noopener'; wa.dataset.i18nAria = 'wa.float'; wa.innerHTML = WA_SVG;
  document.body.appendChild(wa);
}

function apply() {
  document.documentElement.lang = lang;
  $$('[data-i18n]').forEach(el => { el.textContent = t(el.dataset.i18n) });
  $$('[data-i18n-ph]').forEach(el => { el.placeholder = t(el.dataset.i18nPh) });
  $$('[data-i18n-alt]').forEach(el => { el.alt = t(el.dataset.i18nAlt) });
  $$('[data-i18n-aria]').forEach(el => { el.setAttribute('aria-label', t(el.dataset.i18nAria)) });
  $$('[data-wa]').forEach(el => { el.href = waLink(t(el.dataset.wa)) });
  $$('[data-wa-timber]').forEach(el => { el.href = waLink(t('wa.price', { timber: t(el.dataset.waTimber) })) });
  $$('[data-tel]').forEach(el => { el.href = 'tel:' + S.phoneLink });
  $$('[data-areas]').forEach(el => { el.innerHTML = S.deliveryAreas[lang].map(a => `<span>${esc(a)}</span>`).join('') });
  document.title = t(`meta.${page}.title`);
  const md = $('meta[name=description]'); if (md) md.content = t(`meta.${page}.desc`);
  document.dispatchEvent(new CustomEvent('langchange'));
}

/* ---------- page tools ---------- */
function calculator() {
  const f = $('#calc'); if (!f) return;
  const v = id => Math.max(0, parseFloat($('#' + id).value) || 0);
  const fmt = n => (Math.round(n * 100) / 100).toLocaleString('en-US', { maximumFractionDigits: 2 });
  const run = () => {
    const each = v('c-len') * v('c-wid') * v('c-thk') / 144, total = each * v('c-qty');
    $('#c-total').textContent = fmt(total);
    $('#c-each').textContent = t('calc.per', { each: fmt(each) });
    $('#c-send').href = waLink(t('wa.calc', { len: v('c-len'), wid: v('c-wid'), thk: v('c-thk'), qty: v('c-qty'), cft: fmt(total) }));
  };
  f.addEventListener('input', run); f.addEventListener('submit', e => e.preventDefault());
  document.addEventListener('langchange', run); run();
}

function quoteForm() {
  const f = $('#quote-form'); if (!f) return;
  const box = $('#quote-done'); let last = null;
  const read = () => {
    const g = id => $('#' + id).value.trim(), sel = $('#q-timber');
    return { name: g('q-name'), phone: g('q-phone'), timber: sel.value ? sel.selectedOptions[0].textContent : '-', size: g('q-size') || '-', qty: g('q-qty') || '-',
      services: $$('input[name=service]:checked', f).map(c => c.parentElement.textContent.trim()).join(', ') || '-', loc: g('q-loc') || '-', msg: g('q-msg') || '-' };
  };
  const show = () => {
    if (!last) return;
    $('#q-thanks-t').textContent = t('form.thanks.t', { name: last.name });
    $('#q-thanks-d').textContent = t('form.thanks.d');
    $('#q-wa').href = waLink(t('wa.form', last));
  };
  f.addEventListener('submit', e => {
    e.preventDefault();
    const d = read();
    if (!d.name || !d.phone) { $('#q-err').hidden = false; $('#q-err').textContent = t('form.req'); return; }
    $('#q-err').hidden = true; last = d; show();
    f.hidden = true; box.hidden = false; box.scrollIntoView({ behavior: 'smooth', block: 'center' });
  });
  $('#q-new').addEventListener('click', () => { f.reset(); last = null; box.hidden = true; f.hidden = false; });
  document.addEventListener('langchange', show);
}

function gallery() {
  const g = $('#gallery'); if (!g) return;
  const btns = $$('.filters button'), items = $$('button', g), lb = $('#lightbox'), img = $('img', lb);
  let cur = 0;
  btns.forEach(b => b.addEventListener('click', () => {
    btns.forEach(x => x.setAttribute('aria-pressed', x === b));
    items.forEach(it => { it.hidden = b.dataset.f !== 'all' && it.dataset.cat !== b.dataset.f });
  }));
  const vis = () => items.filter(i => !i.hidden);
  const open = i => { cur = i; const it = vis()[i]; img.src = it.querySelector('img').src; img.alt = it.querySelector('img').alt; lb.classList.add('open'); document.body.style.overflow = 'hidden'; $('.lb-close', lb).focus(); };
  const close = () => { lb.classList.remove('open'); document.body.style.overflow = ''; };
  const step = d => { const v = vis(); open((cur + d + v.length) % v.length); };
  items.forEach(it => it.addEventListener('click', () => open(vis().indexOf(it))));
  $('.lb-close', lb).addEventListener('click', close);
  $('.lb-prev', lb).addEventListener('click', () => step(-1));
  $('.lb-next', lb).addEventListener('click', () => step(1));
  lb.addEventListener('click', e => { if (e.target === lb) close() });
  addEventListener('keydown', e => { if (!lb.classList.contains('open')) return; if (e.key === 'Escape') close(); if (e.key === 'ArrowLeft') step(-1); if (e.key === 'ArrowRight') step(1); });
  const vids = $('#videos');
  if (vids) vids.innerHTML = S.videos.map(id => id
    ? `<div class="video"><iframe src="https://www.youtube-nocookie.com/embed/${encodeURIComponent(id)}" title="Video" loading="lazy" allowfullscreen></iframe></div>`
    : `<div class="video">${svg('play')}<span data-i18n="gal.video.soon"></span></div>`).join('');
}

function extras() {
  const team = $('#team');
  if (team) team.innerHTML = S.team.map(m => `<article class="card"><div class="ph pic">${m.photo ? `<img src="${esc(m.photo)}" alt="${esc(m.name)}" loading="lazy">` : `${svg('user')}<span data-i18n="team.photo"></span>`}</div>
    <div class="in">${m.name ? `<h3>${esc(m.name)}</h3>` : ''}<p data-i18n="${esc(m.role)}"></p></div></article>`).join('');
  const rn = $('#rev-note'); if (rn) rn.hidden = !S.sampleReviews;
  const map = $('#map'); if (map) map.src = 'https://www.google.com/maps?q=' + encodeURIComponent(S.mapQuery) + '&output=embed';
  const ml = $('#map-link'); if (ml) ml.href = 'https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent(S.mapQuery);
  $$('[data-cfg]').forEach(el => { el.textContent = S[el.dataset.cfg] });
  $$('[data-mail]').forEach(el => { el.href = 'mailto:' + S.email });
  $$('.stars').forEach(el => { el.innerHTML = svg('star').repeat(5) });
  /* label table cells for phones */
  $$('table.stack').forEach(tb => { const hs = $$('thead th', tb); $$('tbody tr', tb).forEach(r => [...r.cells].forEach((c, i) => c.dataset.l = hs[i]?.textContent || '')); });
  document.addEventListener('langchange', () => $$('table.stack').forEach(tb => { const hs = $$('thead th', tb); $$('tbody tr', tb).forEach(r => [...r.cells].forEach((c, i) => c.dataset.l = hs[i]?.textContent || '')); }));
}

function reveal() {
  const els = $$('.reveal');
  if (!('IntersectionObserver' in window)) { els.forEach(e => e.classList.add('in')); return; }
  const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } }), { threshold: .12 });
  els.forEach((e, i) => { e.style.transitionDelay = (i % 4) * 90 + 'ms'; io.observe(e); });
  setTimeout(() => els.forEach(e => { if (e.getBoundingClientRect().top < innerHeight) e.classList.add('in') }), 1500);
}

buildHeader(); buildFooter(); extras(); calculator(); quoteForm(); gallery(); apply(); reveal();
}

/* count-up stats (final values live in the HTML) */
(function () {
  const els = document.querySelectorAll('[data-count-group]');
  if (!els.length || !('IntersectionObserver' in window)) return;
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const run = (el, dur, delay) => {
    const to = parseFloat(el.dataset.count);
    if (reduce) { el.textContent = to; return; }
    el.textContent = '0';
    setTimeout(() => {
      const t0 = performance.now();
      requestAnimationFrame(function f(now) {
        const t = Math.min(1, (now - t0) / dur);
        el.textContent = Math.round(to * (1 - Math.pow(1 - t, 3)));
        if (t < 1) requestAnimationFrame(f);
      });
    }, delay);
  };
  const io = new IntersectionObserver(es => es.forEach(e => {
    if (!e.isIntersecting) return; io.unobserve(e.target);
    e.target.querySelectorAll('[data-count]').forEach((el, i) => run(el, 1500 + i * 80, 600 + i * 90));
  }), { threshold: .25 });
  els.forEach(el => io.observe(el));
})();
