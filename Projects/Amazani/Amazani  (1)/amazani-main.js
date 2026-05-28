/* ============================================================
   AMAZANI THRIFT — amazani-main.js
   Features: Cart, Wishlist, Search, Filters, Modals, Toasts,
             Scroll Nav, Announce Bar, Counters, Reveal
   ============================================================ */

'use strict';

/* ── STATE ── */
const state = {
  cart: [],
  wishlist: new Set(),
  cartOpen: false,
  searchOpen: false,
  mobileMenuOpen: false,
};

/* ── PRODUCT DATA ── */
const products = {
  1:  { id:1,  brand:'Vans',          name:'SK8-Hi Platform Forest Green', price:3200,  category:'footwear',    imgClass:'pi-1' },
  2:  { id:2,  brand:'Ralph Lauren',  name:'Vintage Polo Shirt Classic Cream', price:1200, category:'tops',     imgClass:'pi-2' },
  3:  { id:3,  brand:"Levi's",        name:'Brown Trucker Leather Jacket',  price:4500,  category:'outerwear',  imgClass:'pi-3' },
  4:  { id:4,  brand:'Nike',          name:'Air Force 1 Low Triple White',  price:5200,  category:'footwear',   imgClass:'pi-4' },
  5:  { id:5,  brand:'Wrangler',      name:'Vintage Washed Slim Denim',     price:1800,  category:'bottoms',    imgClass:'pi-5' },
  6:  { id:6,  brand:'Vintage',       name:'Heavy Canvas Tote Bag',         price:950,   category:'accessories',imgClass:'pi-6' },
  7:  { id:7,  brand:'Champion',      name:'Reverse Weave Grey Hoodie',     price:2100,  category:'tops',       imgClass:'pi-7' },
  8:  { id:8,  brand:'Adidas',        name:'Samba OG Black Gum',            price:3800,  category:'footwear',   imgClass:'pi-8' },
  9:  { id:9,  brand:'The North Face',name:'Denali Fleece Jacket',          price:2400,  category:'outerwear',  imgClass:'ai-1' },
  10: { id:10, brand:'Tommy Hilfiger',name:'Classic Logo Tee',              price:1600,  category:'tops',       imgClass:'ai-2' },
  11: { id:11, brand:'Jordan Brand',  name:'Air Jordan 1 Retro High',       price:6800,  category:'footwear',   imgClass:'ai-3' },
  12: { id:12, brand:'Carhartt',      name:'WIP Watch Beanie',              price:1100,  category:'accessories',imgClass:'ai-4' },
  13: { id:13, brand:'Columbia',      name:'Watertight Rain Jacket',        price:3500,  category:'outerwear',  imgClass:'ai-5' },
};

/* ── UTILITIES ── */
const $ = (sel) => document.querySelector(sel);
const $$ = (sel) => document.querySelectorAll(sel);
const formatKSh = (n) => `KSh ${n.toLocaleString('en-KE')}`;

/* ============================================================
   1. TOAST NOTIFICATIONS
   ============================================================ */
function showToast(message, type = 'success', icon = '✓') {
  const container = $('#toastContainer');
  const toast = document.createElement('div');
  toast.className = `toast ${type}`;
  toast.innerHTML = `<span class="toast-icon">${icon}</span>${message}`;
  container.appendChild(toast);

  requestAnimationFrame(() => {
    requestAnimationFrame(() => toast.classList.add('show'));
  });

  setTimeout(() => {
    toast.classList.remove('show');
    setTimeout(() => toast.remove(), 400);
  }, 3000);
}

/* ============================================================
   2. CART SYSTEM
   ============================================================ */
function addToCart(productId) {
  const product = products[productId];
  if (!product) return;

  const existing = state.cart.find(i => i.id === productId);
  if (existing) {
    existing.qty += 1;
  } else {
    state.cart.push({ ...product, qty: 1 });
  }

  updateCartUI();
  showToast(`${product.brand} added to cart!`, 'success', '🛍️');
  animateCartBadge();
}

