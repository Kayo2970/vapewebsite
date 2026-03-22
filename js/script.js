/* =============================================
   CloudPuff – Main Script
   - Auto dark/light theme by time of day
   - Manual theme toggle
   - Product catalogue rendering
   - Cart functionality
   - Product modal
   ============================================= */

/* =============================================
   PRODUCT DATA
   ============================================= */
const BASE = 'https://indiavapestore.com/wp-content/uploads/';

const PRODUCTS = {
  d1: {
    series: 'RAYA D1',
    seriesClass: 'badge-d1',
    puffs: '13,000',
    price: 2200,
    priceFmt: '₹2,200',
    badge: 'Best Seller',
    badgeType: 'hot',
    specs: {
      'E-Liquid': '18ml',
      'Nicotine': '5% (50mg) Nic Salt',
      'Battery': '650mAh',
      'Charging': 'Type-C',
      'Anti-Dry': 'Yes',
      'Display': 'E-Liquid & Power',
    },
    desc: 'The ELF BAR RAYA D1 is engineered for maximum convenience and portability. Premium materials make it lightweight yet durable — the ideal travel companion. Enjoy up to 13,000 satisfying puffs with zero setup and zero refills.',
    items: [
      {
        name: 'ELF BAR RAYA D1 – Cola',
        img: BASE + '2024/02/WhatsApp-Image-2024-02-02-at-16.06.49-1.jpeg',
        flavor: '🥤 Cola',
        badge: 'hot',
      },
      {
        name: 'ELF BAR RAYA D1 – Kiwi Guava Grape',
        img: BASE + '2024/02/Elfbar-Raya-D1-Kiwi-Guava-Grape_1600x_crop_center-1.jpg',
        flavor: '🥝 Kiwi Guava',
        badge: null,
      },
      {
        name: 'ELF BAR RAYA D1 – Mango Lychee Bubblegum',
        img: BASE + '2024/02/Elfbar-Raya-D1-Mango-Lychee-Bubblegum_1600x_crop_center-1.jpg',
        flavor: '🥭 Mango Lychee',
        badge: null,
      },
      {
        name: 'ELF BAR RAYA D1 – Mixed Berry',
        img: BASE + '2024/02/Elfbar-Raya-D1-Mixed-Berry-1.jpg',
        flavor: '🍓 Mixed Berry',
        badge: null,
      },
      {
        name: 'ELF BAR RAYA D1 – Ribena Lychee',
        img: BASE + '2024/02/Elfbar-Raya-D1-Ribena-Lychee_1600x_crop_center-1.jpg',
        flavor: '🍇 Ribena Lychee',
        badge: null,
      },
      {
        name: 'ELF BAR RAYA D1 – Lychee Juicy Peach',
        img: BASE + '2024/02/Elfbar-Raya-D1-Lychee-Juicy-Peach_1600x_crop_center-1.jpg',
        flavor: '🍑 Lychee Peach',
        badge: null,
      },
      {
        name: 'ELF BAR RAYA D1 – Mango Strawberry Ice Cream',
        img: BASE + '2024/02/Elfbar-Raya-D1-Mango-Strawberry-Ice-Cream_1600x_crop_center-1.jpg',
        flavor: '🍦 Mango Straw',
        badge: null,
      },
      {
        name: 'ELF BAR RAYA D1 – Strawberry Guava',
        img: BASE + '2024/02/Elfbar-Raya-D1-Strawberry-Guava_1600x_crop_center-1.jpg',
        flavor: '🍓 Strawberry',
        badge: null,
      },
      {
        name: 'ELF BAR RAYA D1 – Lemon Lime',
        img: BASE + '2024/04/Elfbar-Raya-D1-Lemon-Lime-min_1024x1024@2x-1.jpg',
        flavor: '🍋 Lemon Lime',
        badge: 'new',
      },
      {
        name: 'ELF BAR RAYA D1 – Double Mango',
        img: BASE + '2024/04/Elfbar-Raya-D1-Double-Mango-min_1024x1024@2x-1.jpg',
        flavor: '🥭 Double Mango',
        badge: null,
      },
      {
        name: 'ELF BAR RAYA D1 – Peach Mango',
        img: BASE + '2024/04/Elfbar-Raya-D1-Peach-Mango-min_1024x1024@2x-1.jpg',
        flavor: '🍑 Peach Mango',
        badge: null,
      },
      {
        name: 'ELF BAR RAYA D1 – Cherry Watermelon',
        img: BASE + '2024/05/Elfbar-Raya-D1-Cherry-Watermelon-min_1024x1024@2x-1-1.jpg',
        flavor: '🍒 Cherry Melon',
        badge: null,
      },
      {
        name: 'ELF BAR RAYA D1 – Peach Ice',
        img: BASE + '2024/05/Elfbar-Raya-D1-Peach-Ice-min_1024x1024@2x-1.jpg',
        flavor: '🍑 Peach Ice',
        badge: null,
      },
      {
        name: 'ELF BAR RAYA D1 – Grape Ice',
        img: BASE + '2024/02/Elfbar-Raya-D1-Ribena-Lychee_1600x_crop_center-1.jpg',
        flavor: '🍇 Grape Ice',
        badge: null,
      },
      {
        name: 'ELF BAR RAYA D1 – Blue Razz Ice',
        img: BASE + '2024/02/Elfbar-Raya-D1-Mixed-Berry-1.jpg',
        flavor: '🫐 Blue Razz',
        badge: null,
      },
      {
        name: 'ELF BAR RAYA D1 – Blueberry Ice',
        img: BASE + '2024/02/Elfbar-Raya-D1-Mixed-Berry-1.jpg',
        flavor: '🫐 Blueberry Ice',
        badge: null,
      },
      {
        name: 'ELF BAR RAYA D1 – Watermelon Ice',
        img: BASE + '2024/05/Elfbar-Raya-D1-Cherry-Watermelon-min_1024x1024@2x-1-1.jpg',
        flavor: '🍉 Watermelon Ice',
        badge: null,
      },
      {
        name: 'ELF BAR RAYA D1 – Blackberry Cranberry',
        img: BASE + '2024/02/Elfbar-Raya-D1-Ribena-Lychee_1600x_crop_center-1.jpg',
        flavor: '🍓 Blackberry',
        badge: null,
      },
      {
        name: 'ELF BAR RAYA D1 – Americano Ice',
        img: BASE + '2024/02/WhatsApp-Image-2024-02-02-at-16.06.49-1.jpeg',
        flavor: '☕ Americano Ice',
        badge: null,
      },
      {
        name: 'ELF BAR RAYA D1 – Strawberry Ice',
        img: BASE + '2024/02/Elfbar-Raya-D1-Strawberry-Guava_1600x_crop_center-1.jpg',
        flavor: '🍓 Strawberry Ice',
        badge: null,
      },
    ],
  },

  d3: {
    series: 'RAYA D3',
    seriesClass: 'badge-d3',
    puffs: '25,000',
    price: 2499,
    priceFmt: '₹2,499',
    badge: 'Popular',
    badgeType: 'sale',
    specs: {
      'E-Liquid': '23ml',
      'Nicotine': '5% (50mg) Nic Salt',
      'Battery': '850mAh',
      'Charging': 'Type-C',
      'Coil': 'Triple Mesh',
      'Display': 'Digital Screen',
      'Puff Modes': '25K / 20K / 15K',
      'Airflow': 'Adjustable',
    },
    desc: 'The ELF BAR RAYA D3 takes performance to the next level. Triple mesh coil technology delivers unparalleled flavour and vapour. A large digital display screen, adjustable puff settings, and customizable airflow give you complete control over every session.',
    items: [
      {
        name: 'ELF BAR RAYA D3 – Blue Razz Ice',
        img: BASE + '2024/08/Elf-Bar-Raya-D3-Blue-razz-ice.jpg',
        flavor: '🫐 Blue Razz Ice',
        badge: 'hot',
      },
      {
        name: 'ELF BAR RAYA D3 – Grape Mint',
        img: BASE + '2024/08/Elf-Bar-Raya-D3-Grape-mint.webp',
        flavor: '🍇 Grape Mint',
        badge: null,
      },
      {
        name: 'ELF BAR RAYA D3 – Blackberry Pomegranate Cherry',
        img: BASE + '2024/08/Elf-Bar-Raya-D3-Blackberry-Pomegranate-Cherry-1.jpg',
        flavor: '🍒 Blackberry Cherry',
        badge: null,
      },
      {
        name: 'ELF BAR RAYA D3 – Double Apple',
        img: BASE + '2024/08/Elf-Bar-Raya-D3-Grape-mint.webp',
        flavor: '🍎 Double Apple',
        badge: null,
      },
      {
        name: 'ELF BAR RAYA D3 – Lemon Lime Ice',
        img: BASE + '2024/08/Elf-Bar-Raya-D3-Blue-razz-ice.jpg',
        flavor: '🍋 Lemon Lime Ice',
        badge: null,
      },
      {
        name: 'ELF BAR RAYA D3 – Kiwi Pineapple Ice',
        img: BASE + '2024/08/Elf-Bar-Raya-D3-Blackberry-Pomegranate-Cherry-1.jpg',
        flavor: '🥝 Kiwi Pineapple',
        badge: null,
      },
      {
        name: 'ELF BAR RAYA D3 – Strawberry Watermelon',
        img: BASE + '2024/08/Elf-Bar-Raya-D3-Grape-mint.webp',
        flavor: '🍓 Straw Watermelon',
        badge: 'new',
      },
      {
        name: 'ELF BAR RAYA D3 – Strawberry Raspberry Cherry',
        img: BASE + '2024/08/Elf-Bar-Raya-D3-Blackberry-Pomegranate-Cherry-1.jpg',
        flavor: '🍒 Straw Raspberry',
        badge: null,
      },
      {
        name: 'ELF BAR RAYA D3 – Blackberry Cranberry',
        img: BASE + '2024/08/Elf-Bar-Raya-D3-Blackberry-Pomegranate-Cherry-1.jpg',
        flavor: '🍓 Blackberry Cran',
        badge: null,
      },
    ],
  },

  d3pro: {
    series: 'RAYA D3 PRO',
    seriesClass: 'badge-d3pro',
    puffs: '30,000',
    price: 2899,
    priceFmt: '₹2,899',
    badge: 'Premium',
    badgeType: 'new',
    specs: {
      'E-Liquid': '30ml',
      'Nicotine': '5% (50mg) Nic Salt',
      'Battery': '1000mAh',
      'Charging': 'Type-C',
      'Coil': 'Triple Mesh Pro',
      'Display': 'HD Digital Screen',
      'Puff Modes': '30K / 25K / 20K',
      'Airflow': 'Adjustable Pro',
    },
    desc: 'The ELF BAR RAYA D3 Pro is the ultimate flagship disposable vape experience. 30,000 puffs of raw, flavour-packed performance with pro-grade triple mesh coil technology. The longest lasting, most intense disposable vape in the Elf Bar range.',
    items: [
      {
        name: 'ELF BAR RAYA D3 Pro – Peach Lychee Blackcurrant',
        img: BASE + '2025/03/Elf-Bar-Raya-D3-Pro-30-K-Peach-Lychee-Blackcurrant.webp',
        flavor: '🍑 Peach Lychee',
        badge: 'new',
      },
      {
        name: 'ELF BAR RAYA D3 Pro – Blackberry Ice',
        img: BASE + '2025/03/Elf-Bar-Raya-D3-Pro-30-K-Peach-Lychee-Blackcurrant.webp',
        flavor: '🫐 Blackberry Ice',
        badge: null,
      },
    ],
  },
};

