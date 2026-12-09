/* ==========================================================================
   RUNWAY — Try the Look.  <runway-section> + local styling bag
   Plain JS, no frameworks.
   ========================================================================== */
(() => {
  'use strict';

  /* ---------- Config ---------- */
  const BRAND_FULL = 'Nunu Alterations and Embroidery';
  const ASSETS = 'https://reel-ref-try-the-look.vercel.app/assets/';
  const SID = 'template--28035983671601__the_runway_wdM8BG';

  const reducedMQ = matchMedia('(prefers-reduced-motion: reduce)');
  const isReduced = () => reducedMQ.matches;
  const mod = (v, n) => ((v % n) + n) % n;
  const clamp = (v, a, b) => Math.min(b, Math.max(a, v));
  const pad = (n) => String(n).padStart(2, '0');
  const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  /* ---------- Data ----------
     Each look lists the clothes the model is wearing (no shoes, no prices).
     kind: 'top' | 'bottom' | 'layer' picks the size chart and the close-up crop
     of the garment taken from the model's own photo. pin: [left%, top%] on the figure. */
  const SIZES = {
    top: { legend: 'Size', values: ['XS', 'S', 'M', 'L', 'XL'] },
    layer: { legend: 'Size', values: ['XS', 'S', 'M', 'L', 'XL'] },
    bottom: { legend: 'Waist', values: ['26', '28', '30', '32', '34', '36'] },
    dress: { legend: 'Size', values: ['XS', 'S', 'M', 'L', 'XL'] },
    netela: { legend: 'Size', values: ['One size'] },
    jewelry: { legend: 'Size', values: ['One size'] },
  };
  // background-size / background-position-y for each kind's close-up (see .rw__crop).
  // dress = the tibeb border at the hem, netela = the shawl, jewelry = the neckline.
  const CROPS = {
    top: { z: 185, y: 25 }, layer: { z: 260, y: 46 }, bottom: { z: 180, y: 80 },
    dress: { z: 200, y: 99 }, netela: { z: 200, y: 42 }, jewelry: { z: 420, y: 13 },
  };

  // Men's looks: Habesha clothes — transparent cut-outs in assets/men-habesha (9:16, feet at the bottom).
  const M = (n, w, h) => ({ img: `assets/men-habesha/look-${n}.webp`, w, h });
  const MEN_LOOKS = [
    { key: 'mClassic1', name: 'Classic Tibeb', ...M(1, 420, 747), items: [
      { kind: 'top', type: 'Habesha shirt', name: 'White tunic with tibeb placket', pin: [52, 30] },
      { kind: 'netela', type: 'Sash', name: 'Embroidered tibeb sash', pin: [58, 50] },
      { kind: 'bottom', type: 'Trousers', name: 'White trousers', pin: [44, 74] } ] },
    { key: 'mGabi2', name: 'Gabi Wrap', ...M(2, 428, 761), items: [
      { kind: 'netela', type: 'Gabi', name: 'Gabi with green and gold tibeb', pin: [54, 36], tag: 'New' },
      { kind: 'bottom', type: 'Trousers', name: 'White trousers', pin: [46, 78] } ] },
    { key: 'mJacket3', name: 'Golden Jacket', ...M(3, 445, 791), items: [
      { kind: 'top', type: 'Jacket', name: 'Jacket with gold tibeb trim', pin: [38, 32] },
      { kind: 'layer', type: 'Shirt', name: 'White band-collar shirt', pin: [52, 36] },
      { kind: 'bottom', type: 'Trousers', name: 'White trousers', pin: [46, 72] } ] },
    { key: 'mNetela4', name: 'Striped Netela', ...M(4, 421, 748), items: [
      { kind: 'top', type: 'Habesha shirt', name: 'Tunic with tibeb placket', pin: [40, 32] },
      { kind: 'netela', type: 'Netela', name: 'Black and gold striped netela', pin: [62, 40] },
      { kind: 'bottom', type: 'Trousers', name: 'White trousers', pin: [44, 74] } ] },
    { key: 'mCollar5', name: 'Festive Collar', ...M(5, 424, 753), items: [
      { kind: 'top', type: 'Habesha shirt', name: 'Tunic with embroidered tibeb yoke', pin: [50, 26], tag: 'New' },
      { kind: 'bottom', type: 'Trousers', name: 'White trousers', pin: [46, 72] } ] },
  ];

  // Women's looks: Habesha dress — transparent cut-outs in assets/women-habesha (9:16, feet at the bottom).
  const W = (n, w, h) => ({ img: `assets/women-habesha/look-${n}.webp`, w, h });
  // (looks 1 and 2 of the picture are turned to the side, so only the four front-facing women are used)
  const WOMEN_LOOKS = [
    { key: 'wMeskel3', name: 'Meskel Cream', ...W(3, 273, 486), items: [
      { kind: 'dress', type: 'Habesha kemis', name: 'Cream kemis with red cross tibeb', pin: [46, 80] },
      { kind: 'netela', type: 'Netela', name: 'Red-bordered netela', pin: [64, 42] },
      { kind: 'jewelry', type: 'Jewelry', name: 'Gold pendant choker', pin: [50, 20] } ] },
    { key: 'wBlue4', name: 'Blue Tilet', ...W(4, 288, 512), items: [
      { kind: 'dress', type: 'Habesha kemis', name: 'White kemis with blue tibeb', pin: [44, 84] },
      { kind: 'netela', type: 'Netela', name: 'Blue-bordered netela', pin: [60, 48] },
      { kind: 'jewelry', type: 'Jewelry', name: 'Pendant necklace', pin: [50, 21] } ] },
    { key: 'wGarden5', name: 'Garden Tibeb', ...W(5, 277, 492), items: [
      { kind: 'dress', type: 'Habesha kemis', name: 'Cream kemis with garden tibeb', pin: [44, 84], tag: 'New' },
      { kind: 'netela', type: 'Netela', name: 'Multicolour netela', pin: [62, 52] },
      { kind: 'jewelry', type: 'Jewelry', name: 'Gold pendant choker', pin: [50, 22] } ] },
    { key: 'wRainbow6', name: 'Rainbow Netela', ...W(6, 285, 506), items: [
      { kind: 'dress', type: 'Habesha kemis', name: 'White kemis with blue cross', pin: [42, 80] },
      { kind: 'netela', type: 'Netela', name: 'Rainbow-striped netela', pin: [66, 48] },
      { kind: 'jewelry', type: 'Jewelry', name: 'Gold pendant choker', pin: [48, 20] } ] },
  ];
  const COLLECTIONS = { men: MEN_LOOKS, women: WOMEN_LOOKS };
  const COUNT_WORDS = ['', 'One', 'Two', 'Three', 'Four', 'Five', 'Six', 'Seven', 'Eight', 'Nine', 'Ten'];
  const RING_FLOOR = 22;   // px between the front model's feet and the bottom of the stage
  const TOP_GAP = 8;       // px above the front model's head
  const COLLECTION_LABEL = { men: 'Men', women: 'Women' };

  const thumbUrl = (look) => look.img || `${ASSETS}model-${look.model}-640.webp`;

  // Give every garment a stable id and one local "variant" id per size, for the styling bag.
  const GARMENTS = [];
  Object.values(COLLECTIONS).forEach((looks, ci) => looks.forEach((look, li) => look.items.forEach((g, k) => {
    const size = SIZES[g.kind];
    const crop = { ...CROPS[g.kind], ...(g.crop || {}) };
    Object.assign(g, {
      id: `${look.key}-${k + 1}`, look: look.name, legend: size.legend, sizes: size.values, crop,
      image: thumbUrl(look), price: 0, url: null,
      variants: size.values.map((o, s) => ({ id: 1000000 + ci * 100000 + li * 1000 + (k + 1) * 100 + s, a: true, o: [o] })),
    });
    GARMENTS.push(g);
  })));

  const CATALOG = {
    looks: [...MEN_LOOKS, ...WOMEN_LOOKS].map((l) => ({ name: l.name, image: thumbUrl(l), items: l.items.map((g) => g.id) })),
    items: GARMENTS.map(({ id, name, type, look, price, image, crop, sizes, variants: v }) => ({ id, name, type, look, price, image, crop, sizes, variants: v })),
  };

  const cropStyle = (g) => `background-image:url('${g.image}');--fz:${g.crop.z}%;--fy:${g.crop.y}%`;

  /* ---------- Icons ---------- */
  const ICON = {
    prev: '<svg width="26" height="14" viewBox="0 0 26 14" fill="none" stroke="currentColor" stroke-width="1.3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M25 7H1M7 1L1 7l6 6"/></svg>',
    next: '<svg width="26" height="14" viewBox="0 0 26 14" fill="none" stroke="currentColor" stroke-width="1.3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M1 7h24M19 1l6 6-6 6"/></svg>',
    play: '<svg class="ico-play" width="14" height="14" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M7 4.5v15l12.5-7.5z"/></svg>',
    pause: '<svg class="ico-pause" width="14" height="14" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M6.5 4.5h3.5v15H6.5zM14 4.5h3.5v15H14z"/></svg>',
    plus: '<svg class="ico-plus" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.3" stroke-linecap="round" aria-hidden="true"><path d="M12 4v16M4 12h16"/></svg>',
    check: '<svg class="ico-check" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4.5 12.5l5 5L19.5 7"/></svg>',
    spin: (s, w) => `<svg class="ico-spin" width="${s}" height="${s}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="${w}" stroke-linecap="round" aria-hidden="true"><path d="M12 3a9 9 0 1 1-9 9"/></svg>`,
    arrow: '<svg class="ico-arrow" width="22" height="12" viewBox="0 0 26 14" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M1 7h24M19 1l6 6-6 6"/></svg>',
    close: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" aria-hidden="true"><path d="M5 5l14 14M19 5L5 19"/></svg>',
  };

  /* ---------- Markup ---------- */
  const probeUrl = (look) => look.img || `${ASSETS}model-${look.model}-640.webp`;
  const modelImg = (look) => {
    if (look.img) {
      return `<img src="${look.img}" loading="eager" decoding="async" width="${look.w}" height="${look.h}" draggable="false" data-model-image alt="${esc(look.name)}">`;
    }
    const s640 = `${ASSETS}model-${look.model}-640.webp`;
    const s1080 = `${ASSETS}original-look-${look.model}.webp`;
    return `<img src="${s640}" srcset="${s640} 640w, ${s1080} 1080w" sizes="(min-width: 1800px) 540px, (min-width: 750px) 420px, 320px" loading="eager" decoding="async" width="1100" height="1956" draggable="false" data-model-image alt="${esc(look.name)}">`;
  };

  const bodyHTML = (look, i) => `
    <div class="rw__model" data-rw-model data-index="${i}" aria-hidden="true">
      <span class="rw__shadow"></span>
      <div class="rw__figure" style="--rw-ar: 0.5625">
        <div class="rw__art">${modelImg(look)}<button type="button" class="rw__hit" data-rw-go="${i}" aria-label="Look ${i + 1}: ${esc(look.name)}" tabindex="-1"></button></div>
      </div>
    </div>`;

  const heroHTML = (look, i) => {
    const pins = look.items.map((g, k) => {
      const n = k + 1, [l, t] = g.pin;
      return `<button type="button" class="rw__pin" data-rw-pin="${n}" data-tip="${esc(g.name)}" style="left:${l}%; top:${t}%; --pi:${n}" aria-label="${n}: ${esc(g.name)}" tabindex="-1"><span class="rw__pin-dot">${n}</span></button>`;
    }).join('');
    return `
    <div class="rw__hero${i === 0 ? ' is-on' : ''}" data-rw-hero data-index="${i}" data-name="${esc(look.name)}" data-label="Look ${i + 1}: ${esc(look.name)}" data-probe="${probeUrl(look)}" aria-hidden="${i !== 0}">
      <div class="rw__morph">
        <span class="rw__shadow"></span>
        <div class="rw__figure" style="--rw-ar: 0.5625">
          <div class="rw__art">${modelImg(look)}<button type="button" class="rw__zoom" data-rw-zoom aria-label="View look: ${esc(look.name)}" tabindex="-1"></button><div class="rw__pins">${pins}</div></div>
        </div>
      </div>
    </div>`;
  };

  const tickHTML = (look, i) => `
    <button type="button" class="rw__tick" data-rw-tick="${i}" aria-current="${i === 0}" aria-label="Look ${i + 1}: ${esc(look.name)}">
      <span class="rw__tick-bar"></span>
      <span class="rw__tick-label">${pad(i + 1)}<span class="rw__tick-name">&nbsp;&nbsp;${esc(look.name)}</span></span>
    </button>`;

  const itemHTML = (look, k) => {
    const n = k + 1, g = look.items[k];
    const name = esc(g.name);
    return `
    <li class="rw__item" data-rw-card="${n}" style="--i:${n}" data-title="${name}">
      ${g.tag ? `<span class="rw__tag"><span class="rw__tag-text">${esc(g.tag)}</span></span>` : ''}
      <span class="rw__media" aria-hidden="true">
        <span class="rw__crop" style="${cropStyle(g)}"></span><span class="rw__num">${n}</span>
      </span>
      <div class="rw__info">
        <span class="rw__type">${esc(g.type)}</span>
        <span class="rw__name">${name}</span>
      </div>
    </li>`;
  };

  const panelHTML = (look, i) => {
    const count = look.items.length;
    return `
    <div class="rw__look-panel${i === 0 ? ' is-in' : ''}" data-rw-panel="${i}"${i ? ' hidden' : ''}>
      <div class="rw__mhead"><span class="rw__mhead-title">${esc(look.name)}</span><span class="rw__label">${count} pieces</span></div>
      <ul class="rw__items" role="list">${look.items.map((_, k) => itemHTML(look, k)).join('')}</ul>
      <template data-rw-pieces-text>${count} pieces</template>
    </div>`;
  };

  const segHTML = (active) => `
    <div class="rw__seg" role="group" aria-label="Shop looks for" data-active="${active}">
      <span class="rw__seg-thumb" aria-hidden="true"></span>
      ${Object.keys(COLLECTIONS).map((c) => `<button type="button" class="rw__seg-btn" data-rw-collection="${c}" aria-pressed="${c === active}">${COLLECTION_LABEL[c]}</button>`).join('')}
    </div>`;

  const sectionHTML = (LOOKS, collection) => `
    <div class="rw__sticky"><div class="rw__grid">
      <div class="rw__left">
        <div class="rw__head">
          <div class="rw__intro">
            <h2 class="rw__title">Nunu Habesha Fashions and Jewelry</h2>
            <p class="rw__sub">${COUNT_WORDS[LOOKS.length] || LOOKS.length} ${collection === 'women' ? 'women’s' : 'men’s'} looks, styled head to toe. Tap a pin to see the piece.</p>
          </div>
          <div class="rw__try">
            <span class="rw__try-label">Try the Look</span>
            ${segHTML(collection)}
          </div>
          <span class="rw__sr" aria-live="polite" aria-atomic="true" data-rw-live></span>
        </div>
        <div class="rw__stage" data-rw-stage tabindex="0" role="region" aria-roledescription="carousel" aria-label="Nunu Habesha Fashions and Jewelry, try the look; use arrow keys or swipe to change look">
          <div class="rw__actors" data-rw-actors>${LOOKS.map(bodyHTML).join('')}</div>
          <div class="rw__heroes" data-rw-heroes>${LOOKS.map(heroHTML).join('')}</div>
          <span class="rw__sweep"></span>
          <span class="rw__cursor" data-rw-cursor><span class="rw__cursor-in"><span class="rw__cursor-label rw__cursor-drag">Drag</span><span class="rw__cursor-label rw__cursor-view">View</span></span></span>
          <span class="rw__walk"><span class="rw__walk-line"></span></span>
        </div>
        <div class="rw__controls">
          <button type="button" class="rw__icon" data-rw-prev aria-label="Previous look">${ICON.prev}</button>
          <div class="rw__ticks">${LOOKS.map(tickHTML).join('')}</div>
          <button type="button" class="rw__icon rw__auto" data-rw-auto aria-pressed="false" aria-label="Autoplay">${ICON.play}${ICON.pause}</button>
          <button type="button" class="rw__icon" data-rw-next aria-label="Next look">${ICON.next}</button>
        </div>
        <div class="rw__lb" data-rw-lb data-word="Look" role="region" aria-label="View look" aria-hidden="true">
          <div class="rw__lb-stage" data-rw-lb-stage></div>
          <div class="rw__lb-top">
            <p class="rw__lb-cap"><span class="rw__lb-kicker" data-rw-lb-kicker></span><span class="rw__lb-name" data-rw-lb-name></span></p>
            <button type="button" class="rw__lb-close" data-rw-zoom-close aria-label="Close">${ICON.close}</button>
          </div>
          <p class="rw__lb-hint">Tap a dot to see the piece</p>
        </div>
      </div>
      <aside class="rw__panel has-rule">
        <div class="rw__panel-inner">
          <div class="rw__panel-head"><h3 class="rw__panel-title">In this look</h3><span class="rw__label" data-rw-pieces>3 pieces</span></div>
          ${LOOKS.map(panelHTML).join('')}
        </div>
      </aside>
    </div></div>`;

  /* ---------- Styling bag (localStorage) ---------- */
  const validCatalog = (c) => c && Array.isArray(c.items) && c.items.every((it) =>
    typeof it.id === 'string' && typeof it.name === 'string' &&
    Number.isFinite(it.price) && it.price >= 0 && Array.isArray(it.variants) &&
    it.variants.every((v) => Number.isSafeInteger(v.id) && typeof v.a === 'boolean' && Array.isArray(v.o) && v.o.every((o) => typeof o === 'string')));

  const Bag = {
    KEY: 'nunu-styling-bag-v1',
    entries: [],
    catalog: null,
    index: new Map(),
    load() {
      try {
        const raw = JSON.parse(localStorage.getItem(this.KEY) || '[]');
        this.entries = (Array.isArray(raw) ? raw : [])
          .filter((e) => e && Number.isSafeInteger(e.id) && Number.isSafeInteger(e.quantity) && e.quantity >= 1 && e.quantity <= 20)
          .slice(0, 50).map((e) => ({ id: e.id, quantity: e.quantity }));
      } catch (_) { this.entries = []; }
    },
    save() { try { localStorage.setItem(this.KEY, JSON.stringify(this.entries)); } catch (_) { /* storage blocked */ } },
    getCatalog() {
      if (this.catalog) return this.catalog;
      const c = CATALOG;
      if (!c) throw new Error('The product list could not load.');
      if (!validCatalog(c)) throw new Error('The product list is unavailable.');
      c.items.forEach((item) => item.variants.forEach((variant) => this.index.set(variant.id, { item, variant })));
      this.catalog = c;
      return c;
    },
    find(id) { this.getCatalog(); return this.index.get(id); },
    async add(items) {
      this.getCatalog();
      for (const it of items) {
        const f = this.index.get(it.id);
        if (!f || !f.variant.a) throw new Error('Please choose an available size.');
      }
      for (const it of items) {
        const e = this.entries.find((x) => x.id === it.id);
        if (e) e.quantity = Math.min(20, e.quantity + 1);
        else if (this.entries.length < 50) this.entries.push({ id: it.id, quantity: 1 });
      }
      this.save();
      renderBag();
      toast(items.length > 1 ? 'Look saved to your styling bag' : 'Piece saved to your styling bag');
    },
    remove(id) { this.entries = this.entries.filter((e) => e.id !== id); this.save(); renderBag(); },
    count() { return this.entries.reduce((s, e) => s + e.quantity, 0); },
  };

  let toastTimer = 0;
  function toast(msg) {
    const el = document.getElementById('bag-status');
    if (!el) return;
    el.textContent = msg;
    el.classList.add('is-on');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => el.classList.remove('is-on'), 2500);
  }

  function renderBag() {
    document.querySelectorAll('[data-cart-count]').forEach((el) => { el.textContent = Bag.count(); });
    const box = document.getElementById('bag-items');
    const total = document.getElementById('bag-total');
    const exp = document.getElementById('export-bag');
    if (!box) return;
    const rows = Bag.entries.map((e) => ({ e, f: Bag.find(e.id) })).filter((r) => r.f);
    if (!rows.length) {
      box.innerHTML = '<p class="bag-note">Your styling bag is empty. Choose a size beside a piece to save it.</p>';
      total.textContent = '';
      exp.disabled = true;
      return;
    }
    box.replaceChildren(...rows.map(({ e, f }) => {
      const row = document.createElement('div');
      row.className = 'bag-row';
      const thumb = document.createElement('span');
      thumb.className = 'bag-thumb';
      const crop = document.createElement('span');
      crop.className = 'rw__crop';
      crop.style.backgroundImage = `url("${f.item.image}")`;
      crop.style.setProperty('--fz', `${f.item.crop.z}%`);
      crop.style.setProperty('--fy', `${f.item.crop.y}%`);
      thumb.append(crop);
      const info = document.createElement('div');
      const h = document.createElement('h3'); h.textContent = f.item.name;
      const p = document.createElement('p');
      p.textContent = `${f.item.type} · ${f.variant.o.length && /^\d/.test(f.variant.o[0]) ? 'Waist' : 'Size'} ${f.variant.o[0]} · Quantity ${e.quantity}`;
      const from = document.createElement('p');
      from.className = 'bag-from';
      from.textContent = `From the look “${f.item.look}”`;
      info.append(h, p, from);
      const rm = document.createElement('button');
      rm.type = 'button'; rm.textContent = '×'; rm.setAttribute('aria-label', `Remove ${f.item.name}`);
      rm.addEventListener('click', () => Bag.remove(e.id));
      row.append(thumb, info, rm);
      return row;
    }));
    const pieces = Bag.count();
    total.textContent = `${pieces} ${pieces === 1 ? 'piece' : 'pieces'} saved`;
    exp.disabled = false;
  }

  function exportBag() {
    const lines = Bag.entries.map((e) => ({ e, f: Bag.find(e.id) })).filter((r) => r.f).map(({ e, f }) =>
      `${f.item.name} (${f.item.type}) · ${/^\d/.test(f.variant.o[0]) ? 'Waist' : 'Size'} ${f.variant.o[0]} · Quantity ${e.quantity}\nFrom the look “${f.item.look}”`);
    const text = [`${BRAND_FULL.toUpperCase()} STYLING SHORTLIST`, 'Pieces saved from Try the Look.', '', ...lines].join('\n\n');
    const blob = new Blob([text], { type: 'text/plain;charset=utf-8' });
    const href = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = href; a.download = 'nunu-outfit-shortlist.txt';
    document.body.append(a); a.click(); a.remove();
    setTimeout(() => URL.revokeObjectURL(href), 1000);
  }

  function setupBagUI() {
    Bag.load();
    try { Bag.getCatalog(); } catch (_) { /* surfaced on add */ }
    renderBag();
    const dlg = document.getElementById('bag-dialog');
    document.getElementById('open-bag')?.addEventListener('click', () => { renderBag(); dlg.showModal(); });
    document.getElementById('close-bag')?.addEventListener('click', () => dlg.close());
    document.getElementById('export-bag')?.addEventListener('click', exportBag);
    dlg?.addEventListener('click', (e) => {
      const r = dlg.getBoundingClientRect();
      if (e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom) dlg.close();
    });
  }

  /* ---------- Image helpers ---------- */
  function watchDecode(img) {
    const done = () => img.classList.add('is-decoded');
    const mark = () => {
      if (img.decode) img.decode().then(done, () => { if (img.naturalWidth) done(); });
      else done();
    };
    if (img.complete && img.naturalWidth) mark();
    else img.addEventListener('load', mark, { once: true });
  }

  const SHEET_VARS = ['--rw-panel', '--rw-text', '--rw-muted', '--rw-line', '--rw-accent', '--rw-on-accent', '--rw-btn-bg', '--rw-btn-fg',
    '--rw-btn-radius', '--rw-pill-radius', '--rw-bar-r', '--rw-thumb-radius', '--rw-pt-size', '--rw-price', '--rw-opt', '--rw-ease',
    '--rw-ease-sheet', '--rw-ease-spring'];

  /* ======================================================================
     <runway-section>
     ====================================================================== */
  class RunwaySection extends HTMLElement {
    connectedCallback() {
      if (this._ready) return;
      this._ready = true;
      if (!COLLECTIONS[this.dataset.collection]) this.dataset.collection = location.hash === '#women' ? 'women' : 'men';
      this.collection = this.dataset.collection;
      this.innerHTML = sectionHTML(COLLECTIONS[this.collection], this.collection);
      this.setup();
      this.animateSwitch();
    }

    /* Men / Women: swap in a fresh section so every part (ring, panel, pickers) starts clean. */
    switchCollection(next) {
      if (next === this.collection || !COLLECTIONS[next]) return;
      const el = document.createElement('runway-section');
      const runtime = ['rw--js', 'is-revealed', 'rw--still', 'is-playing', 'rw--cursor', 'rw--zoom', 'rw--dragging', 'rw--picking', 'rw--swap'];
      for (const a of this.attributes) el.setAttribute(a.name, a.value);
      runtime.forEach((c) => el.classList.remove(c));
      el.dataset.collection = next;
      el.dataset.from = this.collection;
      const hadFocus = this.contains(document.activeElement);
      this.replaceWith(el);
      try { history.replaceState(null, '', next === 'women' ? '#women' : '#looks'); } catch (_) { /* ignore */ }
      if (hadFocus) el.querySelector(`[data-rw-collection="${next}"]`)?.focus({ preventScroll: true });
    }

    animateSwitch() {
      const from = this.dataset.from;
      if (!from) return;
      delete this.dataset.from;
      this.classList.add('rw--swap');
      const seg = this.$('.rw__seg');
      seg.dataset.active = from;                       // slide the pill from the old side
      requestAnimationFrame(() => requestAnimationFrame(() => { seg.dataset.active = this.collection; }));
    }

    disconnectedCallback() { this.teardown(); }

    $(s, r = this) { return r.querySelector(s); }
    $$(s, r = this) { return [...r.querySelectorAll(s)]; }

    /* ---------- Setup ---------- */
    setup() {
      this.stage = this.$('[data-rw-stage]');
      this.actors = this.$('[data-rw-actors]');
      this.panel = this.$('.rw__panel');
      const originals = this.$$('.rw__model', this.actors);
      this.n = originals.length;
      this.N = this.n * Math.ceil(8 / this.n);
      for (let a = this.n; a < this.N; a++) {
        const c = originals[a % this.n].cloneNode(true);
        c.setAttribute('data-rw-clone', '');
        c.querySelectorAll('img').forEach((im) => { im.loading = 'lazy'; });
        this.actors.append(c);
      }
      this.bodies = this.$$('.rw__model', this.actors).map((el, a) => {
        el.dataset.body = a;
        return { el, a, look: a % this.n, w: 0, x: 0, v: 0, g: 0, goal: 0, prevGoal: null, trip: false, from: 0, blur: -1, hit: el.querySelector('.rw__hit') };
      });
      this.heroes = this.$$('[data-rw-hero]');
      this.ticks = this.$$('[data-rw-tick]');
      this.panels = this.$$('[data-rw-panel]');
      this.live = this.$('[data-rw-live]');
      this.pieces = this.$('[data-rw-pieces]');
      this.autoBtn = this.$('[data-rw-auto]');
      this.lb = this.$('[data-rw-lb]');
      this.lbStage = this.$('[data-rw-lb-stage]');
      this.cursor = this.$('[data-rw-cursor]');

      this.speed = +this.dataset.speed || 5000;
      this.K = 95;
      this.C = 2 * Math.sqrt(this.K);
      this.blurOn = this.dataset.blur === 'true';
      this.index = 0; this.target = 0; this.cur = 0; this.vel = 0;
      this.visible = false; this.revealed = false; this.still = null;
      this.playing = false; this.engaged = false; this.panelHover = false; this.zoomed = false;
      this.dragging = false; this.drag = null; this.suppressUntil = 0;
      this.wheelAcc = 0; this.wheelLock = 0;
      this.raf = 0; this.lastT = 0; this.timer = 0;

      this.$$('.rw__item').forEach((card) => {
        card._picker = card.querySelector('[data-rw-picker]');
        if (!card._picker) return;            // display-only rows (no size picker)
        card._picker._card = card;
        card._add = card.querySelector('[data-rw-add]');
        card._variants = JSON.parse(card._picker.querySelector('[data-rw-variants]').textContent);
        this.updatePicker(card, false);
      });

      this.classList.add('rw--js');
      this.$$('img[data-model-image]').forEach(watchDecode);
      this.heroes.forEach((h, i) => this.probeFeet(i, h.dataset.probe));

      this.bind();
      this.measure();

      const start = isReduced() ? 0 : 1.15;
      this.cur = this.target - start;
      this.bodies.forEach((b) => {
        const g = mod(b.a - this.target, this.N);
        b.goal = g; b.prevGoal = g; b.x = b.g = g + start;
      });
      this.setStill(false);
      this.setIndex(0, true);
      this.render();

      this.io = new IntersectionObserver((es) => {
        this.visible = es[es.length - 1].isIntersecting;
        if (this.visible) this.kick();
      }, { threshold: 0 });
      this.io.observe(this);

      this.setupReveal();
      this.setupCursor();
      if (this.dataset.autoplay === 'true' && !isReduced()) this.play(true);
    }

    bind() {
      this._onClick = (e) => this.onClick(e);
      this._onChange = (e) => this.onChange(e);
      this._onKey = (e) => this.onKey(e);
      this.addEventListener('click', this._onClick);
      this.addEventListener('change', this._onChange);
      this.addEventListener('keydown', this._onKey);

      this.stage.addEventListener('click', (e) => {
        if (performance.now() < this.suppressUntil) { e.preventDefault(); e.stopPropagation(); }
      }, true);
      this.stage.addEventListener('pointerdown', (e) => this.onDown(e));
      this.stage.addEventListener('pointermove', (e) => this.onMove(e));
      this.stage.addEventListener('pointerup', (e) => this.onUp(e));
      this.stage.addEventListener('pointercancel', (e) => this.onUp(e));
      this.stage.addEventListener('wheel', (e) => this.onWheel(e), { passive: false });

      this.panel.addEventListener('pointerenter', (e) => { if (e.pointerType === 'mouse') this.panelHover = true; });
      this.panel.addEventListener('pointerleave', (e) => {
        if (e.pointerType !== 'mouse') return;
        this.panelHover = false; this.restartBar();
      });
      this.panel.addEventListener('pointerover', (e) => {
        if (e.pointerType !== 'mouse') return;
        const card = e.target.closest('.rw__item');
        if (card && !card.classList.contains('is-hot')) this.hot(+card.dataset.rwCard);
      });
      this.panel.addEventListener('pointerout', (e) => {
        if (e.pointerType !== 'mouse') return;
        const card = e.target.closest('.rw__item');
        if (card && !(e.relatedTarget && card.contains(e.relatedTarget))) this.clearHot();
      });

      this._onResize = () => { clearTimeout(this._rt); this._rt = setTimeout(() => this.measure(), 120); };
      window.addEventListener('resize', this._onResize);
      this.ro = new ResizeObserver(() => this.measure());
      this.ro.observe(this.stage);
      this._onVis = () => { if (!document.hidden) { this.kick(); this.restartBar(); } };
      document.addEventListener('visibilitychange', this._onVis);
    }

    teardown() {
      cancelAnimationFrame(this.raf); this.raf = 0;
      cancelAnimationFrame(this._craf);
      clearTimeout(this.timer); clearTimeout(this._rt); clearTimeout(this.lbTimer);
      this.io?.disconnect(); this.rio?.disconnect(); this.ro?.disconnect();
      window.removeEventListener('resize', this._onResize);
      document.removeEventListener('visibilitychange', this._onVis);
      if (this.sheetCard) this.closePicker(this.sheetCard);
      this.host?.remove(); this.host = null;
      this._ready = false;
    }

    setupReveal() {
      if (isReduced()) { this.classList.add('is-revealed'); this.revealed = true; this.kick(); return; }
      this.rio = new IntersectionObserver((es) => {
        if (!es.some((e) => e.isIntersecting)) return;
        this.rio.disconnect();
        requestAnimationFrame(() => requestAnimationFrame(() => {
          this.classList.add('is-revealed');
          this.revealed = true;
          this.kick();
        }));
      }, { threshold: 0, rootMargin: '0px 0px -22% 0px' });
      this.rio.observe(this);
    }

    headerHeight() {
      let h = 0;
      new Set(document.querySelectorAll('.shopify-section-group-header-group, #shopify-section-header, #shopify-section-announcement-bar')).forEach((el) => {
        if (el.contains(this) || getComputedStyle(el).display === 'none') return;
        h += el.getBoundingClientRect().height;
      });
      return h;
    }

    /* ---------- Measure ---------- */
    measure() {
      const mobile = innerWidth <= 749;
      const switched = this.mobile !== undefined && mobile !== this.mobile;
      this.mobile = mobile;
      this.mode = mobile ? (this.dataset.mstyle || 'classic') : (this.dataset.style || 'ring');
      // Blurring every moving model each frame is heavy on phones: phones follow data-mblur.
      this.blurOn = (mobile ? this.dataset.mblur : this.dataset.blur) === 'true';
      if (switched) {
        if (!mobile) this.dockSheet();
        this.cur = this.target; this.vel = 0;
        this.bodies.forEach((b) => {
          const g = mod(b.a - this.target, this.N);
          b.goal = b.prevGoal = b.x = b.g = g; b.v = 0; b.trip = false;
        });
      }

      let frameH;
      if (mobile) {
        if (!this.vh || innerWidth !== this.vw || Math.abs(innerHeight - this.vh) >= 160) { this.vh = innerHeight; this.vw = innerWidth; }
        // No pieces panel on phones any more: the runway fills the screen below the header.
        frameH = Math.max(420, this.vh - this.headerHeight());
      } else {
        frameH = Math.max(380, innerHeight - this.headerHeight());
      }
      this.style.setProperty('--rw-frame-h', `${Math.round(frameH)}px`);

      const r = this.stage.getBoundingClientRect();
      this.W = r.width; this.H = r.height;
      if (!this.W || !this.H) return;
      const ring = this.mode === 'ring';
      // Models fill as much of the stage as possible: RING_FLOOR px below the feet, TOP_GAP px above the head.
      this.fs = ring ? 1.14 : 1;
      const modelH = ring
        ? Math.max(200, Math.round((this.H - RING_FLOOR - TOP_GAP) / this.fs))
        : Math.max(200, Math.round(this.H - (mobile ? 22 : 36) - TOP_GAP));
      this.modelH = modelH;
      const hx = ring ? 0.5 * this.W : (mobile ? 0.3 : 0.4) * this.W;
      const hy = ring ? RING_FLOOR : (mobile ? 22 : 36);
      const st = this.stage.style;
      st.setProperty('--rw-model-h', `${modelH}px`);
      st.setProperty('--rw-fs', this.fs);
      st.setProperty('--rw-hx', `${hx}px`);
      st.setProperty('--rw-hy', `${hy}px`);
      this.style.setProperty('--rw-ax', `${(hx / this.W * 100).toFixed(2)}%`);
      const w = modelH * 0.5625;
      this.bodies.forEach((b) => { b.w = w; });
      this.unit = ring
        ? Math.max(mobile ? 90 : 120, 0.3 * this.W)
        : Math.max(90, this.W * (mobile ? 0.32 : 0.125) * 1.6);
      this.updateRanks();
      this.render();
    }

    /* ---------- Placement ---------- */
    put(b, x, bottom, scale, op, blur, z) {
      const half = (b.w * scale) / 2;
      if (x + half < -4 || x - half > this.W + 4) op = 0;
      const st = b.el.style;
      st.transform = `translate3d(${x.toFixed(2)}px, ${(-bottom).toFixed(2)}px, 0) translateX(-50%) scale(${scale.toFixed(4)})`;
      st.opacity = op.toFixed(3);
      st.zIndex = z;
      st.visibility = op < 0.01 ? 'hidden' : '';
      st.pointerEvents = op < 0.5 ? 'none' : '';
      const bl = this.blurOn ? Math.round(blur * 10) / 10 : 0;
      if (bl !== b.blur) { b.blur = bl; st.filter = bl > 0.05 ? `blur(${bl}px)` : ''; }
    }

    render() {
      if (!this.W) return;
      if (this.mode === 'ring') this.renderRing(); else this.renderClassic();
    }

    renderRing() {
      const { W, H, N, fs, mobile } = this;
      const floor = H - RING_FLOOR, horizon = 0.36 * H, step = (2 * Math.PI) / N, TAU = 2 * Math.PI;
      // Size the ring to the models so the neighbours stand just beside the front model,
      // however wide the stage is (capped at the original proportions).
      const frontW = this.modelH * 0.5625 * fs;
      const R = Math.min((mobile ? 0.72 : 0.62) * W, (0.92 * frontW) / (Math.sin(step) * 0.96));
      const cx = 0.5 * W, P = 2.66 * R;
      for (const b of this.bodies) {
        let phi = mod((b.a - this.cur) * step, TAU);
        if (phi > Math.PI) phi -= TAU;
        const z = R * (1 - Math.cos(phi));
        const persp = P / (P + z);
        const sl = Math.abs(phi) / step;
        const scale = persp * (1 + (fs - 1) * clamp(1 - sl, 0, 1));
        const x = cx + R * Math.sin(phi) * persp;
        const feet = horizon + (floor - horizon) * persp;
        const blur = sl <= 1 ? 1.8 * sl : Math.min(1.8 + (sl - 1) * 2, 6.5);
        let op = clamp((Math.cos(phi) + 0.55) / 0.3, 0, 1);
        if (this.still && sl < 0.02) op = 0;
        this.put(b, x, H - feet, scale, op, blur, Math.round(scale * 1000));
      }
    }

    renderClassic() {
      const { W } = this;
      const P = this.mobile
        ? { ax: 0.3, ay: 22, sx: 0.32, sy: 22, sr: 0.76, ex: 0.55, d: 4 }
        : { ax: 0.4, ay: 36, sx: 0.125, sy: 58, sr: 0.76, ex: 0.38, d: 5 };
      for (const b of this.bodies) {
        let k = b.x, e = -1;
        if (b.trip) {
          const span = Math.abs(b.goal - b.from) || 1;
          const u = clamp(Math.abs(b.x - b.from) / span, 0, 1);
          if (b.goal > b.from) { if (u < 0.5) e = 2 * u * 1.4; else k = b.goal + 2 * (1 - u); }
          else { if (u < 0.5) k = b.from + 2 * u; else e = 2 * (1 - u) * 1.4; }
        } else if (k < 0) {
          e = Math.min(-k, 1.4);
        }
        if (e >= 0) {
          this.put(b, W * (P.ax - P.ex * e), P.ay - 22 * e, 1 + 0.14 * e, Math.max(0, 1 - 1.05 * e), 4 * Math.min(e, 1), 1100);
        } else {
          let op = k <= P.d - 1 ? 1 - 0.13 * k : Math.max(0, 0.61 * (P.d - k));
          if (this.still && Math.abs(k) < 0.02) op = 0;
          this.put(b, W * (P.ax + P.sx * k), P.ay + P.sy * k, Math.pow(P.sr, k), op, Math.min(0.9 * k, 3.2), 1000 - Math.round(10 * k));
        }
      }
    }

    /* ---------- Physics ---------- */
    stepRing(dt) {
      if (isReduced()) { this.cur = this.target; this.vel = 0; return false; }
      const h = dt / 3;
      for (let i = 0; i < 3; i++) {
        const acc = -this.K * (this.cur - this.target) - this.C * this.vel;
        this.vel += acc * h;
        this.cur += this.vel * h;
      }
      if (Math.abs(this.cur - this.target) <= 0.0005 && Math.abs(this.vel) <= 0.0005) {
        this.cur = this.target; this.vel = 0; return false;
      }
      return true;
    }

    stepClassic(dt) {
      let moving = false;
      const N = this.N, h = dt / 3;
      for (const b of this.bodies) {
        const goal = mod(b.a - this.target, N);
        if (b.prevGoal !== null && Math.abs(goal - b.prevGoal) > N / 2) { b.trip = true; b.from = b.x; }
        b.prevGoal = goal; b.goal = goal;
        if (isReduced()) { b.x = b.g = goal; b.v = 0; b.trip = false; continue; }
        const tau = this.dragging ? 0.016 : b.trip ? 0.1 : 0.03 + 0.04 * Math.min(goal, 4);
        b.g += (goal - b.g) * (1 - Math.exp(-dt / tau));
        for (let i = 0; i < 3; i++) {
          const acc = -this.K * (b.x - b.g) - this.C * b.v;
          b.v += acc * h;
          b.x += b.v * h;
        }
        if (b.trip && Math.abs(b.x - goal) < 0.02) b.trip = false;
        if (Math.abs(b.x - goal) < 0.0006 && Math.abs(b.v) < 0.0006 && Math.abs(b.g - goal) < 0.0006) {
          b.x = b.g = goal; b.v = 0; b.trip = false;
        } else moving = true;
      }
      return moving;
    }

    kick() {
      if (this.raf || !this.visible || document.hidden || !this.revealed) return;
      this.raf = requestAnimationFrame((t) => this.frame(t));
    }

    frame(t) {
      this.raf = 0;
      const dt = this.lastT ? Math.min(0.034, (t - this.lastT) / 1000) : 1 / 60;
      this.lastT = t;
      const moving = this.mode === 'ring' ? this.stepRing(dt) : this.stepClassic(dt);
      if (moving || this.dragging) {
        this.setStill(false);
        this.render();
        if (this.visible && !document.hidden) this.raf = requestAnimationFrame((tt) => this.frame(tt));
        else this.lastT = 0;
      } else {
        this.setStill(true);
        this.render();
        this.lastT = 0;
      }
    }

    setStill(v) {
      if (this.still === v) return;
      this.still = v;
      this.classList.toggle('rw--still', v);
    }

    /* ---------- Index ---------- */
    rankOf(b, t = Math.round(this.target)) {
      let k = mod(b.a - t, this.N);
      if (this.mode === 'ring' && k > this.N / 2) k -= this.N;
      return k;
    }

    updateRanks() {
      const lim = this.mode === 'ring' ? 2 : 3;
      for (const b of this.bodies) {
        const k = this.rankOf(b);
        const ok = k !== 0 && Math.abs(k) <= lim;
        b.hit.tabIndex = ok ? 0 : -1;
        if (ok) b.el.removeAttribute('aria-hidden'); else b.el.setAttribute('aria-hidden', 'true');
      }
    }

    setIndex(i, first = false) {
      i = mod(i, this.n);
      const prev = this.index;
      this.index = i;
      this.updateRanks();
      this.kick();
      if (!first && i === prev) { this.restartBar(); return; }

      if (!first) {
        this.closeZoom();
        if (this.mobile) this.closeSheet();
      }
      this.style.setProperty('--rw-progress', ((i + 1) / this.n).toFixed(3));

      this.heroes.forEach((h, j) => {
        h.classList.toggle('is-on', j === i);
        h.classList.toggle('was', j === prev && j !== i);
        h.setAttribute('aria-hidden', j !== i);
        h.querySelector('[data-rw-zoom]').tabIndex = j === i ? 0 : -1;
      });

      if (!first && !isReduced()) {
        this.stage.classList.remove('is-sweep');
        void this.stage.offsetWidth;
        this.stage.classList.add('is-sweep');
      }
      if (!first) this.live.textContent = this.heroes[i].dataset.label;

      this.ticks.forEach((t, j) => {
        t.setAttribute('aria-current', j === i);
        t.classList.toggle('is-past', j < i);
      });

      this.panels.forEach((p, j) => { p.hidden = j !== i; if (!first) p.classList.remove('is-in'); });
      const panel = this.panels[i];
      if (!first) { void panel.offsetWidth; panel.classList.add('is-in'); }

      const tpl = panel.querySelector('template[data-rw-pieces-text]');
      this.pieces.textContent = tpl ? tpl.content.textContent.trim() : '';
      if (!first) {
        this.pieces.classList.remove('is-swap');
        void this.pieces.offsetWidth;
        this.pieces.classList.add('is-swap');
      }
      this.clearHot();
      this.restartBar();
    }

    moveTo(T) {
      this.target = T;
      this.setStill(false);
      this.setIndex(mod(T, this.n));
    }

    next() { this.moveTo(Math.round(this.target) + 1); }
    prev() { this.moveTo(Math.round(this.target) - 1); }
    go(i) {
      let d = mod(i - this.index, this.n);
      if (d > this.n / 2) d -= this.n;
      this.moveTo(Math.round(this.target) + d);
    }

    /* ---------- Autoplay ---------- */
    play(on) {
      this.playing = on;
      this.classList.toggle('is-playing', on);
      this.autoBtn.setAttribute('aria-pressed', on);
      this.restartBar();
    }

    engage() {
      if (this.engaged) return;
      this.engaged = true;
      this.play(false);
    }

    restartBar() {
      clearTimeout(this.timer);
      this.ticks.forEach((t) => t.classList.remove('is-run'));
      if (!this.playing) return;
      const t = this.ticks[this.index];
      void t.offsetWidth;
      t.classList.add('is-run');
      this.timer = setTimeout(() => this.onTimer(), this.speed);
    }

    onTimer() {
      if (this.playing && this.visible && !this.dragging && !document.hidden && !this.panelHover && !this.zoomed && !this.engaged) this.next();
      else this.restartBar();
    }

    /* ---------- Pointer ---------- */
    onDown(e) {
      if (this.zoomed) return;
      if (e.pointerType === 'mouse' && e.button !== 0) return;
      this.drag = { x: e.clientX, y: e.clientY, t: this.target, id: e.pointerId, samples: [{ x: e.clientX, time: e.timeStamp }], active: false, dead: false };
    }

    onMove(e) {
      const d = this.drag;
      if (!d || e.pointerId !== d.id || d.dead) return;
      if (e.pointerType === 'mouse' && !(e.buttons & 1)) { this.onUp(e); return; }
      const dx = e.clientX - d.x, dy = e.clientY - d.y;
      if (!d.active) {
        if (Math.abs(dx) > 8 && Math.abs(dx) > 1.2 * Math.abs(dy)) {
          d.active = true;
          this.dragging = true;
          this.classList.add('rw--dragging');
          this.cursor?.classList.remove('is-view', 'is-link');
          try { this.stage.setPointerCapture(d.id); } catch (_) { /* ignore */ }
          this.setStill(false);
        } else {
          if (Math.abs(dy) > 10) d.dead = true;
          return;
        }
      }
      d.samples.push({ x: e.clientX, time: e.timeStamp });
      if (d.samples.length > 6) d.samples.shift();
      this.target = d.t - dx / this.unit;
      this.kick();
    }

    onUp(e) {
      const d = this.drag;
      if (!d || e.pointerId !== d.id) return;
      this.drag = null;
      if (!d.active) return;
      this.dragging = false;
      this.classList.remove('rw--dragging');
      this.suppressUntil = performance.now() + 60;
      const s = d.samples, f = s[0], l = s[s.length - 1];
      const vx = l.time > f.time ? (l.x - f.x) / (l.time - f.time) : 0;
      const dx = l.x - d.x;
      const sign = -1;
      const from = Math.round(d.t);
      if (this.mobile) {
        if (Math.abs(dx) > 30 || Math.abs(vx) > 0.3) this.moveTo(from + sign * (dx > 0 ? 1 : -1));
        else this.moveTo(from);
      } else {
        let i = Math.round(this.target + (sign * vx * 160) / this.unit);
        if (i === from && Math.abs(vx) > 0.3) i = from + (vx < 0 ? 1 : -1);
        this.moveTo(clamp(i, from - 2, from + 2));
      }
    }

    onWheel(e) {
      if (Math.abs(e.deltaX) <= Math.abs(e.deltaY)) return;
      e.preventDefault();
      if (performance.now() < this.wheelLock) return;
      this.wheelAcc += e.deltaX;
      if (Math.abs(this.wheelAcc) > 45) {
        if (this.wheelAcc > 0) this.next(); else this.prev();
        this.wheelAcc = 0;
        this.wheelLock = performance.now() + 520;
      }
    }

    /* ---------- Cursor ---------- */
    setupCursor() {
      if (!matchMedia('(hover: hover) and (pointer: fine)').matches) { this.cursor.remove(); this.cursor = null; return; }
      this.classList.add('rw--cursor');
      const cur = this.cursor;
      let x = 0, y = 0, tx = 0, ty = 0, on = false;
      const paint = () => { cur.style.transform = `translate3d(${x.toFixed(1)}px, ${y.toFixed(1)}px, 0)`; };
      const loop = () => {
        const f = isReduced() ? 1 : 0.18;
        x += (tx - x) * f; y += (ty - y) * f;
        if (Math.hypot(tx - x, ty - y) < 0.2) { x = tx; y = ty; this._craf = 0; }
        else this._craf = requestAnimationFrame(loop);
        paint();
      };
      this.stage.addEventListener('pointermove', (e) => {
        if (e.pointerType !== 'mouse') return;
        const r = this.stage.getBoundingClientRect();
        tx = e.clientX - r.left; ty = e.clientY - r.top;
        if (!on) { on = true; x = tx; y = ty; paint(); cur.classList.add('is-on'); }
        const t = e.target;
        cur.classList.toggle('is-view', !this.dragging && !!t.closest('.rw__zoom'));
        cur.classList.toggle('is-link', !this.dragging && !!t.closest('.rw__pin, .rw__hit'));
        if (!this._craf) this._craf = requestAnimationFrame(loop);
      });
      this.stage.addEventListener('pointerleave', () => {
        on = false;
        cur.classList.remove('is-on', 'is-link', 'is-view');
      });
    }

    /* ---------- Clicks & keys ---------- */
    onClick(e) {
      const t = e.target;
      const c = (s) => t.closest(s);
      if (c('.rw__panel, .rw-sheet-host') && c('button, a, input, select, label')) this.engage();
      let el;
      if ((el = c('[data-rw-collection]'))) { this.switchCollection(el.dataset.rwCollection); return; }
      if (c('[data-rw-pick-close]')) { this.closeSheet(true); return; }
      if (c('[data-rw-zoom-close]')) { this.closeZoom(); return; }
      if (this.zoomed && (t === this.lb || t === this.lbStage)) { this.closeZoom(); return; }
      if (c('[data-rw-zoom]')) { this.openZoom(); return; }
      if (c('[data-rw-next]')) { this.next(); return; }
      if (c('[data-rw-prev]')) { this.prev(); return; }
      if ((el = c('[data-rw-tick]'))) { this.go(+el.dataset.rwTick); return; }
      if (c('[data-rw-auto]')) { if (!this.playing) this.engaged = false; this.play(!this.playing); return; }
      if ((el = c('[data-rw-pin]'))) { this.engage(); this.hot(+el.dataset.rwPin, true); return; }
      if ((el = c('[data-rw-go]'))) {
        const b = this.bodies[+el.closest('.rw__model').dataset.body];
        const k = this.rankOf(b);
        if (k !== 0 && Math.abs(k) < 6) this.moveTo(Math.round(this.target) + k);
        else if (k === 0) this.openZoom();
        return;
      }
      if ((el = c('[data-rw-confirm]'))) {
        const card = el.closest('[data-rw-picker]')._card;
        card.dataset.touched = '1';
        this.addCards([card]);
        return;
      }
      if ((el = c('[data-rw-add]'))) {
        const card = el.closest('.rw__item');
        if (card.classList.contains('is-added') || card.classList.contains('is-loading')) return;
        if (card.classList.contains('is-picking')) this.closePicker(card); else this.openPicker(card);
        return;
      }
      if ((el = c('[data-rw-all]'))) { this.addAll(el.closest('.rw__look-panel')); }
    }

    onChange(e) {
      const input = e.target.closest('input[data-rw-option]');
      if (!input) return;
      this.engage();
      this.updatePicker(input.closest('[data-rw-picker]')._card, true);
    }

    onKey(e) {
      if (e.key === 'Escape') {
        if (this.sheetCard) { e.preventDefault(); this.closeSheet(true); return; }
        if (this.zoomed) { e.preventDefault(); this.closeZoom(); }
        return;
      }
      if (e.target === this.stage) {
        if (e.key === 'ArrowRight') { e.preventDefault(); this.next(); }
        else if (e.key === 'ArrowLeft') { e.preventDefault(); this.prev(); }
      }
    }

    /* ---------- Hot linking ---------- */
    clearHot() {
      this.$$('.is-hot').forEach((el) => el.classList.remove('is-hot'));
    }

    hot(n, scroll = false) {
      this.clearHot();
      const scope = this.zoomed ? this.lbStage : this.heroes[this.index];
      scope.querySelector(`[data-rw-pin="${n}"]`)?.classList.add('is-hot');
      const card = this.panels[this.index].querySelector(`[data-rw-card="${n}"]`);
      if (!card) return;
      card.classList.add('is-hot');
      if (scroll) this.revealCard(card);
    }

    revealCard(card) {
      const list = card.parentElement;
      const behavior = isReduced() ? 'auto' : 'smooth';
      if (list.scrollWidth > list.clientWidth + 1) {
        const left = list.scrollLeft + card.getBoundingClientRect().left - list.getBoundingClientRect().left - 20;
        list.scrollTo({ left, behavior });
      } else if (list.scrollHeight > list.clientHeight + 1) {
        list.scrollTo({ top: card.offsetTop - list.offsetTop - 12, behavior });
      } else {
        const r = card.getBoundingClientRect();
        if (r.top < 0 || r.bottom > innerHeight - 140) window.scrollBy({ top: r.top - 0.3 * innerHeight, behavior });
      }
    }

    /* ---------- Pickers ---------- */
    updatePicker(card, touched) {
      const picker = card._picker, vs = card._variants;
      const sets = [...picker.querySelectorAll('.rw__opt')];
      const sel = sets.map((f) => f.querySelector('input:checked')?.value);
      sets.forEach((f, idx) => f.querySelectorAll('input').forEach((inp) => {
        const ok = vs.some((v) => v.a && v.o[idx] === inp.value && v.o.every((o, j) => j === idx || o === sel[j]));
        inp.closest('.rw__pill').classList.toggle('is-unavailable', !ok);
      }));
      const match = vs.find((v) => v.a && v.o.every((o, j) => o === sel[j]));
      const btn = picker.querySelector('[data-rw-confirm]');
      const lab = btn.querySelector('[data-rw-confirm-label]');
      btn.disabled = !match;
      lab.textContent = match ? lab.dataset.add : (this.dataset.msgSoldout || 'Sold out');
      card.dataset.selected = match ? match.id : '';
      if (touched) card.dataset.touched = '1';
    }

    openPicker(card, { focus = true, reveal = true } = {}) {
      if (this.mobile) {
        if (this.sheetCard && this.sheetCard !== card) this.closePicker(this.sheetCard);
        this.mountSheet(card);
      }
      card._picker.hidden = false;
      card.classList.add('is-picking');
      card._add.setAttribute('aria-expanded', 'true');
      if (focus) {
        const r = card._picker.querySelector('input:checked') || card._picker.querySelector('input');
        r?.focus({ preventScroll: true });
      }
      if (!this.mobile && reveal) this.revealCard(card);
    }

    closePicker(card) {
      card._picker.hidden = true;
      if (this.sheetCard === card) this.unmountSheet();
      card.classList.remove('is-picking');
      if (!card.classList.contains('is-added')) card._add.setAttribute('aria-expanded', 'false');
    }

    closeSheet(focusBack = false) {
      const card = this.sheetCard;
      if (!card) return;
      this.closePicker(card);
      if (focusBack) card._add.focus({ preventScroll: true });
    }

    mountSheet(card) {
      if (!this.host) {
        const host = document.createElement('div');
        host.className = 'rw-sheet-host';
        host.innerHTML = '<button type="button" class="rw__pick-scrim" data-rw-pick-close tabindex="-1" aria-hidden="true"></button>';
        host.addEventListener('click', this._onClick);
        host.addEventListener('change', this._onChange);
        host.addEventListener('keydown', this._onKey);
        document.body.append(host);
        this.host = host;
      }
      const cs = getComputedStyle(this);
      SHEET_VARS.forEach((v) => this.host.style.setProperty(v, cs.getPropertyValue(v)));
      this.host.style.fontFamily = cs.fontFamily;
      this.host.style.color = cs.color;
      this.host.append(card._picker);
      this.host.classList.add('is-open');
      this.sheetCard = card;
      this.classList.add('rw--picking');
    }

    unmountSheet() {
      const card = this.sheetCard;
      if (!card) return;
      card.append(card._picker);
      this.host?.classList.remove('is-open');
      this.sheetCard = null;
      this.classList.remove('rw--picking');
    }

    /* Viewport grew past 749px while a sheet was open: keep the picker open, inline. */
    dockSheet() {
      if (this.sheetCard) this.unmountSheet();
    }

    /* ---------- Adding ---------- */
    markAdded(card) {
      card.classList.add('is-added');
      this.closePicker(card);
      card._add.setAttribute('aria-label', card._add.dataset.addedLabel);
      card._add.removeAttribute('aria-expanded');
      if (navigator.vibrate && !isReduced()) { try { navigator.vibrate(12); } catch (_) { /* ignore */ } }
    }

    async addCards(cards) {
      if (!cards.length) return;
      const panel = cards[0].closest('.rw__look-panel');
      const msg = panel.querySelector('[data-rw-msg]');
      const items = cards.map((c) => ({ id: +c.dataset.selected, quantity: 1 }));
      cards.forEach((c) => c.classList.add('is-loading'));
      try {
        if (!isReduced()) await new Promise((r) => setTimeout(r, 320));
        await Bag.add(items);
        cards.forEach((c) => c.classList.remove('is-loading'));
        cards.forEach((c) => this.markAdded(c));
      } catch (err) {
        cards.forEach((c) => c.classList.remove('is-loading'));
        msg.textContent = (err && err.message) || this.dataset.msgError;
      }
      this.checkComplete(panel);
    }

    async addAll(panel) {
      if (panel.classList.contains('is-complete')) return;
      const cta = panel.querySelector('[data-rw-all]');
      if (cta.classList.contains('is-loading')) return;
      const msg = panel.querySelector('[data-rw-msg]');
      msg.textContent = '';
      const cards = [...panel.querySelectorAll('.rw__item')].filter((c) => !c.classList.contains('is-added'));
      const ready = cards.filter((c) => c.dataset.touched === '1' && c.dataset.selected);
      const pending = cards.filter((c) => !ready.includes(c));
      if (ready.length) {
        cta.classList.add('is-loading');
        await this.addCards(ready);
        cta.classList.remove('is-loading');
      }
      if (pending.length) {
        const open = this.mobile ? pending.slice(0, 1) : pending;
        open.forEach((c, j) => { if (!c.classList.contains('is-picking')) this.openPicker(c, { focus: j === 0, reveal: false }); });
        if (!this.mobile) this.revealCard(pending[0]);
        msg.textContent = (this.dataset.msgChoose || 'Pick a size for: [items]').replace('[items]', pending.map((c) => c.dataset.title).join(', '));
      }
    }

    checkComplete(panel) {
      const cards = [...panel.querySelectorAll('.rw__item')];
      if (cards.length >= 2 && cards.every((c) => c.classList.contains('is-added'))) {
        panel.classList.add('is-complete');
        panel.querySelector('[data-rw-msg]').textContent = '';
      }
    }

    /* ---------- "View look" popup ---------- */
    flip(a, b) {
      return `translate3d(${a.left - b.left}px, ${a.bottom - b.bottom}px, 0) scale(${a.height / b.height})`;
    }

    openZoom() {
      if (this.zoomed) return;
      this.engage();
      this.clearHot();
      const hero = this.heroes[this.index];
      const srcFig = hero.querySelector('.rw__figure');
      const wrap = document.createElement('div');
      wrap.className = 'rw__lb-model';
      wrap.append(hero.querySelector('.rw__shadow').cloneNode(true));
      const fig = srcFig.cloneNode(true);
      wrap.append(fig);
      fig.querySelector('[data-rw-zoom]')?.remove();
      fig.querySelectorAll('.rw__pin').forEach((p) => { p.tabIndex = 0; });
      const foot = hero.style.getPropertyValue('--rw-foot');
      if (foot) wrap.style.setProperty('--rw-foot', foot);

      clearTimeout(this.lbTimer);
      this.lbStage.replaceChildren(wrap);
      const sr = this.lbStage.getBoundingClientRect();
      const h = Math.max(160, Math.min(sr.height, sr.width / 0.5625));
      wrap.style.setProperty('--rw-model-h', `${h}px`);
      fig.querySelectorAll('img').forEach((im) => {
        im.loading = 'eager';
        im.sizes = `${Math.round(h * 0.5625)}px`;
        im.classList.add('is-decoded');
      });
      this.$('[data-rw-lb-kicker]').textContent = `${this.lb.dataset.word || 'Look'} ${pad(this.index + 1)}`;
      this.$('[data-rw-lb-name]').textContent = hero.dataset.name;

      this.zoomed = true;
      this.zoomIndex = this.index;
      if (!isReduced()) {
        const a = srcFig.getBoundingClientRect(), b = fig.getBoundingClientRect();
        wrap.style.transition = 'none';
        wrap.style.transformOrigin = '0 100%';
        wrap.style.transform = this.flip(a, b);
        void wrap.offsetWidth;
        wrap.style.transition = '';
        wrap.style.transform = '';
      }
      this.classList.add('rw--zoom');
      this.lb.setAttribute('aria-hidden', 'false');
      this.$('[data-rw-zoom-close]').focus({ preventScroll: true });
    }

    closeZoom() {
      if (!this.zoomed) return;
      this.zoomed = false;
      const wrap = this.lbStage.firstElementChild;
      if (wrap && !isReduced()) {
        const a = this.heroes[this.zoomIndex].querySelector('.rw__figure').getBoundingClientRect();
        const b = wrap.querySelector('.rw__figure').getBoundingClientRect();
        wrap.style.transformOrigin = '0 100%';
        wrap.style.transform = this.flip(a, b);
      }
      const hadFocus = this.lb.contains(document.activeElement);
      this.classList.remove('rw--zoom');
      this.lb.setAttribute('aria-hidden', 'true');
      clearTimeout(this.lbTimer);
      this.lbTimer = setTimeout(() => this.lbStage.replaceChildren(), 950);
      this.clearHot();
      if (hadFocus) this.stage.focus({ preventScroll: true });
    }

    /* ---------- Feet detection ---------- */
    probeFeet(i, url) {
      const img = new Image();
      img.crossOrigin = 'anonymous';
      img.decoding = 'async';
      img.onload = () => {
        try {
          const w = 48, h = Math.max(1, Math.round((w * img.naturalHeight) / img.naturalWidth));
          const cv = document.createElement('canvas');
          cv.width = w; cv.height = h;
          const ctx = cv.getContext('2d', { willReadFrequently: true });
          ctx.drawImage(img, 0, 0, w, h);
          const d = ctx.getImageData(0, 0, w, h).data;
          let last = -1;
          outer: for (let y = h - 1; y >= 0; y--) {
            for (let x = 0; x < w; x++) if (d[(y * w + x) * 4 + 3] > 40) { last = y; break outer; }
          }
          if (last < 0) return;
          const f = clamp((h - 1 - last) / h, 0, 0.4);
          if (!f) return;
          const v = f.toFixed(4);
          this.heroes[i].style.setProperty('--rw-foot', v);
          this.bodies.forEach((b) => { if (b.look === i) b.el.style.setProperty('--rw-foot', v); });
        } catch (_) { /* tainted canvas: keep offset 0 */ }
      };
      img.src = url;
    }
  }

  customElements.define('runway-section', RunwaySection);
  setupBagUI();
})();
