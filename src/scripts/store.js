const CART_KEY = 'artificer-demo-cart-v1';
const readCart = () => { try { return JSON.parse(localStorage.getItem(CART_KEY) || '[]'); } catch { return []; } };
const saveCart = (cart) => { localStorage.setItem(CART_KEY, JSON.stringify(cart)); updateCount(); window.dispatchEvent(new CustomEvent('cart:updated', { detail: cart })); };
const updateCount = () => { const count = document.querySelector('#cart-count'); if (count) count.textContent = String(readCart().reduce((sum, item) => sum + item.quantity, 0)); };
const addItem = (button) => {
  const name = button.dataset.product || 'Coffee'; const price = Number(button.dataset.price || 0); const slug = button.dataset.slug || name.toLowerCase().replace(/[^a-z0-9]+/g, '-'); const image = button.dataset.image || '';
  const cart = readCart(); const existing = cart.find(item => item.slug === slug);
  if (existing) existing.quantity += 1; else cart.push({ slug, name, price, image, quantity: 1 });
  saveCart(cart); const old = button.textContent; button.textContent = 'ADDED ✓'; button.setAttribute('aria-live', 'polite'); window.setTimeout(() => { button.textContent = old; }, 1100);
};

document.addEventListener('click', (event) => {
  const add = event.target.closest('[data-add-to-cart]');
  if (add) { event.preventDefault(); addItem(add); }
  const remove = event.target.closest('[data-remove-item]');
  if (remove) { const cart = readCart().filter(item => item.slug !== remove.dataset.removeItem); saveCart(cart); renderCart(); }
});

document.addEventListener('change', (event) => {
  const quantity = event.target.closest('[data-cart-quantity]');
  if (quantity) { const cart = readCart(); const item = cart.find(row => row.slug === quantity.dataset.cartQuantity); if (item) { item.quantity = Math.max(1, Math.min(99, Number(quantity.value) || 1)); saveCart(cart); renderCart(); } }
});

function renderCart() {
  const root = document.querySelector('[data-cart-root]'); if (!root) return;
  const cart = readCart();
  if (!cart.length) { root.innerHTML = '<div class="cart-empty"><p class="eyebrow">YOUR BAG IS WAITING</p><h2>Nothing here. <span>Yet.</span></h2><p>Explore the coffee and find your next favourite.</p><a class="button button-dark" href="/shop/">EXPLORE THE SHOP ↗</a></div>'; return; }
  const fmt = value => new Intl.NumberFormat('en-AU', { style: 'currency', currency: 'AUD' }).format(value);
  const subtotal = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
  root.innerHTML = `<div class="cart-layout"><div class="cart-items">${cart.map(item => `<article class="cart-row"><img src="${escapeAttr(item.image || '')}" alt="" /><div class="cart-item-copy"><h3>${escapeText(item.name)}</h3><p>${fmt(item.price)} AUD</p><button class="remove-link" type="button" data-remove-item="${escapeAttr(item.slug)}">REMOVE</button></div><label class="quantity-label">QTY <input type="number" min="1" max="99" value="${item.quantity}" data-cart-quantity="${escapeAttr(item.slug)}" /></label><strong>${fmt(item.price * item.quantity)}</strong></article>`).join('')}</div><aside class="cart-summary"><p class="eyebrow">ORDER SUMMARY</p><div><span>Subtotal</span><strong>${fmt(subtotal)}</strong></div><p>Shipping and taxes are calculated at checkout when store services are configured.</p><button class="button button-dark" type="button" data-demo-checkout>CONTINUE TO CHECKOUT ↗</button><p class="demo-note">DEMO ONLY · No payment will be collected.</p></aside></div>`;
  root.querySelector('[data-demo-checkout]')?.addEventListener('click', () => { const note = root.querySelector('.demo-note'); if (note) note.textContent = 'Demo checkout only. Connect a secure payment provider and order backend before accepting orders.'; });
}
function escapeText(value) { return String(value).replace(/[&<>"']/g, char => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[char])); }
function escapeAttr(value) { return escapeText(value); }

const menuToggle = document.querySelector('.menu-toggle'); const nav = document.querySelector('.desktop-nav');
menuToggle?.addEventListener('click', () => { const open = nav?.classList.toggle('nav-open') || false; menuToggle.setAttribute('aria-expanded', String(open)); });
nav?.querySelectorAll('a').forEach(link => link.addEventListener('click', () => { nav.classList.remove('nav-open'); menuToggle?.setAttribute('aria-expanded', 'false'); }));
updateCount(); renderCart();