/* =============================================
   THEME ENGINE
   Day (06:00–17:59) → light
   Night (18:00–05:59) → dark
   Manual toggle → overrides auto until page refresh
   ============================================= */
const html       = document.documentElement;
const themeToggle = document.getElementById('themeToggle');
const themeLabel  = document.getElementById('themeLabel');

let manualOverride = false;

function getAutoTheme() {
  const h = new Date().getHours();
  return (h >= 6 && h < 18) ? 'light' : 'dark';
}

function applyTheme(theme, source) {
  html.setAttribute('data-theme', theme);
  if (source === 'manual') {
    manualOverride = true;
    themeLabel.textContent = theme === 'dark' ? 'Dark' : 'Light';
  } else {
    themeLabel.textContent = 'Auto';
  }
}

function initTheme() {
  const saved = localStorage.getItem('cp-theme');
  if (saved) {
    applyTheme(saved, 'manual');
  } else {
    applyTheme(getAutoTheme(), 'auto');
  }
}

themeToggle.addEventListener('click', () => {
  const current = html.getAttribute('data-theme');
  const next = current === 'dark' ? 'light' : 'dark';
  applyTheme(next, 'manual');
  localStorage.setItem('cp-theme', next);
  showToast(next === 'dark' ? '☽ Dark mode on' : '☀ Light mode on');
});

