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
  /* zoom (optional): { full, title, text } makes the tile open the photo viewer. */
  const photo = (src, alt, cls = '', zoom = null) => `
    <figure class="pg-photo ${cls}">
      ${src ? `<img src="${esc(src)}" alt="${esc(alt)}" loading="lazy" decoding="async">` : ''}
      ${src && zoom ? `<button type="button" class="pg-zoom" data-zoom="${esc(zoom.full || src)}" data-title="${esc(zoom.title || '')}" data-text="${esc(zoom.text || '')}" aria-label="View whole photo: ${esc(zoom.title || alt)}"><span class="pg-zoom-hint" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M14 4h6v6M10 20H4v-6M20 4l-7 7M4 20l7-7"/></svg></span></button>` : ''}
      <span class="pg-photo-empty">${NEEDLE}<span>Photo coming soon</span></span>
    </figure>`;

  /* Show the whole photo: when its shape differs from the tile, fit it inside
     (no cropping) and fill the spare space with a soft blurred copy of it. */
  function fitPhoto(fig, img) {
    if (fig.dataset.fit || getComputedStyle(img).objectFit !== 'cover') return;
    fig.dataset.fit = '1';
    const nr = img.naturalWidth / img.naturalHeight;
    const ar = getComputedStyle(fig).aspectRatio.split('/').map(parseFloat);
    const br = fig.clientWidth && fig.clientHeight ? fig.clientWidth / fig.clientHeight
      : ar[0] / (ar[1] || 1);
    if (!br) { delete fig.dataset.fit; return; }
    if (!nr || Math.abs(nr / br - 1) < 0.03) return;            // same shape: nothing is cut off
    fig.classList.add('is-fit');
    fig.style.setProperty('--fit-bg', `url("${(img.currentSrc || img.src).replace(/"/g, '%22')}")`);
  }

  function wirePhotos(root) {
    root.querySelectorAll('.pg-photo').forEach((fig) => {
      const img = fig.querySelector('img');
      if (!img) { fig.classList.add('is-missing'); return; }
      const ok = () => { fitPhoto(fig, img); fig.classList.add('is-loaded'); };
      const bad = () => fig.classList.add('is-missing');
      if (img.complete) (img.naturalWidth ? ok : bad)();
      img.addEventListener('load', ok);
      img.addEventListener('error', bad);
    });
  }

  /* ---------- Home ---------- */
  /* Booking: call or email. Plus "Get directions" to the studio (Google Maps). */
  const mapsLink = (address) => address
    ? `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(address)}` : '';

  /* Opening hours: a single line, or a list shown one per line. */
  const hoursHTML = (h) => {
    const lines = (Array.isArray(h) ? h : [h]).map((l) => String(l || '').trim()).filter(Boolean);
    return lines.length ? lines.map(esc).join('<br>') : 'Opening hours coming soon';
  };

  /* tel: link for a phone number; US numbers get +1 so they dial from any phone. */
  const telHref = (phone) => {
    let d = String(phone || '').replace(/[^\d+]/g, '');
    if (/^\d{10}$/.test(d)) d = `+1${d}`;
    return d ? `tel:${d}` : '';
  };
  const PHONE_ICON = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2"/></svg>';

  function contactButtons(c) {
    const items = [
      { key: 'phone', label: 'Call us', href: telHref(c.phone), detail: c.phone,
        icon: '<path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2"/>' },
      { key: 'email', label: 'Email', href: c.email && `mailto:${c.email}?subject=${encodeURIComponent('Booking request')}`, detail: c.email,
        icon: '<rect x="3" y="5" width="18" height="14" rx="1"/><path d="M3 7l9 6 9-6"/>' },
      { key: 'directions', label: 'Get directions', href: mapsLink(c.address), detail: c.address,
        icon: '<path d="M12 21s-7-6.2-7-11.5a7 7 0 0 1 14 0C19 14.8 12 21 12 21z"/><circle cx="12" cy="9.5" r="2.5"/>' },
    ];
    return items.map((b) => {
      const svg = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${b.icon}</svg>`;
      if (!b.href) {
        return `<span class="pg-book-btn is-off" aria-disabled="true">${svg}<span><strong>${b.label}</strong><small>Coming soon</small></span></span>`;
      }
      const ext = b.key === 'directions' ? ' target="_blank" rel="noopener noreferrer"' : '';
      const cls = b.key === 'directions' ? 'pg-book-btn pg-book-btn--main' : 'pg-book-btn';
      return `<a class="${cls}" href="${esc(b.href)}"${ext}>${svg}<span><strong>${b.label}</strong><small>${esc(b.detail)}</small></span></a>`;
    }).join('');
  }

  /* Social pages (TikTok, Facebook, Instagram): round icon links. */
  const SOCIAL_ICONS = {
    tiktok: '<path d="M16.6 5.82A4.28 4.28 0 0 1 15.54 3h-3.09v12.4a2.59 2.59 0 0 1-2.59 2.5 2.6 2.6 0 0 1-2.59-2.6 2.6 2.6 0 0 1 3.34-2.49V9.66a5.68 5.68 0 0 0-.75-.05A5.66 5.66 0 0 0 4.2 15.3 5.66 5.66 0 0 0 9.86 21a5.66 5.66 0 0 0 5.66-5.66V9.01a7.33 7.33 0 0 0 4.28 1.37V7.3s-1.88.09-3.2-1.48z"/>',
    facebook: '<path d="M22 12.06C22 6.5 17.52 2 12 2S2 6.5 2 12.06c0 5.02 3.66 9.18 8.44 9.94v-7.03H7.9v-2.91h2.54V9.85c0-2.52 1.49-3.91 3.78-3.91 1.09 0 2.24.2 2.24.2v2.47h-1.26c-1.24 0-1.63.78-1.63 1.57v1.88h2.78l-.44 2.91h-2.34V22c4.78-.76 8.43-4.92 8.43-9.94z"/>',
    instagram: '<path d="M12 7.2A4.8 4.8 0 1 0 12 16.8 4.8 4.8 0 0 0 12 7.2zm0 7.9a3.1 3.1 0 1 1 0-6.2 3.1 3.1 0 0 1 0 6.2zM17 5.8a1.1 1.1 0 1 0 0 2.2 1.1 1.1 0 0 0 0-2.2zM12 2c-2.7 0-3 0-4.1.1-2.7.1-4.6 2-4.7 4.7C3 7.9 3 8.3 3 11s0 3 .1 4.1c.1 2.7 2 4.6 4.7 4.7 1.1.1 1.4.1 4.1.1s3 0 4.1-.1c2.7-.1 4.6-2 4.7-4.7.1-1.1.1-1.4.1-4.1s0-3-.1-4.1c-.1-2.7-2-4.6-4.7-4.7C15 2 14.7 2 12 2zm0 1.7c2.6 0 2.9 0 4 .1 1.9.1 3 1.1 3.1 3.1.1 1 .1 1.3.1 4s0 2.9-.1 4c-.1 1.9-1.1 3-3.1 3.1-1 .1-1.3.1-4 .1s-2.9 0-4-.1c-1.9-.1-3-1.1-3.1-3.1-.1-1-.1-1.3-.1-4s0-2.9.1-4c.1-1.9 1.1-3 3.1-3.1 1.1-.1 1.4-.1 4-.1z"/>',
  };
  const socialLinks = (list, cls) => (list || []).filter((x) => x && x.url).map((x) => `
    <a class="${cls}" href="${esc(x.url)}" target="_blank" rel="noopener noreferrer" aria-label="${esc(x.label || x.network)}${x.handle ? ` ${esc(x.handle)}` : ''} (opens in a new tab)">
      <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">${SOCIAL_ICONS[x.network] || ''}</svg>
      <span>${esc(x.label || x.network)}</span>
    </a>`).join('');

  /* Footer on every page: contact details and social pages. */
  function renderFooter(el) {
    const c = SITE.contact || {};
    el.innerHTML = `
      <div class="ft-inner">
        <div class="ft-brand">
          <p class="ft-name">Nunu Fashion</p>
          <p class="ft-tag">Alterations, embroidery and Habesha fashion</p>
          ${(c.social || []).length ? `<div class="ft-social">${socialLinks(c.social, 'ft-soc')}</div>` : ''}
        </div>
        <dl class="ft-info">
          ${c.phone ? `<div><dt>Call</dt><dd><a href="${esc(telHref(c.phone))}">${esc(c.phone)}</a></dd></div>` : ''}
          ${c.email ? `<div><dt>Email</dt><dd><a href="mailto:${esc(c.email)}">${esc(c.email)}</a></dd></div>` : ''}
          ${c.address ? `<div><dt>Visit</dt><dd><a href="${esc(mapsLink(c.address))}" target="_blank" rel="noopener noreferrer">${esc(c.address)}</a></dd></div>` : ''}
          <div><dt>Hours</dt><dd>${hoursHTML(c.hours)}</dd></div>
        </dl>
      </div>
      <p class="ft-copy">© ${new Date().getFullYear()} Nunu Fashion</p>`;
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
          ${(g.items || []).map((s, k) => `
            <article class="pg-service">
              ${photo(s.photo, s.title)}
              <div class="pg-service-body">
                <p class="pg-num">${String(k + 1).padStart(2, '0')}</p>
                <h3 class="pg-h3">${esc(s.title)}</h3>
                <p class="pg-text">${esc(s.text)}</p>
              </div>
            </article>`).join('')}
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
          <span class="pg-teaser-more">${esc(f.more || 'Try the look')}&nbsp;→</span>
        </span>
      </a>`;
  }

  function renderHome(el) {
    const h = SITE.hero || {};
    const c = SITE.contact || {};
    const groups = SITE.serviceGroups || [];   // Home shows one teaser card per group
    const gallery = SITE.gallery || [];
    const missing = ['phone', 'email'].filter((k) => !c[k]);
    el.innerHTML = `
      <section class="pg-hero${h.logo ? ' pg-hero--brand' : ''}">
        <div class="pg-hero-copy">
          <p class="pg-eyebrow">${esc(h.eyebrow)}</p>
          <h1 class="pg-h1">${h.title || ''}</h1>
          <p class="pg-lead">${esc(h.text)}</p>
          <div class="pg-actions">
            <a class="pg-btn" href="#book">Book a fitting</a>
            <a class="pg-btn pg-btn--ghost" href="#services">Our services</a>
          </div>
        </div>
        ${h.logo
          ? `<div class="pg-hero-logo"><img src="${esc(h.logo)}" alt="Nunu Fashion, Alteration and Embroidery logo" width="756" height="760" decoding="async" fetchpriority="high"></div>`
          : photo(h.photo, 'Inside the Nunu studio', 'pg-hero-photo')}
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
                <span class="pg-teaser-more">See all ${(g.items || []).length} ${esc(g.label.toLowerCase().replace(/s$/, ''))} services&nbsp;→</span>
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
          ${gallery.map((g) => `<div class="pg-gallery-item">${photo(g.photo, g.caption, '', { full: g.full, title: g.caption })}<p class="pg-caption">${esc(g.caption)}</p></div>`).join('')}
        </div>
      </section>

      <section class="pg-book" id="book" aria-labelledby="book-title">
        <div class="pg-book-copy">
          <p class="pg-eyebrow pg-eyebrow--light">Book</p>
          <h2 class="pg-h2" id="book-title">Book a fitting</h2>
          <p class="pg-lead">Call or email us with what you need altered, repaired or embroidered and we will find a time that suits you.</p>
          <dl class="pg-book-info">
            <div><dt>Visit</dt><dd>${c.address ? `<a class="pg-addr" href="${esc(mapsLink(c.address))}" target="_blank" rel="noopener noreferrer">${esc(c.address)}</a>` : 'Address coming soon'}</dd></div>
            <div><dt>Hours</dt><dd>${hoursHTML(c.hours)}</dd></div>
            ${(c.social || []).length ? `<div class="pg-book-follow"><dt>Follow us</dt><dd>${socialLinks(c.social, 'pg-soc')}</dd></div>` : ''}
          </dl>
        </div>
        <div class="pg-book-actions">
          ${contactButtons(c)}
          ${missing.length ? `<p class="pg-owner-note">Owner: add your ${missing.map((k) => (k === 'phone' ? 'phone number' : k)).join(' and ')} in content.js to switch ${missing.length > 1 ? 'these buttons' : 'this button'} on.</p>` : ''}
        </div>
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
              ${photo(p.photo, p.name, 'pg-product-photo', { full: p.full, title: p.name, text: p.description })}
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
    const phone = (SITE.contact || {}).phone;
    const tel = telHref(phone);
    const orderBtn = (name) => tel
      ? `<a class="pg-order" href="${esc(tel)}" aria-label="Call ${esc(phone)} to order ${esc(name)}">${PHONE_ICON}<span>Call to order</span></a>` : '';
    const tabs = groups.map((g, i) => `
      <button type="button" class="pg-seg-btn" role="tab" id="tab-${esc(g.id)}" aria-controls="${esc(g.id)}"
        aria-selected="${i === 0}" tabindex="${i === 0 ? 0 : -1}" data-svc-tab="${esc(g.id)}">
        <span class="pg-seg-long">${esc(g.label)}</span><span class="pg-seg-short">${esc(g.short || g.label)}</span>
        <span class="pg-seg-count">${(g.items || []).length}</span>
      </button>`).join('');
    const panels = groups.map((g, i) => `
      <div class="pg-svc-panel" role="tabpanel" id="${esc(g.id)}" aria-labelledby="tab-${esc(g.id)}" data-svc-panel="${esc(g.id)}"${i ? ' hidden' : ''}>
        ${(g.items || []).length ? `<div class="pg-products">
          ${g.items.map((p) => `
            <article class="pg-product">
              ${photo(p.photo, p.name, 'pg-product-photo pg-product-photo--full', { full: p.full, title: p.name, text: p.description })}
              ${p.tag ? `<span class="pg-tag">${esc(p.tag)}</span>` : ''}
              <h3 class="pg-h3">${esc(p.name)}</h3>
              <p class="pg-text">${esc(p.description)}</p>
              ${orderBtn(p.name)}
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
          <div class="pg-habesha-intro">
            <p class="pg-text pg-newin-sub">${esc(H.text || '')}</p>
            ${tel ? `<a class="pg-btn pg-order-main" href="${esc(tel)}">${PHONE_ICON}<span>Call to order <span class="pg-order-num">${esc(phone)}</span></span></a>
            <p class="pg-order-note">See something you like? Call us to order, ask about sizes or have it made to measure.</p>` : ''}
          </div>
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
          <span class="pg-teaser-more">${esc(nb.more || 'See the new clothes')}&nbsp;→</span>
        </span>
      </a>`;
  }

  /* ---------- Photo viewer: tap a photo to see the whole picture ---------- */
  function setupViewer() {
    const ICON = (d) => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${d}</svg>`;
    const dlg = document.createElement('dialog');
    dlg.className = 'pg-lb';
    dlg.setAttribute('aria-label', 'Photo viewer');
    dlg.innerHTML = `
      <div class="pg-lb-stage">
        <img class="pg-lb-img" alt="" decoding="async">
        <span class="pg-lb-spin" aria-hidden="true"></span>
      </div>
      <div class="pg-lb-bar">
        <p class="pg-lb-cap"><strong></strong><span></span></p>
        <a class="pg-lb-order" href="#" hidden>${PHONE_ICON}<span>Call to order</span></a>
        <p class="pg-lb-count" aria-live="polite"></p>
      </div>
      <button type="button" class="pg-lb-btn pg-lb-close" aria-label="Close">${ICON('<path d="M6 6l12 12M18 6L6 18"/>')}</button>
      <button type="button" class="pg-lb-btn pg-lb-prev" aria-label="Previous photo">${ICON('<path d="M15 5l-7 7 7 7"/>')}</button>
      <button type="button" class="pg-lb-btn pg-lb-next" aria-label="Next photo">${ICON('<path d="M9 5l7 7-7 7"/>')}</button>`;
    document.body.append(dlg);
    const img = dlg.querySelector('.pg-lb-img');
    const capT = dlg.querySelector('.pg-lb-cap strong');
    const capX = dlg.querySelector('.pg-lb-cap span');
    const count = dlg.querySelector('.pg-lb-count');
    const order = dlg.querySelector('.pg-lb-order');
    const phone = (SITE.contact || {}).phone;
    let list = [], i = 0, opener = null;

    const show = (k) => {
      i = (k + list.length) % list.length;
      const b = list[i];
      dlg.classList.add('is-loading');
      img.onload = () => dlg.classList.remove('is-loading');
      img.onerror = () => dlg.classList.remove('is-loading');
      img.src = b.dataset.zoom;
      img.alt = b.dataset.title || '';
      capT.textContent = b.dataset.title || '';
      capX.textContent = b.dataset.text || '';
      count.textContent = list.length > 1 ? `${i + 1} / ${list.length}` : '';
      // Habesha clothes and jewelry can be ordered by phone
      const canOrder = !!(phone && b.closest('.pg-habesha'));
      order.hidden = !canOrder;
      dlg.classList.toggle('has-order', canOrder);
      if (canOrder) {
        order.href = telHref(phone);
        order.setAttribute('aria-label', `Call ${phone} to order ${b.dataset.title || 'this piece'}`);
      }
      dlg.classList.toggle('is-single', list.length < 2);
      // warm the next photo so swiping feels instant
      if (list.length > 1) { const n = new Image(); n.src = list[(i + 1) % list.length].dataset.zoom; }
    };
    const open = (btn) => {
      const scope = btn.closest('[data-svc-panel], .pg-gallery, .pg-products') || document;
      list = [...scope.querySelectorAll('.pg-photo:not(.is-missing) .pg-zoom')];
      opener = btn;
      show(Math.max(0, list.indexOf(btn)));
      document.documentElement.classList.add('pg-lb-open');
      if (dlg.showModal) dlg.showModal(); else dlg.setAttribute('open', '');
    };
    const close = () => { if (dlg.open) dlg.close(); };
    dlg.addEventListener('close', () => {
      document.documentElement.classList.remove('pg-lb-open');
      img.removeAttribute('src');
      opener?.focus({ preventScroll: true });
    });

    document.addEventListener('click', (e) => {
      const b = e.target.closest('.pg-zoom');
      if (b) { e.preventDefault(); open(b); }
    });
    dlg.querySelector('.pg-lb-close').addEventListener('click', close);
    dlg.querySelector('.pg-lb-prev').addEventListener('click', () => show(i - 1));
    dlg.querySelector('.pg-lb-next').addEventListener('click', () => show(i + 1));
    // tap the dark space around the photo to close
    dlg.addEventListener('click', (e) => { if (e.target === dlg || e.target.classList.contains('pg-lb-stage')) close(); });
    dlg.addEventListener('keydown', (e) => {
      if (e.key === 'ArrowRight') { e.preventDefault(); show(i + 1); }
      else if (e.key === 'ArrowLeft') { e.preventDefault(); show(i - 1); }
    });
    // swipe left / right on phones
    let sx = 0, sy = 0, st = 0;
    dlg.addEventListener('touchstart', (e) => { const t = e.touches[0]; sx = t.clientX; sy = t.clientY; st = Date.now(); }, { passive: true });
    dlg.addEventListener('touchend', (e) => {
      const t = e.changedTouches[0], dx = t.clientX - sx, dy = t.clientY - sy;
      if (list.length > 1 && Math.abs(dx) > 50 && Math.abs(dx) > 1.5 * Math.abs(dy) && Date.now() - st < 800) show(i + (dx < 0 ? 1 : -1));
    }, { passive: true });
  }

  /* ---------- Tabs ---------- */
  const TITLES = {
    home: 'Nunu Alterations and Embroidery',
    services: 'Services · Nunu Alterations and Embroidery',
    'new-in': 'New Brand Clothes for Men and Women · Nunu',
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
  const footer = document.querySelector('[data-footer]');
  if (footer) renderFooter(footer);
  setupViewer();
  window.addEventListener('hashchange', route);
  route();
})();
