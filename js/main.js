// Page behaviour: renders product cards from data.js, the product detail modal, and the enquiry form.
const onRequest = '<span class="on-request">On request</span>';
const val = v => v || onRequest;
const byCat = c => PRODUCTS.filter(p => !c || p.cat === c);
const find = slug => PRODUCTS.find(p => p.slug === slug);

const card = (p, i = 0) => `
  <div class="col-sm-6 col-lg-4 col-xl-3" style="--i:${i}">
    <article class="card-soft product-card">
      <div class="thumb"><img src="${p.img}" alt="${p.name} granules" loading="lazy" width="400" height="300"></div>
      <div class="body">
        <span class="chip chip-navy align-self-start mb-2">${CATEGORIES[p.cat].label}</span>
        <h3>${p.name}</h3>
        <p class="small text-muted mb-3">Al₂O₃ <b>${p.al}</b> · Fe₂O₃ ${p.fe}</p>
        <div class="d-flex gap-2 mt-auto">
          <a class="btn btn-navy btn-sm flex-grow-1" href="products.html#${p.slug}" data-detail="${p.slug}">View details</a>
          <a class="btn btn-wa btn-sm" href="${waLink(productEnquiry(p))}" target="_blank" rel="noopener" aria-label="Enquire about ${p.name} on WhatsApp"><i class="bi bi-whatsapp" aria-hidden="true"></i></a>
        </div>
      </div>
    </article>
  </div>`;

// ---- Home: category tiles + featured products
const catBox = document.getElementById('categories');
if (catBox) catBox.innerHTML = Object.entries(CATEGORIES).map(([k, c]) => `
  <div class="col-sm-6 col-lg-3"><a class="card-soft p-4" href="products.html?cat=${k}">
    <div class="icon-tile"><i class="bi ${c.icon}" aria-hidden="true"></i></div>
    <h3 class="h5">${c.label}</h3><p class="small text-muted mb-2">${c.blurb}</p>
    <span class="small fw-semibold text-success">${byCat(k).length} product${byCat(k).length > 1 ? 's' : ''} <i class="bi bi-arrow-right" aria-hidden="true"></i></span>
  </a></div>`).join('');

const featBox = document.getElementById('featured');
if (featBox) featBox.innerHTML = ['wfa', 'wta', 'dense-alumina-85', 'castable-grog-70'].map((s, i) => card(find(s), i)).join('');

// ---- Home: hero spec panel. Cycles through every grade in the catalogue (pauses on hover/focus).
const heroSpec = document.getElementById('hero-spec');
if (heroSpec) {
  const top = v => { const n = (String(v).match(/[\d.]+/g) || []).pop(); return n ? Math.min(100, +n) : 0; };
  let idx = 0, timer = null;
  const reduceMotion = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const render = i => {
    idx = (i + PRODUCTS.length) % PRODUCTS.length;
    const p = PRODUCTS[idx];
    heroSpec.innerHTML = `
      <div class="sp-body">
        <div class="sp-head"><span>featured grade</span><span>${CATEGORIES[p.cat].label.toLowerCase()}</span></div>
        <div class="sp-name">${p.name}</div>
        <div class="sp-full">${p.full || '&nbsp;'}</div>
        <div class="sp-row"><span>Al<sub>2</sub>O<sub>3</sub></span>${p.al ? `<div class="sp-bar"><i style="--w:${top(p.al)}%"></i></div>` : '<div></div>'}<b>${val(p.al)}</b></div>
        <div class="sp-row plain"><span>Fe<sub>2</sub>O<sub>3</sub></span><b>${val(p.fe)}</b></div>
        <div class="sp-row plain"><span>AP</span><b>${val(p.ap)}</b></div>
        <div class="sp-row plain"><span>BD</span><b>${val(p.bd)}</b></div>
        <div class="sp-row plain"><span>Fraction</span><b>${val(p.fraction)}</b></div>
      </div>
      <div class="sp-foot">
        <div class="sp-dots" role="group" aria-label="Choose a grade">${PRODUCTS.map((q, k) => `<button type="button" class="${k === idx ? 'on' : ''}" data-i="${k}" aria-label="Show ${q.name}"></button>`).join('')}</div>
        <a href="products.html#${p.slug}">full specification <span aria-hidden="true">→</span></a>
      </div>`;
  };
  const swap = i => {
    if (reduceMotion) return render(i);
    const body = heroSpec.querySelector('.sp-body');
    if (body) body.classList.add('out');
    setTimeout(() => render(i), 260);
  };
  const start = () => { if (!reduceMotion) { clearInterval(timer); timer = setInterval(() => swap(idx + 1), 4500); } };
  render(0); start();
  heroSpec.addEventListener('click', e => { const d = e.target.closest('[data-i]'); if (d) { swap(+d.dataset.i); start(); } });
  ['pointerenter', 'focusin'].forEach(ev => heroSpec.addEventListener(ev, () => clearInterval(timer)));
  ['pointerleave', 'focusout'].forEach(ev => heroSpec.addEventListener(ev, start));
  document.addEventListener('visibilitychange', () => document.hidden ? clearInterval(timer) : start());
}

