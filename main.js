// Mobile menu — instant toggle, no transition
const toggle = document.querySelector('[data-menu-toggle]');
const mobileMenu = document.querySelector('[data-mobile-menu]');
if (toggle && mobileMenu) {
  toggle.addEventListener('click', () => {
    const open = mobileMenu.hidden;
    mobileMenu.hidden = !open;
    toggle.setAttribute('aria-expanded', String(open));
    toggle.textContent = open ? 'Close' : 'Menu';
  });
  mobileMenu.querySelectorAll('a').forEach(a => a.addEventListener('click', () => {
    mobileMenu.hidden = true;
    toggle.setAttribute('aria-expanded', 'false');
    toggle.textContent = 'Menu';
  }));
}

// Menu tabs: Karahi / BBQ / Events
const tabs = document.querySelectorAll('[data-tab]');
tabs.forEach(tab => {
  tab.addEventListener('click', () => {
    tabs.forEach(t => {
      const active = t === tab;
      t.setAttribute('aria-selected', String(active));
      document.getElementById('panel-' + t.dataset.tab).hidden = !active;
    });
  });
});

// FAQ accordion
document.querySelectorAll('.faq-item button').forEach(btn => {
  btn.addEventListener('click', () => {
    const body = btn.nextElementSibling;
    const open = body.hidden;
    document.querySelectorAll('.faq-item').forEach(item => {
      item.querySelector('.faq-body').hidden = true;
      item.querySelector('button').setAttribute('aria-expanded', 'false');
      item.querySelector('button span').textContent = '+';
    });
    if (open) {
      body.hidden = false;
      btn.setAttribute('aria-expanded', 'true');
      btn.querySelector('span').textContent = '−';
    }
  });
});

// Lightbox gallery
const items = [...document.querySelectorAll('.g-item')];
const lightbox = document.getElementById('lightbox');
const lbImg = lightbox.querySelector('img');
const lbCap = lightbox.querySelector('figcaption');
let current = 0;
function show(i) {
  current = (i + items.length) % items.length;
  lbImg.src = items[current].dataset.full;
  lbImg.alt = items[current].querySelector('img').alt;
  lbCap.textContent = items[current].dataset.caption;
  lightbox.hidden = false;
}
items.forEach((item, i) => item.addEventListener('click', () => show(i)));
lightbox.querySelector('.lb-close').addEventListener('click', () => { lightbox.hidden = true; });
lightbox.querySelector('.lb-prev').addEventListener('click', () => show(current - 1));
lightbox.querySelector('.lb-next').addEventListener('click', () => show(current + 1));
lightbox.addEventListener('click', e => { if (e.target === lightbox) lightbox.hidden = true; });
document.addEventListener('keydown', e => {
  if (lightbox.hidden) return;
  if (e.key === 'Escape') lightbox.hidden = true;
  if (e.key === 'ArrowLeft') show(current - 1);
  if (e.key === 'ArrowRight') show(current + 1);
});