function removeFromCart(productId) {
  state.cart = state.cart.filter(i => i.id !== productId);
  updateCartUI();
  renderCartItems();
}

function updateQty(productId, delta) {
  const item = state.cart.find(i => i.id === productId);
  if (!item) return;
  item.qty += delta;
  if (item.qty <= 0) {
    removeFromCart(productId);
    return;
  }
  updateCartUI();
  renderCartItems();
}

function updateCartUI() {
  const total = state.cart.reduce((s, i) => s + i.qty, 0);
  const subtotal = state.cart.reduce((s, i) => s + i.price * i.qty, 0);
  const badge = $('#cartBadge');
  const countEl = $('#cartItemCount');
  const subtotalEl = $('#cartSubtotal');
  const footer = $('#cartFooter');
  const empty = $('#cartEmpty');
  const itemsEl = $('#cartItems');

  badge.textContent = total;
  badge.classList.toggle('show', total > 0);

  if (countEl) countEl.textContent = `(${total} item${total !== 1 ? 's' : ''})`;
  if (subtotalEl) subtotalEl.textContent = formatKSh(subtotal);

  const hasItems = state.cart.length > 0;
  if (footer) footer.style.display = hasItems ? 'block' : 'none';
  if (empty) empty.style.display = hasItems ? 'none' : 'block';
  if (itemsEl) itemsEl.style.display = hasItems ? 'block' : 'none';
}

function renderCartItems() {
  const container = $('#cartItems');
  if (!container) return;
  container.innerHTML = '';

  state.cart.forEach(item => {
    const div = document.createElement('div');
    div.className = 'cart-item';
    div.innerHTML = `
      <div class="cart-item-img ${item.imgClass}" style="background-size:cover;"></div>
      <div class="cart-item-info">
        <div class="cart-item-brand">${item.brand}</div>
        <div class="cart-item-name">${item.name}</div>
        <div class="cart-item-price">${formatKSh(item.price * item.qty)}</div>
      </div>
      <div class="cart-item-actions">
        <div class="cart-qty">
          <button class="qty-btn" data-id="${item.id}" data-delta="-1">−</button>
          <span class="qty-num">${item.qty}</span>
          <button class="qty-btn" data-id="${item.id}" data-delta="1">+</button>
        </div>
        <button class="cart-remove" data-id="${item.id}">Remove</button>
      </div>
    `;
    container.appendChild(div);
  });

  // Qty buttons
  container.querySelectorAll('.qty-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      updateQty(parseInt(btn.dataset.id), parseInt(btn.dataset.delta));
    });
  });
  container.querySelectorAll('.cart-remove').forEach(btn => {
    btn.addEventListener('click', () => {
      removeFromCart(parseInt(btn.dataset.id));
    });
  });
}

function animateCartBadge() {
  const badge = $('#cartBadge');
  badge.style.transform = 'scale(1.5)';
  setTimeout(() => { badge.style.transform = ''; }, 200);
}

function openCart() {
  state.cartOpen = true;
  renderCartItems();
  $('#cartDrawer').classList.add('open');
  $('#cartOverlay').classList.add('open');
  document.body.style.overflow = 'hidden';
}

function closeCart() {
  state.cartOpen = false;
  $('#cartDrawer').classList.remove('open');
  $('#cartOverlay').classList.remove('open');
  document.body.style.overflow = '';
}

/* ============================================================
   3. WISHLIST
   ============================================================ */
function toggleWishlist(productId) {
  const product = products[productId];
  if (!product) return;

  if (state.wishlist.has(productId)) {
    state.wishlist.delete(productId);
    showToast(`Removed from wishlist`, 'info', '🤍');
  } else {
    state.wishlist.add(productId);
    showToast(`${product.brand} saved to wishlist!`, 'success', '❤️');
  }

  updateWishlistUI(productId);
  updateWishBadge();
}

