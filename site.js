/* ==========================================================================
   Home + New In tabs (content comes from content.js) and the tab router.
   ========================================================================== */
(() => {
  'use strict';

  const SITE = window.SITE || {};
  const NEW_IN = Array.isArray(window.NEW_IN) ? window.NEW_IN : [];
  const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const NEEDLE = '<svg viewBox="0 0 48 48" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="24" cy="26" r="16" stroke-width="1.6"/><path d="M18 33V19l12 14V19" stroke-width="1.8" stroke-dasharray="2.4 2"/></svg>';

  /* A photo tile that falls back to a "coming soon" placeholder until the file exists. */
  const photo = (src, alt, cls = '') => `
    <figure class="pg-photo ${cls}">
      ${src ? `<img src="${esc(src)}" alt="${esc(alt)}" loading="lazy" decoding="async">` : ''}
      <span class="pg-photo-empty">${NEEDLE}<span>Photo coming soon</span></span>
    </figure>`;

  function wirePhotos(root) {
    root.querySelectorAll('.pg-photo').forEach((fig) => {
      const img = fig.querySelector('img');
      if (!img) { fig.classList.add('is-missing'); return; }
      const ok = () => fig.classList.add('is-loaded');
      const bad = () => fig.classList.add('is-missing');
      if (img.complete) (img.naturalWidth ? ok : bad)();
      img.addEventListener('load', ok);
      img.addEventListener('error', bad);
    });
  }

  /* ---------- Home ---------- */
  /* Google Calendar appointment schedule: a booking-page link, and (when it is the long
     calendar.google.com/…/appointments/… address) an embeddable version of the same page. */
  function bookingInfo(c) {
    let url;
    try { url = new URL(String(c.booking || '').trim()); } catch (_) { return { link: '', embed: '' }; }
    if (url.protocol !== 'https:') return { link: '', embed: '' };
    const link = url.href;
    let embed = '';
    if (url.hostname === 'calendar.google.com' && url.pathname.startsWith('/calendar/appointments/')) {
      url.searchParams.set('gv', 'true');
      embed = url.href;
    }
    return { link, embed };
  }

  function contactButtons(c) {
    const digits = (s) => String(s || '').replace(/[^\d+]/g, '');
    const booking = bookingInfo(c);
    const items = [
      { key: 'booking', label: 'Book online', href: booking.link, detail: 'Pick a day and time',
        icon: '<rect x="3" y="5" width="18" height="16" rx="1.5"/><path d="M3 10h18M8 3v4M16 3v4M8 14h3v3H8z"/>' },
      { key: 'phone', label: 'Call us', href: c.phone && `tel:${digits(c.phone)}`, detail: c.phone,
        icon: '<path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2"/>' },
      { key: 'whatsapp', label: 'WhatsApp', detail: c.whatsapp && `+${digits(c.whatsapp).replace(/^\+/, '')}`,
        href: c.whatsapp && `https://wa.me/${digits(c.whatsapp).replace(/^\+/, '')}?text=${encodeURIComponent('Hello! I would like to book a fitting.')}`,
        icon: '<path d="M4 20l1.3-4A8 8 0 1 1 8 18.7L4 20z"/><path d="M9 9.5c.3 1.8 2.7 4.2 4.5 4.5l1-1 1.8.8-.3 1.4c-3 .3-7.5-4.2-7.2-7.2l1.4-.3.8 1.8-1 1z"/>' },
      { key: 'email', label: 'Email', href: c.email && `mailto:${c.email}?subject=${encodeURIComponent('Booking request')}`, detail: c.email,
        icon: '<rect x="3" y="5" width="18" height="14" rx="1"/><path d="M3 7l9 6 9-6"/>' },
    ];
    return items.map((b) => {
      const svg = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${b.icon}</svg>`;
      if (!b.href) {
        return `<span class="pg-book-btn is-off" aria-disabled="true">${svg}<span><strong>${b.label}</strong><small>Coming soon</small></span></span>`;
      }
      const ext = b.key === 'whatsapp' || b.key === 'booking' ? ' target="_blank" rel="noopener noreferrer"' : '';
      const cls = b.key === 'booking' ? 'pg-book-btn pg-book-btn--main' : 'pg-book-btn';
      return `<a class="${cls}" href="${esc(b.href)}"${ext}>${svg}<span><strong>${b.label}</strong><small>${esc(b.detail)}</small></span></a>`;
    }).join('');
  }

  /* "Request a quote": WhatsApp if set, otherwise email, otherwise the booking section. */
  function quoteLink(c, service) {
    const wa = String(c.whatsapp || '').replace(/[^\d]/g, '');
    if (wa) return { href: `https://wa.me/${wa}?text=${encodeURIComponent(`Hello! I would like a quote for: ${service}`)}`, ext: true };
    if (c.email) return { href: `mailto:${c.email}?subject=${encodeURIComponent(`Quote request: ${service}`)}`, ext: false };
    return { href: '#book', ext: false };
  }

  function serviceGroupsHTML(groups, c) {
    if (!groups.length) return '';
    const tabs = groups.map((g, i) => `
      <button type="button" class="pg-seg-btn" role="tab" id="tab-${esc(g.id)}" aria-controls="${esc(g.id)}"
        aria-selected="${i === 0}" tabindex="${i === 0 ? 0 : -1}" data-svc-tab="${esc(g.id)}">
        ${esc(g.label)} <span class="pg-seg-count">${(g.items || []).length}</span>
      </button>`).join('');
    const panels = groups.map((g, i) => `
      <div class="pg-svc-panel" role="tabpanel" id="${esc(g.id)}" aria-labelledby="tab-${esc(g.id)}" data-svc-panel="${esc(g.id)}"${i ? ' hidden' : ''}>
        <p class="pg-text pg-svc-intro">${esc(g.intro)}</p>
        <div class="pg-services">
          ${(g.items || []).map((s, k) => {
            const q = quoteLink(c, s.title);
            return `
            <article class="pg-service">
              ${photo(s.photo, s.title)}
              <div class="pg-service-body">
                <p class="pg-num">${String(k + 1).padStart(2, '0')}</p>
                <h3 class="pg-h3">${esc(s.title)}</h3>
                <p class="pg-text">${esc(s.text)}</p>
                <a class="pg-quote" href="${esc(q.href)}"${q.ext ? ' target="_blank" rel="noopener noreferrer"' : ''}>Request a quote<span class="pg-sr"> for ${esc(s.title)}</span></a>
              </div>
            </article>`;
          }).join('')}
        </div>
      </div>`).join('');
    return `
      <div class="pg-seg" role="tablist" aria-label="Service type" data-active="${esc(groups[0].id)}">
        <span class="pg-seg-thumb" aria-hidden="true"></span>${tabs}
      </div>
      ${panels}`;
  }

  function wireServiceTabs(root) {
    const seg = root.querySelector('.pg-seg');
    if (!seg) return;
    const tabs = [...seg.querySelectorAll('[data-svc-tab]')];
    const select = (id, focus) => {
      seg.dataset.active = id;
      seg.style.setProperty('--pg-seg-i', Math.max(0, tabs.findIndex((t) => t.dataset.svcTab === id)));
      tabs.forEach((t) => {
        const on = t.dataset.svcTab === id;
        t.setAttribute('aria-selected', on);
        t.tabIndex = on ? 0 : -1;
        if (on && focus) t.focus();
      });
      root.querySelectorAll('[data-svc-panel]').forEach((p) => { p.hidden = p.dataset.svcPanel !== id; });
    };
    seg.style.setProperty('--pg-seg-n', tabs.length);
    tabs.forEach((t, i) => {
      t.addEventListener('click', () => select(t.dataset.svcTab));
      t.addEventListener('keydown', (e) => {
        if (e.key !== 'ArrowRight' && e.key !== 'ArrowLeft') return;
        e.preventDefault();
        const n = tabs[(i + (e.key === 'ArrowRight' ? 1 : tabs.length - 1)) % tabs.length];
        select(n.dataset.svcTab, true);
      });
    });
    // #alterations / #embroidery in the address opens that group.
    const fromHash = () => {
      const h = decodeURIComponent(location.hash.slice(1));
      if (tabs.some((t) => t.dataset.svcTab === h)) select(h);
    };
    window.addEventListener('hashchange', fromHash);
    fromHash();
  }

  /* Home card for Nunu Habesha Fashions and Jewelry: a row of model cut-outs. */
  function fashionTeaser(f) {
    if (!f || !f.title) return '';
    const models = (f.models || []).map((src) => `<img src="${esc(src)}" alt="" loading="lazy" decoding="async">`).join('');
    return `
      <a class="pg-teaser pg-teaser--fashion" href="${esc(f.link || '#looks')}">
        <span class="pg-models" aria-hidden="true">${models}</span>
        <span class="pg-teaser-body">
          <span class="pg-h3">${esc(f.title)}</span>
          <span class="pg-text">${esc(f.text)}</span>
          <span class="pg-teaser-more">${esc(f.more || 'Try the look')} →</span>
        </span>
      </a>`;
  }

  function renderHome(el) {
    const h = SITE.hero || {};
    const c = SITE.contact || {};
    const groups = SITE.serviceGroups || [];   // Home shows one teaser card per group
    const gallery = SITE.gallery || [];
    const booking = bookingInfo(c);
    const missing = [
      ...(booking.link ? [] : ['online booking link']),
      ...['phone', 'whatsapp', 'email'].filter((k) => !c[k]),
    ];
    el.innerHTML = `
      <section class="pg-hero">
        <div class="pg-hero-copy">
          <p class="pg-eyebrow">${esc(h.eyebrow)}</p>
          <h1 class="pg-h1">${h.title || ''}</h1>
          <p class="pg-lead">${esc(h.text)}</p>
          <div class="pg-actions">
            <a class="pg-btn" href="#book">Book a fitting</a>
            <a class="pg-btn pg-btn--ghost" href="#services">Our services</a>
          </div>
        </div>
        ${photo(h.photo, 'Inside the Nunu studio', 'pg-hero-photo')}
      </section>

      <section class="pg-section" aria-labelledby="what-title">
        <div class="pg-section-head">
          <p class="pg-eyebrow">What we do</p>
          <h2 class="pg-h2" id="what-title">Our services</h2>
        </div>
        <div class="pg-teasers">
          ${groups.map((g) => `
            <a class="pg-teaser" href="#${esc(g.id)}">
              ${photo((g.items || [])[0] && g.items[0].photo, g.label)}
              <span class="pg-teaser-body">
                <span class="pg-h3">${esc(g.label)}</span>
                <span class="pg-text">${esc(g.intro)}</span>
                <span class="pg-teaser-more">See all ${(g.items || []).length} ${esc(g.label.toLowerCase().replace(/s$/, ''))} services →</span>
              </span>
            </a>`).join('')}
          ${newBrandTeaser(SITE.newBrand)}
          ${fashionTeaser(SITE.fashion)}
        </div>
      </section>

      <section class="pg-section" id="work" aria-labelledby="work-title">
        <div class="pg-section-head">
          <p class="pg-eyebrow">Alterations &amp; embroidery</p>
          <h2 class="pg-h2" id="work-title">Our work</h2>
        </div>
        <div class="pg-gallery">
          ${gallery.map((g) => `<div class="pg-gallery-item">${photo(g.photo, g.caption)}<p class="pg-caption">${esc(g.caption)}</p></div>`).join('')}
        </div>
      </section>

      <section class="pg-book" id="book" aria-labelledby="book-title">
        <div class="pg-book-copy">
          <p class="pg-eyebrow pg-eyebrow--light">Book</p>
          <h2 class="pg-h2" id="book-title">Book a fitting</h2>
          <p class="pg-lead">Tell us what you need altered, repaired or embroidered and we will find a time that suits you.</p>
          <dl class="pg-book-info">
            <div><dt>Visit</dt><dd>${c.address ? esc(c.address) : 'Address coming soon'}</dd></div>
            <div><dt>Hours</dt><dd>${c.hours ? esc(c.hours) : 'Opening hours coming soon'}</dd></div>
          </dl>
        </div>
        <div class="pg-book-actions">
          ${contactButtons(c)}
          ${missing.length ? `<p class="pg-owner-note">Owner: add your ${missing.join(', ')} in content.js to switch ${missing.length > 1 ? 'these buttons' : 'this button'} on.</p>` : ''}
        </div>
        ${booking.embed ? `
        <div class="pg-book-embed">
          <iframe src="${esc(booking.embed)}" title="Book an appointment with Nunu" loading="lazy"></iframe>
        </div>` : ''}
      </section>`;
    wirePhotos(el);
  }

  /* ---------- Services tab ---------- */
  function renderServices(el) {
    const c = SITE.contact || {};
    el.innerHTML = `
      <section class="pg-section" aria-labelledby="services-title">
        <div class="pg-section-head">
          <p class="pg-eyebrow">What we do</p>
          <h1 class="pg-h2" id="services-title">Services</h1>
        </div>
        ${serviceGroupsHTML(SITE.serviceGroups || [], c)}
      </section>`;
    wirePhotos(el);
    wireServiceTabs(el);
  }

  /* ---------- New In ---------- */
  /* ---------- New Brand Clothes for Men and Women ---------- */
  function renderNewIn(el) {
    const nb = SITE.newBrand || {};
    const fmt = new Intl.DateTimeFormat('en-GB', { day: 'numeric', month: 'short', year: 'numeric' });
    const withDate = (p) => {
      // Read YYYY-MM-DD as a local calendar day (Date.parse would use UTC and can show the day before).
      const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(String(p.date || '').trim());
      return { ...p, when: m ? new Date(+m[1], +m[2] - 1, +m[3]).getTime() : 0 };
    };
    const sides = [
      { id: 'new-men', key: 'men', label: 'Men' },
      { id: 'new-women', key: 'women', label: 'Women' },
    ].map((s) => ({
      ...s,
      items: NEW_IN.filter((p) => p && p.name && String(p.for || '').toLowerCase() === s.key)
        .map(withDate).sort((a, b) => b.when - a.when),
    }));
    const tabs = sides.map((s, i) => `
      <button type="button" class="pg-seg-btn" role="tab" id="tab-${s.id}" aria-controls="${s.id}"
        aria-selected="${i === 0}" tabindex="${i === 0 ? 0 : -1}" data-svc-tab="${s.id}">
        ${s.label} <span class="pg-seg-count">${s.items.length}</span>
      </button>`).join('');
    const panels = sides.map((s, i) => `
      <div class="pg-svc-panel" role="tabpanel" id="${s.id}" aria-labelledby="tab-${s.id}" data-svc-panel="${s.id}"${i ? ' hidden' : ''}>
        ${s.items.length ? `<div class="pg-products">
          ${s.items.map((p) => `
            <article class="pg-product">
              ${photo(p.photo, p.name, 'pg-product-photo')}
              ${p.tag ? `<span class="pg-tag">${esc(p.tag)}</span>` : ''}
              <h2 class="pg-h3">${esc(p.name)}</h2>
              <p class="pg-text">${esc(p.description)}</p>
              ${p.when ? `<p class="pg-date">Added ${fmt.format(p.when)}</p>` : ''}
            </article>`).join('')}
        </div>` : `<p class="pg-empty">New ${s.label.toLowerCase()}’s clothes are on their way. Check back soon.</p>`}
      </div>`).join('');
    el.innerHTML = `
      <section class="pg-section pg-newin">
        <div class="pg-section-head pg-section-head--row">
          <div>
            <p class="pg-eyebrow">Just launched</p>
            <h1 class="pg-h2">${esc(nb.title || 'New Brand Clothes for Men and Women')}</h1>
          </div>
          <p class="pg-text pg-newin-sub">${esc(nb.text || '')}</p>
        </div>
        <div class="pg-seg" role="tablist" aria-label="New clothes for" data-active="new-men">
          <span class="pg-seg-thumb" aria-hidden="true"></span>${tabs}
        </div>
        ${panels}
      </section>`;
    wirePhotos(el);
    wireServiceTabs(el);
  }

  /* ---------- Under the Habesha runway: Clothes & Designs / Jewelry ---------- */
  function renderHabesha(el) {
    const H = window.HABESHA || {};
    const groups = (H.groups || []).filter((g) => g && g.id);
    if (!groups.length) return;
    const tabs = groups.map((g, i) => `
      <button type="button" class="pg-seg-btn" role="tab" id="tab-${esc(g.id)}" aria-controls="${esc(g.id)}"
        aria-selected="${i === 0}" tabindex="${i === 0 ? 0 : -1}" data-svc-tab="${esc(g.id)}">
        <span class="pg-seg-long">${esc(g.label)}</span><span class="pg-seg-short" aria-hidden="true">${esc(g.short || g.label)}</span>
        <span class="pg-seg-count">${(g.items || []).length}</span>
      </button>`).join('');
    const panels = groups.map((g, i) => `
      <div class="pg-svc-panel" role="tabpanel" id="${esc(g.id)}" aria-labelledby="tab-${esc(g.id)}" data-svc-panel="${esc(g.id)}"${i ? ' hidden' : ''}>
        ${(g.items || []).length ? `<div class="pg-products">
          ${g.items.map((p) => `
            <article class="pg-product">
              ${photo(p.photo, p.name, 'pg-product-photo')}
              ${p.tag ? `<span class="pg-tag">${esc(p.tag)}</span>` : ''}
              <h3 class="pg-h3">${esc(p.name)}</h3>
              <p class="pg-text">${esc(p.description)}</p>
            </article>`).join('')}
        </div>` : '<p class="pg-empty">Photos are on their way. Check back soon.</p>'}
      </div>`).join('');
    el.innerHTML = `
      <section class="pg-section pg-habesha" aria-labelledby="habesha-title">
        <div class="pg-section-head pg-section-head--row">
          <div>
            <p class="pg-eyebrow">Nunu Habesha</p>
            <h2 class="pg-h2" id="habesha-title">${esc(H.title || 'Explore the collection')}</h2>
          </div>
          <p class="pg-text pg-newin-sub">${esc(H.text || '')}</p>
        </div>
        <div class="pg-seg" role="tablist" aria-label="Collection" data-active="${esc(groups[0].id)}">
          <span class="pg-seg-thumb" aria-hidden="true"></span>${tabs}
        </div>
        ${panels}
      </section>`;
    wirePhotos(el);
    wireServiceTabs(el);
  }

  /* Home card for New Brand Clothes (sits after Alterations and Embroidery). */
  function newBrandTeaser(nb) {
    if (!nb || !nb.title) return '';
    return `
      <a class="pg-teaser" href="#new-in">
        ${photo(nb.photo, nb.title)}
        <span class="pg-teaser-body">
          <span class="pg-h3">${esc(nb.title)}</span>
          <span class="pg-text">${esc(nb.text)}</span>
          <span class="pg-teaser-more">${esc(nb.more || 'See the new clothes')} →</span>
        </span>
      </a>`;
  }

  /* ---------- Tabs ---------- */
  const TITLES = {
    home: 'Nunu Alterations and Embroidery',
    services: 'Services — Nunu Alterations and Embroidery',
    'new-in': 'New Brand Clothes for Men and Women — Nunu',
    looks: 'Nunu Habesha Fashions and Jewelry',
  };
  const ALIASES = { '': 'home', women: 'looks', men: 'looks' };
  let current = null;

  function viewFor(hash) {
    if (hash in ALIASES) return { view: ALIASES[hash], target: null };
    const el = document.getElementById(hash);
    const view = el && el.closest('[data-view]');
    if (view) return { view: view.dataset.view, target: el === view ? null : el };
    return { view: 'home', target: null };
  }

  function route() {
    const { view, target } = viewFor(decodeURIComponent(location.hash.slice(1)));
    const changed = view !== current;
    current = view;
    document.querySelectorAll('[data-view]').forEach((el) => { el.hidden = el.dataset.view !== view; });
    document.querySelectorAll('[data-nav]').forEach((a) => {
      if (a.dataset.nav === view) a.setAttribute('aria-current', 'page');
      else a.removeAttribute('aria-current');
    });
    document.title = TITLES[view] || TITLES.home;
    if (target) requestAnimationFrame(() => target.scrollIntoView({ behavior: changed ? 'auto' : 'smooth', block: 'start' }));
    else if (changed) window.scrollTo(0, 0);
  }

  const home = document.querySelector('[data-view="home"]');
  const services = document.querySelector('[data-view="services"]');
  const newIn = document.querySelector('[data-view="new-in"]');
  if (home) renderHome(home);
  if (services) renderServices(services);
  const habesha = document.querySelector('[data-habesha]');
  if (habesha) renderHabesha(habesha);
  if (newIn) renderNewIn(newIn);
  window.addEventListener('hashchange', route);
  route();
})();