// Re-check auto theme every minute (only if no manual override)
setInterval(() => {
  if (!manualOverride) applyTheme(getAutoTheme(), 'auto');
}, 60_000);

initTheme();

/* =============================================
   CART STATE
   ============================================= */
let cart = [];

function getCartTotal() {
  return cart.reduce((sum, item) => sum + item.price * item.qty, 0);
}

function updateCartUI() {
  const count = cart.reduce((s, i) => s + i.qty, 0);
  document.getElementById('cartCount').textContent = count;

  const itemsEl  = document.getElementById('cartItems');
  const footerEl = document.getElementById('cartFooter');
  const totalEl  = document.getElementById('cartTotal');

  if (cart.length === 0) {
    itemsEl.innerHTML = '<p class="cart-empty">Your cart is empty.</p>';
    footerEl.style.display = 'none';
    return;
  }

  footerEl.style.display = 'block';
  totalEl.textContent = '₹' + getCartTotal().toLocaleString('en-IN');

  itemsEl.innerHTML = cart.map((item, idx) => `
    <div class="cart-item">
      <img
        class="cart-item-img"
        src="${item.img}"
        alt="${item.name}"
        onerror="this.style.background='var(--bg)';this.src=''"
      />
      <div class="cart-item-info">
        <div class="cart-item-name">${item.name}</div>
        <div class="cart-item-series">${item.series} · ${item.puffs} Puffs</div>
        <div class="cart-item-price">${item.priceFmt}</div>
      </div>
      <div class="cart-item-qty">
        <button class="qty-btn" onclick="changeQty(${idx}, -1)">−</button>
        <span class="qty-num">${item.qty}</span>
        <button class="qty-btn" onclick="changeQty(${idx}, 1)">+</button>
      </div>
    </div>
  `).join('');
}