function updateWishlistUI(productId) {
  document.querySelectorAll(`.wishlist-btn[data-id="${productId}"]`).forEach(btn => {
    btn.classList.toggle('wishlisted', state.wishlist.has(productId));
    const svg = btn.querySelector('svg');
    if (svg) svg.style.fill = state.wishlist.has(productId) ? 'currentColor' : 'none';
  });
}

function updateWishBadge() {
  const badge = $('#wishBadge');
  badge.textContent = state.wishlist.size;
  badge.classList.toggle('show', state.wishlist.size > 0);
}

/* ============================================================
   4. PRODUCT FILTERS
   ============================================================ */
function initFilters() {
  $$('.filter-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      $$('.filter-btn').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      const filter = btn.dataset.filter;
      filterProducts(filter);
    });
  });
}

function filterProducts(category) {
  $$('.product-card').forEach((card, i) => {
    const cat = card.dataset.category;
    const show = category === 'all' || cat === category;

    card.style.transition = `opacity 0.3s ease ${i * 40}ms, transform 0.3s ease ${i * 40}ms`;
    if (show) {
      card.classList.remove('hidden');
      requestAnimationFrame(() => {
        card.style.opacity = '1';
        card.style.transform = 'translateY(0)';
      });
    } else {
      card.style.opacity = '0';
      card.style.transform = 'translateY(12px)';
      setTimeout(() => card.classList.add('hidden'), 300 + i * 40);
    }
  });
}

/* ============================================================
   5. SEARCH
   ============================================================ */
function openSearch() {
  state.searchOpen = true;
  $('#searchOverlay').classList.add('open');
  setTimeout(() => $('#searchInput').focus(), 300);
  document.body.style.overflow = 'hidden';
}

function closeSearch() {
  state.searchOpen = false;
  $('#searchOverlay').classList.remove('open');
  document.body.style.overflow = '';
  $('#searchInput').value = '';
}

window.fillSearch = function(el) {
  $('#searchInput').value = el.textContent;
  $('#searchInput').focus();
};

/* ============================================================
   6. QUICK VIEW MODAL
   ============================================================ */
function openQuickView(productId) {
  const product = products[productId];
  if (!product) return;

  const modal = $('#quickModal');
  const overlay = $('#modalOverlay');
  const content = $('#modalContent');

  content.innerHTML = `
    <div class="modal-img ${product.imgClass}"></div>
    <div class="modal-info">
      <div class="modal-brand">${product.brand}</div>
      <h3 class="modal-name">${product.name}</h3>
      <div class="modal-price">${formatKSh(product.price)}</div>
      <button class="modal-add-cart" data-id="${product.id}">Add to Cart — ${formatKSh(product.price)}</button>
    </div>
  `;

  content.querySelector('.modal-add-cart').addEventListener('click', () => {
    addToCart(product.id);
    closeQuickView();
  });

  modal.classList.add('open');
  overlay.classList.add('open');
  document.body.style.overflow = 'hidden';
}

function closeQuickView() {
  $('#quickModal').classList.remove('open');
  $('#modalOverlay').classList.remove('open');
  document.body.style.overflow = '';
}

/* ============================================================
   7. MOBILE MENU
   ============================================================ */
function toggleMobileMenu() {
  state.mobileMenuOpen = !state.mobileMenuOpen;
  const menu = $('#mobileMenu');
  const burger = $('#hamburger');
  menu.classList.toggle('open', state.mobileMenuOpen);
  burger.classList.toggle('open', state.mobileMenuOpen);
  document.body.style.overflow = state.mobileMenuOpen ? 'hidden' : '';
}

function closeMobileMenu() {
  state.mobileMenuOpen = false;
  $('#mobileMenu').classList.remove('open');
  $('#hamburger').classList.remove('open');
  document.body.style.overflow = '';
}

/* ============================================================
   8. NAVBAR SCROLL BEHAVIOR
   ============================================================ */
