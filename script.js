let qty = 1;
let cartCount = 0;

function changeQty(d) {
  qty = Math.max(1, qty + d);

  document.getElementById('qty').textContent = qty;
}

function showToast(msg) {
  const t = document.getElementById('toast');

  t.textContent = msg;

  t.classList.add('show');

  setTimeout(() => {
    t.classList.remove('show');
  }, 2500);
}

function addToCart() {
  cartCount += qty;

  document.querySelector('.nav-cart').textContent =
`🛒 Cart (${cartCount})`;

showToast(`✅ ${qty} KitKat added to cart!`);
}

function buyNow() {
  showToast('🚀 Redirecting to checkout...');
}

function selectVariant(el, price) {

  document.querySelectorAll('.variant-card')
    .forEach(card => card.classList.remove('active'));

  el.classList.add('active');

  document.querySelector('.hero-price').textContent = price;
}