function changeQty(idx, delta) {
  cart[idx].qty += delta;
  if (cart[idx].qty <= 0) cart.splice(idx, 1);
  updateCartUI();
}

function addToCart(product, item) {
  const existing = cart.find(c => c.name === item.name);
  if (existing) {
    existing.qty++;
  } else {
    cart.push({
      name:     item.name,
      series:   product.series,
      puffs:    product.puffs,
      price:    product.price,
      priceFmt: product.priceFmt,
      img:      item.img,
      qty:      1,
    });
  }
  updateCartUI();
  showToast('Added to cart: ' + item.name.split('–')[1]?.trim() || item.name);
}

/* =============================================
   TOAST
   ============================================= */
let toastTimer;
function showToast(msg) {
  const el = document.getElementById('toast');
  el.textContent = msg;
  el.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => el.classList.remove('show'), 2800);
}

/* =============================================
   CART DRAWER
   ============================================= */
const cartBtn     = document.getElementById('cartBtn');
const cartDrawer  = document.getElementById('cartDrawer');
const cartOverlay = document.getElementById('cartOverlay');
const cartClose   = document.getElementById('cartClose');

function openCart()  { cartDrawer.classList.add('open'); cartOverlay.classList.add('open'); }
function closeCart() { cartDrawer.classList.remove('open'); cartOverlay.classList.remove('open'); }

cartBtn.addEventListener('click', openCart);
cartClose.addEventListener('click', closeCart);
cartOverlay.addEventListener('click', closeCart);

/* =============================================
   PRODUCT MODAL
   ============================================= */
const modalOverlay = document.getElementById('modalOverlay');
const modalClose   = document.getElementById('modalClose');
const modalContent = document.getElementById('modalContent');

function openModal(product, item) {
  const specsHtml = Object.entries(product.specs).map(([k, v]) => `
    <div class="modal-spec">
      <strong>${k}</strong>${v}
    </div>
  `).join('');

  modalContent.innerHTML = `
    <img
      class="modal-img"
      src="${item.img}"
      alt="${item.name}"
      onerror="this.style.display='none'"
    />
    <div class="modal-series-badge ${product.seriesClass}">${product.series} · ${product.puffs} Puffs</div>
    <h2 class="modal-title">${item.name}</h2>
    <div class="modal-price">${product.priceFmt}<span style="font-size:0.85rem;color:var(--text-muted);font-weight:400;margin-left:6px">per device</span></div>
    <p class="modal-desc">${product.desc}</p>
    <div class="modal-specs">${specsHtml}</div>
    <button class="modal-add-btn" onclick="addToCart(PRODUCTS['${getKeyForProduct(product)}'], currentItem); closeModal(); openCart();">
      Add to Cart
    </button>
  `;

  window.currentItem = item;
  modalOverlay.classList.add('open');
  document.body.style.overflow = 'hidden';
}