function initNavScroll() {
  const navbar = $('#navbar');
  let lastY = 0;
  window.addEventListener('scroll', () => {
    const y = window.scrollY;
    navbar.classList.toggle('scrolled', y > 60);
    lastY = y;
  }, { passive: true });
}

/* ============================================================
   9. ANNOUNCE BAR
   ============================================================ */
function initAnnounceBar() {
  const bar = $('#announceBar');
  const closeBtn = $('#announceClose');
  if (!closeBtn || !bar) return;
  closeBtn.addEventListener('click', () => {
    bar.style.maxHeight = bar.offsetHeight + 'px';
    bar.style.overflow = 'hidden';
    bar.style.transition = 'max-height 0.4s ease, padding 0.4s ease, opacity 0.3s ease';
    requestAnimationFrame(() => {
      bar.style.maxHeight = '0';
      bar.style.padding = '0';
      bar.style.opacity = '0';
    });
    setTimeout(() => bar.remove(), 450);
  });
}

/* ============================================================
   10. SCROLL REVEAL
   ============================================================ */
function initReveal() {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry, i) => {
      if (entry.isIntersecting) {
        const delay = (entry.target.dataset.revealDelay || 0);
        setTimeout(() => entry.target.classList.add('visible'), delay);
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.1 });

  // Stagger cards in grids
  ['.products-grid', '.categories-grid', '.trust-pillars'].forEach(sel => {
    const parent = document.querySelector(sel);
    if (!parent) return;
    parent.querySelectorAll('.reveal').forEach((el, i) => {
      el.dataset.revealDelay = i * 80;
    });
  });

  $$('.reveal').forEach(el => observer.observe(el));
}

/* ============================================================
   11. NEWSLETTER FORM
   ============================================================ */
function initNewsletter() {
  const form = $('#nlForm');
  if (!form) return;
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const email = form.querySelector('input[type="email"]').value;
    showToast(`🎉 Welcome! Check ${email} for your discount code.`, 'success', '📬');
    form.reset();
  });
}

/* ============================================================
   12. CONTINUE SHOPPING & CART SHOP LINK
   ============================================================ */
function initCartLinks() {
  const cont = $('#continueShopping');
  const shopLink = $('#cartShopLink');
  if (cont) cont.addEventListener('click', closeCart);
  if (shopLink) shopLink.addEventListener('click', closeCart);
}

/* ============================================================
   13. EVENT DELEGATION — add to cart, wishlist, quickview
   ============================================================ */
function initProductEvents() {
  document.addEventListener('click', (e) => {
    // Add to cart (product grid)
    if (e.target.matches('.add-to-cart') || e.target.closest('.add-to-cart')) {
      const btn = e.target.closest('.add-to-cart') || e.target;
      const id = parseInt(btn.dataset.id);
      addToCart(id);
      btn.textContent = 'Added! ✓';
      btn.classList.add('added');
      setTimeout(() => {
        btn.textContent = 'Add to Cart';
        btn.classList.remove('added');
      }, 1800);
      return;
    }

    // Add to cart (arrivals strip)
    if (e.target.matches('.arrival-cart')) {
      const item = e.target.closest('.arrival-item');
      const id = parseInt(item.dataset.id);
      addToCart(id);
      e.target.textContent = '✓ Added';
      setTimeout(() => { e.target.textContent = '+ Cart'; }, 1800);
      return;
    }

    // Wishlist
    if (e.target.matches('.wishlist-btn') || e.target.closest('.wishlist-btn')) {
      const btn = e.target.closest('.wishlist-btn');
      const id = parseInt(btn.dataset.id);
      toggleWishlist(id);
      return;
    }

    // Quick view
    if (e.target.matches('.quickview-btn') || e.target.closest('.quickview-btn')) {
      const btn = e.target.closest('.quickview-btn');
      const id = parseInt(btn.dataset.id);
      openQuickView(id);
      return;
    }
  });
}

