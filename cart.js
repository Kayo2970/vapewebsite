// ── VaporX Cart System ───────────────────────────────────────────────
let cart = JSON.parse(localStorage.getItem('vx_cart') || '[]');

function saveCart() {
  localStorage.setItem('vx_cart', JSON.stringify(cart));
}

function addToCart(id, name, price, img, category) {
  const existing = cart.find(i => i.id === id);
  if (existing) {
    existing.qty++;
  } else {
    cart.push({ id, name, price, img, category, qty: 1 });
  }
  saveCart();
  renderCart();
  openCart();
  showToast(name);
}

function removeFromCart(id) {
  cart = cart.filter(i => i.id !== id);
  saveCart();
  renderCart();
}

function changeQty(id, delta) {
  const item = cart.find(i => i.id === id);
  if (!item) return;
  item.qty = Math.max(1, item.qty + delta);
  saveCart();
  renderCart();
}

function openCart() {
  document.getElementById('cart-drawer')?.classList.add('open');
  document.getElementById('cart-overlay')?.classList.add('open');
  document.body.style.overflow = 'hidden';
}

function closeCart() {
  document.getElementById('cart-drawer')?.classList.remove('open');
  document.getElementById('cart-overlay')?.classList.remove('open');
  document.body.style.overflow = '';
}

function renderCart() {
  const itemsEl = document.getElementById('cart-items');
  const totalEl = document.getElementById('cart-total');
  const countEls = document.querySelectorAll('.cart-count');
  const total = cart.reduce((s, i) => s + i.qty, 0);
  countEls.forEach(el => {
    el.textContent = total;
    el.style.display = total ? 'flex' : 'none';
  });
  if (!itemsEl) return;

  if (cart.length === 0) {
    itemsEl.innerHTML = `
      <div class="cart-empty">
        <svg width="64" height="64" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.2"><circle cx="9" cy="21" r="1"/><circle cx="20" cy="21" r="1"/><path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"/></svg>
        <p>Your cart is empty</p>
        <button class="btn btn-primary" onclick="closeCart()">Start Shopping</button>
      </div>`;
    if (totalEl) totalEl.textContent = '₹0';
    return;
  }

  itemsEl.innerHTML = cart.map(item => `
    <div class="cart-item">
      <img src="${item.img}" alt="${item.name}" onerror="this.src='images/hero_vape_dark.png'">
      <div class="cart-item-details">
        <p class="cart-item-name">${item.name}</p>
        <p class="cart-item-cat">${item.category}</p>
        <div class="cart-item-row">
          <div class="qty-control">
            <button onclick="changeQty('${item.id}',-1)">−</button>
            <span>${item.qty}</span>
            <button onclick="changeQty('${item.id}',1)">+</button>
          </div>
          <p class="cart-item-price">₹${(item.price * item.qty).toLocaleString('en-IN')}</p>
        </div>
      </div>
      <button class="cart-remove-btn" onclick="removeFromCart('${item.id}')" title="Remove">✕</button>
    </div>`).join('');

  const subtotal = cart.reduce((s, i) => s + i.price * i.qty, 0);
  if (totalEl) totalEl.textContent = '₹' + subtotal.toLocaleString('en-IN');
}

function showToast(name) {
  let toast = document.getElementById('cart-toast');
  if (!toast) {
    toast = document.createElement('div');
    toast.id = 'cart-toast';
    document.body.appendChild(toast);
  }
  toast.innerHTML = `<span>✓</span> <b>${name.substring(0,30)}${name.length>30?'…':''}</b> added to cart`;
  toast.classList.add('show');
  clearTimeout(toast._t);
  toast._t = setTimeout(() => toast.classList.remove('show'), 2800);
}

// Wire up all product cards on page load
document.addEventListener('DOMContentLoaded', () => {
  renderCart();

  // Cart toggle
  document.getElementById('cart-overlay')?.addEventListener('click', closeCart);
  document.querySelector('.cart-icon-wrapper')?.addEventListener('click', openCart);

  // Wire add-to-cart on static product cards
  document.querySelectorAll('.product-card').forEach(card => {
    const btn = card.querySelector('.add-to-cart-btn');
    if (!btn) return;
    btn.textContent = 'Add to Cart';
    // remove old href wrappers so click doesn't navigate
    const link = btn.closest('a');
    if (link) {
      link.replaceWith(btn);
    }
    btn.addEventListener('click', e => {
      e.preventDefault();
      e.stopPropagation();
      const name  = card.querySelector('.product-name')?.textContent?.trim() || 'Product';
      const raw   = card.querySelector('.product-price')?.textContent || '0';
      const price = parseFloat(raw.replace(/[₹,]/g, '')) || 0;
      const img   = card.querySelector('img')?.src || '';
      const cat   = card.querySelector('.product-category')?.textContent?.trim() || 'Disposable';
      const id    = card.dataset.id || name.toLowerCase().replace(/\s+/g,'-').replace(/[^a-z0-9-]/g,'');
      addToCart(id, name, price, img, cat);
    });
  });
});