// ---- Products: filters + detail modal
const grid = document.getElementById('product-grid');
if (grid) {
  const filters = document.getElementById('filters');
  filters.innerHTML = [['', 'All products'], ...Object.entries(CATEGORIES).map(([k, c]) => [k, c.label])]
    .map(([k, l]) => `<button class="btn-pill" data-cat="${k}">${l}</button>`).join('');

  const show = cat => {
    grid.innerHTML = byCat(cat).map(card).join('');
    filters.querySelectorAll('button').forEach(b => {
      const on = b.dataset.cat === cat;
      b.classList.toggle('active', on);
      b.setAttribute('aria-pressed', on);
    });
  };
  filters.addEventListener('click', e => { const b = e.target.closest('button'); if (b) show(b.dataset.cat); });
  show(new URLSearchParams(location.search).get('cat') || '');

  const modalEl = document.getElementById('product-modal');
  const modal = new bootstrap.Modal(modalEl);
  const open = slug => {
    const p = find(slug);
    if (!p) return;
    const rows = [['Al₂O₃', p.al], ['Fe₂O₃', p.fe], ['AP (apparent porosity)', p.ap], ['BD (bulk density)', p.bd]];
    if (p.c2) rows.push(['C2', p.c2]);
    rows.push(['Fraction', p.fraction]);
    document.getElementById('pm-title').textContent = p.name;
    document.getElementById('pm-cat').textContent = CATEGORIES[p.cat].label;
    document.getElementById('pm-full').textContent = p.full || '';
    document.getElementById('pm-img').src = p.img;
    document.getElementById('pm-img').alt = p.name + ' granules';
    document.getElementById('pm-desc').textContent = p.desc;
    document.getElementById('pm-specs').innerHTML = rows.map(([k, v]) => `<tr><th scope="row">${k}</th><td>${val(v)}</td></tr>`).join('');
    document.getElementById('pm-wa').href = waLink(productEnquiry(p));
    document.getElementById('pm-mail').href = mailLink('Enquiry: ' + p.name, productEnquiry(p));
    document.getElementById('pm-quote').href = 'contact.html?product=' + p.slug;
    history.replaceState(null, '', '#' + slug);
    modal.show();
  };
  grid.addEventListener('click', e => {
    const a = e.target.closest('[data-detail]');
    if (a) { e.preventDefault(); open(a.dataset.detail); }
  });
  modalEl.addEventListener('hidden.bs.modal', () => history.replaceState(null, '', location.pathname + location.search));
  if (location.hash) open(location.hash.slice(1));
}

// ---- Contact: product list + enquiry form (frontend only: opens WhatsApp or the visitor's email app)
const form = document.getElementById('enquiry-form');
if (form) {
  const sel = form.elements.product;
  sel.innerHTML = '<option value="">General enquiry / not sure yet</option>' + Object.entries(CATEGORIES).map(([k, c]) =>
    `<optgroup label="${c.label}">${byCat(k).map(p => `<option value="${p.slug}">${p.name}</option>`).join('')}</optgroup>`).join('');
  const want = new URLSearchParams(location.search).get('product');
  if (find(want)) sel.value = want;

  const compose = () => {
    const f = form.elements, p = find(f.product.value);
    return [
      'Hello National Refractories, I would like a quote.',
      `Name: ${f.name.value.trim()}`,
      f.company.value.trim() && `Company: ${f.company.value.trim()}`,
      `Phone: ${f.phone.value.trim()}`,
      f.email.value.trim() && `Email: ${f.email.value.trim()}`,
      `Product: ${p ? p.name : 'General enquiry'}`,
      f.quantity.value.trim() && `Quantity: ${f.quantity.value.trim()}`,
      f.message.value.trim() && `Message: ${f.message.value.trim()}`
    ].filter(Boolean).join('\n');
  };
  form.addEventListener('click', e => {
    const b = e.target.closest('[data-via]');
    if (!b) return;
    form.classList.add('was-validated');
    if (!form.checkValidity()) { form.reportValidity(); return; }
    const text = compose();
    if (b.dataset.via === 'wa') window.open(waLink(text), '_blank', 'noopener');
    else location.href = mailLink('Quote request: ' + (find(form.elements.product.value)?.name || 'General enquiry'), text);
  });
  form.addEventListener('submit', e => e.preventDefault());
}