/* ============================================================
   14. LOAD MORE (simulate pagination)
   ============================================================ */
function initLoadMore() {
  const btn = $('#loadMore');
  if (!btn) return;
  btn.addEventListener('click', () => {
    btn.textContent = 'Loading...';
    btn.disabled = true;
    setTimeout(() => {
      showToast('All items loaded! Check New Arrivals for more.', 'info', '📦');
      btn.textContent = 'All Items Loaded';
    }, 1200);
  });
}

/* ============================================================
   15. CHECKOUT BUTTON
   ============================================================ */
function initCheckout() {
  document.querySelectorAll('.btn-primary.full').forEach(btn => {
    if (btn.textContent.includes('M-Pesa') || btn.textContent.includes('Checkout')) {
      btn.addEventListener('click', () => {
        if (state.cart.length === 0) {
          showToast('Your cart is empty!', 'error', '❌');
          return;
        }
        const total = state.cart.reduce((s, i) => s + i.price * i.qty, 0);
        showToast(`Redirecting to M-Pesa for ${formatKSh(total)}...`, 'info', '📱');
      });
    }
  });
}

/* ============================================================
   16. KEYBOARD SHORTCUTS
   ============================================================ */
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') {
    if (state.searchOpen) closeSearch();
    if (state.cartOpen) closeCart();
    if (state.mobileMenuOpen) closeMobileMenu();
    closeQuickView();
  }
  if ((e.ctrlKey || e.metaKey) && e.key === 'k') {
    e.preventDefault();
    openSearch();
  }
});

/* ============================================================
   17. MOBILE LINKS CLOSE MENU
   ============================================================ */
function initMobileLinks() {
  $$('.mobile-menu a').forEach(link => {
    link.addEventListener('click', closeMobileMenu);
  });
}

/* ============================================================
   INIT — wire up all events
   ============================================================ */
function init() {
  // Cart
  $('#cartToggle')?.addEventListener('click', openCart);
  $('#cartClose')?.addEventListener('click', closeCart);
  $('#cartOverlay')?.addEventListener('click', closeCart);

  // Search
  $('#searchToggle')?.addEventListener('click', openSearch);
  $('#searchClose')?.addEventListener('click', closeSearch);

  // Modal
  $('#modalClose')?.addEventListener('click', closeQuickView);
  $('#modalOverlay')?.addEventListener('click', closeQuickView);

  // Mobile menu
  $('#hamburger')?.addEventListener('click', toggleMobileMenu);

  // All feature inits
  initAnnounceBar();
  initNavScroll();
  initFilters();
  initProductEvents();
  initReveal();
  initNewsletter();
  initCartLinks();
  initLoadMore();
  initCheckout();
  initMobileLinks();

  // Mark all .product-card and other key els as reveal
  $$('.product-card, .cat-card, .pillar, .arrival-item').forEach(el => {
    if (!el.classList.contains('reveal')) el.classList.add('reveal');
  });

  // Wishlist toggle on nav
  $('#wishlistToggle')?.addEventListener('click', () => {
    showToast(`You have ${state.wishlist.size} item${state.wishlist.size !== 1 ? 's' : ''} wishlisted.`, 'info', '❤️');
  });

  // Search input — live filter hint
  $('#searchInput')?.addEventListener('input', (e) => {
    const q = e.target.value.toLowerCase();
    if (q.length > 2) {
      const match = Object.values(products).find(p =>
        p.name.toLowerCase().includes(q) || p.brand.toLowerCase().includes(q)
      );
      if (match) {
        showToast(`Found: ${match.name}`, 'info', '🔍');
      }
    }
  });

  console.log('%c🐐 Amazani Dev Mode', 'color:#1C3829;font-size:16px;font-weight:bold;');
  console.log('%cNairobi\'s finest thrift platform — loaded.', 'color:#3B7258;');
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', init);
} else {
  init();
}
