// Shared header, footer and floating WhatsApp button, injected on every page.
// Also holds the enquiry helpers (WhatsApp / email links) used across the site.
const waLink = text => `https://wa.me/${COMPANY.whatsapp}?text=${encodeURIComponent(text)}`;
const mailLink = (subject, body) => `mailto:${COMPANY.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
const productEnquiry = p => `Hello National Refractories, I would like to enquire about ${p.name} (Al2O3 ${p.al}). Please share price and availability.`;

(function () {
  const page = document.body.dataset.page;
  const links = [['index.html', 'Home', 'home'], ['about.html', 'About', 'about'], ['products.html', 'Products', 'products'],
    ['applications.html', 'Applications', 'applications'], ['contact.html', 'Contact', 'contact']];
  const nav = links.map(([href, label, key]) =>
    `<li class="nav-item"><a class="nav-link${key === page ? ' active' : ''}" href="${href}"${key === page ? ' aria-current="page"' : ''}>${label}</a></li>`).join('');

  document.getElementById('site-header').innerHTML = `
  <nav class="navbar navbar-expand-lg site-nav sticky-top">
    <div class="container">
      <a class="navbar-brand p-0" href="index.html"><span class="brand-pill"><img src="img/logo.png" alt="National Refractories" height="46"></span></a>
      <button class="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#nav" aria-controls="nav" aria-expanded="false" aria-label="Toggle navigation"><span class="navbar-toggler-icon"></span></button>
      <div class="collapse navbar-collapse" id="nav">
        <ul class="navbar-nav ms-auto align-items-lg-center gap-lg-1">${nav}
          <li class="nav-item ms-lg-2 mt-2 mt-lg-0"><button type="button" class="theme-toggle" id="theme-toggle" aria-label="Switch between dark and light theme"><i class="bi bi-sun-fill" aria-hidden="true"></i><i class="bi bi-moon-stars-fill" aria-hidden="true"></i></button></li>
          <li class="nav-item ms-lg-2 mt-2 mt-lg-0 d-none d-xl-block"><span class="status"><i aria-hidden="true"></i>Wankaner · Gujarat</span></li>
          <li class="nav-item ms-lg-2 mt-2 mt-lg-0"><a class="btn btn-green" href="contact.html">Request a Quote</a></li>
        </ul>
      </div>
    </div>
  </nav>`;

  const ph = COMPANY.phones.map(p => `<li><a href="tel:${p.tel}">${p.show}</a> <span class="text-white-50">· ${p.name}</span></li>`).join('');
  document.getElementById('site-footer').innerHTML = `
  <footer class="site-footer">
    <div class="container py-5">
      <div class="row g-4">
        <div class="col-lg-4">
          <img src="img/logo.png" alt="National Refractories" height="64" class="footer-logo mb-3">
          <p class="small text-white-50 mb-0">A recycled refractory product manufacturer.<br>${COMPANY.tagline}.</p>
        </div>
        <div class="col-6 col-lg-2">
          <h2 class="h6">Explore</h2>
          <ul class="list-unstyled small">${links.map(l => `<li><a href="${l[0]}">${l[1]}</a></li>`).join('')}</ul>
        </div>
        <div class="col-lg-6">
          <h2 class="h6">Contact</h2>
          <ul class="list-unstyled small mb-0">
            ${ph}
            <li><a href="mailto:${COMPANY.email}">${COMPANY.email}</a></li>
            <li class="text-white-50">${COMPANY.address}</li>
          </ul>
        </div>
      </div>
      <hr class="border-secondary mt-4">
      <p class="small text-white-50 mb-0">© <span id="yr"></span> ${COMPANY.name}. All rights reserved.</p>
    </div>
  </footer>
  <a class="wa-fab" href="${waLink('Hello National Refractories, I would like to enquire about your refractory products.')}" target="_blank" rel="noopener" aria-label="Chat on WhatsApp"><i class="bi bi-whatsapp" aria-hidden="true"></i></a>`;
  document.getElementById('yr').textContent = new Date().getFullYear();

  // Theme switch: dark (default) or light, remembered in localStorage
  const root = document.documentElement;
  const meta = document.querySelector('meta[name="theme-color"]');
  const apply = t => {
    root.dataset.theme = t; root.setAttribute('data-bs-theme', t);
    if (meta) meta.content = t === 'light' ? '#f5f8fc' : '#060b16';
  };
  apply(root.dataset.theme === 'light' ? 'light' : 'dark');
  document.getElementById('theme-toggle').addEventListener('click', () => {
    const next = root.dataset.theme === 'light' ? 'dark' : 'light';
    root.classList.add('theming'); apply(next);
    try { localStorage.setItem('nr-theme', next); } catch (e) {}
    dispatchEvent(new Event('themechange'));
    setTimeout(() => root.classList.remove('theming'), 450);
  });
})();