function closeModal() {
  modalOverlay.classList.remove('open');
  document.body.style.overflow = '';
}

function getKeyForProduct(product) {
  if (product.series === 'RAYA D1') return 'd1';
  if (product.series === 'RAYA D3') return 'd3';
  return 'd3pro';
}

modalClose.addEventListener('click', closeModal);
modalOverlay.addEventListener('click', (e) => {
  if (e.target === modalOverlay) closeModal();
});

document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') { closeModal(); closeCart(); }
});

/* =============================================
   RENDER PRODUCTS
   ============================================= */
function createCard(product, item) {
  const card = document.createElement('div');
  card.className = 'product-card';

  const badgeHtml = item.badge
    ? `<span class="card-badge ${item.badge}">${
        item.badge === 'new' ? 'NEW'
        : item.badge === 'hot' ? '🔥 HOT'
        : 'SALE'
      }</span>`
    : '';

  card.innerHTML = `
    <div class="card-img-wrap">
      ${badgeHtml}
      <img
        src="${item.img}"
        alt="${item.name}"
        loading="lazy"
        onerror="handleImgError(this, '${item.flavor}')"
      />
      <span class="flavor-pill">${item.flavor}</span>
    </div>
    <div class="card-body">
      <div class="card-title">${item.name}</div>
      <div class="card-puffs"><strong>${product.puffs} Puffs</strong> · 5% Nic Salt</div>
      <div class="card-footer">
        <span class="card-price">${product.priceFmt}</span>
        <button class="card-add-btn" data-add>Add to Cart</button>
      </div>
    </div>
  `;

  card.addEventListener('click', (e) => {
    if (e.target.hasAttribute('data-add') || e.target.closest('[data-add]')) {
      e.stopPropagation();
      addToCart(product, item);
    } else {
      openModal(product, item);
    }
  });

  return card;
}

function handleImgError(img, flavorLabel) {
  const wrap = img.parentElement;
  img.style.display = 'none';
  const ph = document.createElement('div');
  ph.className = 'card-img-placeholder';
  const emoji = flavorLabel.split(' ')[0] || '💨';
  ph.innerHTML = `
    <span class="placeholder-emoji">${emoji}</span>
    <span class="placeholder-label">${flavorLabel.replace(/^.\s/, '')}</span>
  `;
  wrap.appendChild(ph);
}

function renderSection(key, gridId) {
  const product = PRODUCTS[key];
  const grid    = document.getElementById(gridId);
  if (!grid) return;

  grid.innerHTML = '';
  product.items.forEach(item => {
    grid.appendChild(createCard(product, item));
  });
}

renderSection('d1',    'd1-grid');
renderSection('d3',    'd3-grid');
renderSection('d3pro', 'd3pro-grid');

/* =============================================
   HAMBURGER MENU
   ============================================= */
const hamburger = document.getElementById('hamburger');
const mobileNav = document.getElementById('mobileNav');

hamburger.addEventListener('click', () => {
  mobileNav.classList.toggle('open');
});

// Close mobile nav when a link is clicked
mobileNav.querySelectorAll('.mob-link').forEach(link => {
  link.addEventListener('click', () => mobileNav.classList.remove('open'));
});

/* =============================================
   NAVBAR SCROLL EFFECT
   ============================================= */
window.addEventListener('scroll', () => {
  const nav = document.getElementById('navbar');
  if (window.scrollY > 20) {
    nav.style.boxShadow = '0 2px 20px rgba(0,0,0,0.12)';
  } else {
    nav.style.boxShadow = 'none';
  }
}, { passive: true });

/* =============================================
   SCROLL REVEAL (Intersection Observer)
   ============================================= */
const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.style.opacity = '1';
      entry.target.style.transform = 'translateY(0)';
    }
  });
}, { threshold: 0.1 });

document.querySelectorAll('.spec-card, .about-text, .section-header').forEach(el => {
  el.style.opacity = '0';
  el.style.transform = 'translateY(20px)';
  el.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
  observer.observe(el);
});

/* =============================================
   INIT
   ============================================= */
updateCartUI();
console.log('%cCloudPuff Loaded ☁', 'color:#7c3aed;font-size:16px;font-weight:bold');
