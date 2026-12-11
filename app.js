/* ==========================================================================
   DREAM Atelier — Dynamic E-Commerce & Interactive Studio Logic
   ========================================================================== */

const KITCHEN_PRODUCTS = [
  {
    id: 'milano-island',
    name: 'The Milano Waterfall Island',
    category: 'island',
    categoryLabel: 'Island Kitchen',
    price: 449000,
    rating: 4.9,
    reviews: 128,
    badge: 'BESTSELLER',
    dims: '14 ft × 11 ft',
    core: '18mm BWP Marine Ply',
    image: 'assets/images/hero-kitchen.jpg',
    description:
      'Architectural walnut base cabinetry paired with matte alabaster uppers and a sweeping Calacatta quartz waterfall island with integrated seating.',
    finishes: ['Smoked Walnut', 'Warm Alabaster', 'Matte Sage'],
    swatches: ['#6B4E3D', '#EAE3D5', '#5F6F65']
  },
  {
    id: 'nordic-sage-l',
    name: 'Nordic Sage L-Shape Suite',
    category: 'lshape',
    categoryLabel: 'L-Shape Kitchen',
    price: 319000,
    rating: 4.8,
    reviews: 94,
    badge: 'POPULAR',
    dims: '12 ft × 9 ft',
    core: '18mm BWP Marine Ply',
    image: 'assets/images/kitchen-lshape.jpg',
    description:
      'Handleless matte sage green cabinetry accented with warm oak open shelving, crisp white quartz counters, and concealed under-cabinet LED strips.',
    finishes: ['Matte Sage', 'Warm Oak', 'Cashmere Lacquer'],
    swatches: ['#5F6F65', '#C19A6B', '#D6C7B2']
  },
  {
    id: 'obsidian-brass-u',
    name: 'Obsidian & Brass U-Shape',
    category: 'ushape',
    categoryLabel: 'U-Shape Kitchen',
    price: 399000,
    rating: 4.9,
    reviews: 76,
    badge: 'ARCHITECTURAL',
    dims: '13 ft × 12 ft',
    core: '18mm HDHMR + Marine',
    image: 'assets/images/kitchen-ushape.jpg',
    description:
      'Bold charcoal oak cabinetry with brushed brass inlays, a built-in appliance tower, illuminated vertical wine rack, and Nero Marquina backsplash.',
    finishes: ['Charcoal Oak', 'Brushed Brass', 'Smoked Walnut'],
    swatches: ['#2B2724', '#C59B5F', '#6B4E3D']
  },
  {
    id: 'cashmere-galley',
    name: 'Cashmere Parallel Galley',
    category: 'parallel',
    categoryLabel: 'Parallel Kitchen',
    price: 279000,
    rating: 4.7,
    reviews: 63,
    badge: 'SPACE SAVER',
    dims: '11 ft × 8 ft',
    core: '18mm BWP Marine Ply',
    image: 'assets/images/kitchen-parallel.jpg',
    description:
      'Dual-run ergonomic galley layout in satin cashmere lacquer featuring illuminated fluted glass tall cabinets and natural veined stone worktops.',
    finishes: ['Cashmere Lacquer', 'Warm Alabaster', 'Matte Sage'],
    swatches: ['#D6C7B2', '#EAE3D5', '#5F6F65']
  },
  {
    id: 'lumina-tall-pantry',
    name: 'Lumina Pull-Out Tall Pantry',
    category: 'pantry',
    categoryLabel: 'Pantry & Storage',
    price: 98500,
    rating: 5.0,
    reviews: 112,
    badge: 'MODULAR UNIT',
    dims: '3 ft × 7 ft Tall',
    core: 'German Blum Tandembox',
    image: 'assets/images/kitchen-pantry.jpg',
    description:
      'Full-extension soft-close tall larder unit with warm vertical LED strips, tempered glass racks, and dovetail walnut cutlery organizer drawers.',
    finishes: ['Smoked Walnut', 'Warm Alabaster', 'Charcoal Oak'],
    swatches: ['#6B4E3D', '#EAE3D5', '#2B2724']
  },
  {
    id: 'verona-chef-island',
    name: 'Verona Chef Island Module',
    category: 'island',
    categoryLabel: 'Island Kitchen',
    price: 349000,
    rating: 4.8,
    reviews: 51,
    badge: 'NEW 2026',
    dims: '12 ft × 10 ft',
    core: '18mm BWP Marine Ply',
    image: 'assets/images/hero-kitchen.jpg',
    description:
      'Designed for culinary enthusiasts with deep pot drawers, integrated spice pull-outs, waterfall stone edge, and brushed brass pendant readiness.',
    finishes: ['Warm Alabaster', 'Smoked Walnut', 'Matte Sage'],
    swatches: ['#EAE3D5', '#6B4E3D', '#5F6F65']
  }
];

// State
let activeCategory = 'all';
let activeSort = 'featured';
let searchQuery = '';
let cart = JSON.parse(localStorage.getItem('dream_kitchen_cart') || '[]');
let wishlist = JSON.parse(localStorage.getItem('dream_kitchen_wishlist') || '[]');
let currentModalProduct = null;
let currentModalFinish = '';

// Studio Configurator State
const studioState = {
  layout: 'Island Layout',
  basePrice: 420000,
  image: 'assets/images/hero-kitchen.jpg',
  finish: 'Matte Sage',
  finishAdd: 0,
  tint: 'rgba(95, 111, 101, 0.14)',
  counter: 'Calacatta Quartz',
  counterAdd: 48000,
  sizeFt: 12
};

// DOM Elements
const productGrid = document.getElementById('productGrid');
const filterPills = document.getElementById('filterPills');
const sortSelect = document.getElementById('sortSelect');
const searchToggleBtn = document.getElementById('searchToggleBtn');
const searchDrawer = document.getElementById('searchDrawer');
const globalSearchInput = document.getElementById('globalSearchInput');
const clearSearchBtn = document.getElementById('clearSearchBtn');
const cartCountEl = document.getElementById('cartCount');
const wishlistCountEl = document.getElementById('wishlistCount');
const toastEl = document.getElementById('toast');

// Currency Formatter (Indian Rupees)
const formatINR = (num) => '₹' + Number(num).toLocaleString('en-IN');

// Toast Notification
let toastTimer;
function showToast(msg) {
  toastEl.textContent = msg;
  toastEl.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toastEl.classList.remove('show'), 2800);
}

// Persist State
function saveState() {
  localStorage.setItem('dream_kitchen_cart', JSON.stringify(cart));
  localStorage.setItem('dream_kitchen_wishlist', JSON.stringify(wishlist));
  updateBadges();
}

function updateBadges(animate = false) {
  const totalQty = cart.reduce((sum, item) => sum + item.qty, 0);
  cartCountEl.textContent = totalQty;
  document.getElementById('drawerCartCount').textContent = totalQty;
  wishlistCountEl.textContent = wishlist.length;
  document.getElementById('drawerWishlistCount').textContent = wishlist.length;

  if (animate) {
    cartCountEl.classList.remove('badge-bounce');
    void cartCountEl.offsetWidth;
    cartCountEl.classList.add('badge-bounce');
  }
}

// ==========================================================================
// Product Catalog Rendering & Filtering
// ==========================================================================
function renderProducts() {
  let list = [...KITCHEN_PRODUCTS];

  if (activeCategory !== 'all') {
    list = list.filter((p) => p.category === activeCategory);
  }

  if (searchQuery.trim()) {
    const q = searchQuery.toLowerCase();
    list = list.filter(
      (p) =>
        p.name.toLowerCase().includes(q) ||
        p.categoryLabel.toLowerCase().includes(q) ||
        p.description.toLowerCase().includes(q) ||
        p.finishes.some((f) => f.toLowerCase().includes(q))
    );
  }

  if (activeSort === 'price-asc') list.sort((a, b) => a.price - b.price);
  else if (activeSort === 'price-desc') list.sort((a, b) => b.price - a.price);
  else if (activeSort === 'rating') list.sort((a, b) => b.rating - a.rating);

  if (!list.length) {
    productGrid.innerHTML = `
      <div class="empty-state" style="grid-column: 1 / -1;">
        <h3>No modular kitchens matched "${searchQuery}"</h3>
        <p style="margin-top:0.5rem;">Try clearing your search or selecting "All Designs".</p>
      </div>`;
    return;
  }

  productGrid.innerHTML = list
    .map((p, idx) => {
      const isSaved = wishlist.includes(p.id);
      const emi = Math.round(p.price / 24);
      return `
      <article class="product-card" style="animation-delay:${idx * 60}ms">
        <div class="product-media" onclick="openProductModal('${p.id}')">
          <img src="${p.image}" alt="${p.name}" decoding="async" />
          <span class="product-badge">${p.badge}</span>
          <button class="wishlist-toggle ${isSaved ? 'saved' : ''}" onclick="event.stopPropagation(); toggleWishlist('${p.id}')" aria-label="Save design">
            ${isSaved ? '♥' : '♡'}
          </button>
          <button class="quick-view-pill" onclick="event.stopPropagation(); openProductModal('${p.id}')">Quick View</button>
        </div>
        <div class="product-body">
          <div class="product-meta-top">
            <span>${p.categoryLabel} · ${p.dims}</span>
            <span class="product-rating">★ ${p.rating} (${p.reviews})</span>
          </div>
          <h3 class="product-title" onclick="openProductModal('${p.id}')">${p.name}</h3>
          <p class="product-desc">${p.description}</p>
          <div class="product-swatches">
            ${p.swatches.map((hex) => `<span class="mini-swatch" style="background:${hex}"></span>`).join('')}
            <span style="font-size:0.74rem; color:var(--ink-light); margin-left:4px;">${p.finishes.length} finishes</span>
          </div>
          <div class="product-footer">
            <div class="price-wrap">
              <strong>${formatINR(p.price)}</strong>
              <small>From ${formatINR(emi)}/mo · Installed</small>
            </div>
            <button class="add-btn" onclick="addToCart('${p.id}', null, this)">+ Add to Cart</button>
          </div>
        </div>
      </article>`;
    })
    .join('');
}

// Filter & Category Strip Events
filterPills.addEventListener('click', (e) => {
  const btn = e.target.closest('.pill');
  if (!btn) return;
  activeCategory = btn.dataset.filter;
  document.querySelectorAll('.pill').forEach((p) => p.classList.remove('active'));
  btn.classList.add('active');
  renderProducts();
});

document.querySelectorAll('.strip-card').forEach((card) => {
  card.addEventListener('click', () => {
    const cat = card.dataset.catJump;
    activeCategory = cat;
    document.querySelectorAll('.strip-card').forEach((c) => c.classList.remove('active'));
    card.classList.add('active');
    document.querySelectorAll('.pill').forEach((p) => {
      p.classList.toggle('active', p.dataset.filter === cat);
    });
    document.getElementById('collections').scrollIntoView({ behavior: 'smooth' });
    renderProducts();
  });
});

sortSelect.addEventListener('change', (e) => {
  activeSort = e.target.value;
  renderProducts();
});

// Search Bar Toggle
searchToggleBtn.addEventListener('click', () => {
  searchDrawer.classList.toggle('open');
  if (searchDrawer.classList.contains('open')) globalSearchInput.focus();
});

globalSearchInput.addEventListener('input', (e) => {
  searchQuery = e.target.value;
  renderProducts();
});

clearSearchBtn.addEventListener('click', () => {
  searchQuery = '';
  globalSearchInput.value = '';
  renderProducts();
});

// ==========================================================================
// Cart & Wishlist Logic
// ==========================================================================
window.addToCart = function (productId, customFinish = null, btnEl = null) {
  const product = KITCHEN_PRODUCTS.find((p) => p.id === productId);
  if (!product) return;
  const finish = customFinish || product.finishes[0];
  const key = `${product.id}__${finish}`;
  const existing = cart.find((item) => item.key === key);

  if (existing) {
    existing.qty += 1;
  } else {
    cart.push({
      key,
      id: product.id,
      name: product.name,
      finish,
      price: product.price,
      image: product.image,
      qty: 1
    });
  }

  if (btnEl) {
    const orig = btnEl.textContent;
    btnEl.classList.add('added');
    btnEl.textContent = '✓ Added';
    setTimeout(() => {
      btnEl.classList.remove('added');
      btnEl.textContent = orig;
    }, 1100);
  }

  saveState();
  updateBadges(true);
  renderCart();
  showToast(`Added "${product.name}" (${finish}) to cart`);
};

window.toggleWishlist = function (productId) {
  const idx = wishlist.indexOf(productId);
  if (idx === -1) {
    wishlist.push(productId);
    showToast('Saved to your kitchen wishlist');
  } else {
    wishlist.splice(idx, 1);
    showToast('Removed from saved designs');
  }
  saveState();
  renderProducts();
  renderWishlist();
};

function renderCart() {
  const container = document.getElementById('cartItemsContainer');
  const subtotalEl = document.getElementById('cartSubtotal');

  if (!cart.length) {
    container.innerHTML = `
      <div class="empty-state">
        <p style="font-size:2rem; margin-bottom:0.5rem;">🛋️</p>
        <h4>Your kitchen cart is empty</h4>
        <p style="font-size:0.85rem; margin-top:0.4rem;">Explore our modular collections or customize a layout in the 3D Studio.</p>
      </div>`;
    subtotalEl.textContent = '₹0';
    return;
  }

  let subtotal = 0;
  container.innerHTML = cart
    .map((item) => {
      subtotal += item.price * item.qty;
      return `
      <div class="cart-item">
        <img src="${item.image}" alt="${item.name}" />
        <div>
          <div class="cart-item-title">${item.name}</div>
          <div class="cart-item-sub">${item.finish}</div>
          <div class="cart-item-row">
            <div class="qty-control">
              <button onclick="updateQty('${item.key}', -1)" aria-label="Decrease quantity">−</button>
              <span>${item.qty}</span>
              <button onclick="updateQty('${item.key}', 1)" aria-label="Increase quantity">+</button>
            </div>
            <strong>${formatINR(item.price * item.qty)}</strong>
          </div>
          <button class="remove-link" onclick="removeCartItem('${item.key}')">Remove</button>
        </div>
      </div>`;
    })
    .join('');

  subtotalEl.textContent = formatINR(subtotal);
}

window.updateQty = function (key, delta) {
  const item = cart.find((i) => i.key === key);
  if (!item) return;
  item.qty += delta;
  if (item.qty <= 0) {
    cart = cart.filter((i) => i.key !== key);
  }
  saveState();
  renderCart();
};

window.removeCartItem = function (key) {
  cart = cart.filter((i) => i.key !== key);
  saveState();
  renderCart();
};

function renderWishlist() {
  const container = document.getElementById('wishlistItemsContainer');
  if (!wishlist.length) {
    container.innerHTML = `
      <div class="empty-state">
        <h4>No saved designs yet</h4>
        <p style="font-size:0.85rem; margin-top:0.4rem;">Tap the heart icon on any kitchen collection to save it for later.</p>
      </div>`;
    return;
  }

  container.innerHTML = wishlist
    .map((id) => {
      const p = KITCHEN_PRODUCTS.find((prod) => prod.id === id);
      if (!p) return '';
      return `
      <div class="cart-item">
        <img src="${p.image}" alt="${p.name}" />
        <div>
          <div class="cart-item-title">${p.name}</div>
          <div class="cart-item-sub">${p.categoryLabel} · ${formatINR(p.price)}</div>
          <div class="cart-item-row" style="margin-top:0.4rem;">
            <button class="add-btn" onclick="addToCart('${p.id}')">Move to Cart</button>
            <button class="remove-link" onclick="toggleWishlist('${p.id}')">Remove</button>
          </div>
        </div>
      </div>`;
    })
    .join('');
}

// ==========================================================================
// Drawers & Modals
// ==========================================================================
const cartDrawer = document.getElementById('cartDrawer');
const cartBackdrop = document.getElementById('cartBackdrop');
const wishlistDrawer = document.getElementById('wishlistDrawer');
const wishlistBackdrop = document.getElementById('wishlistBackdrop');
const productModalBackdrop = document.getElementById('productModalBackdrop');
const checkoutModalBackdrop = document.getElementById('checkoutModalBackdrop');

function openCart() {
  renderCart();
  cartDrawer.classList.add('open');
  cartBackdrop.classList.add('open');
}
function closeCart() {
  cartDrawer.classList.remove('open');
  cartBackdrop.classList.remove('open');
}

document.getElementById('cartBtn').addEventListener('click', openCart);
document.getElementById('closeCartBtn').addEventListener('click', closeCart);
cartBackdrop.addEventListener('click', closeCart);

function openWishlist() {
  renderWishlist();
  wishlistDrawer.classList.add('open');
  wishlistBackdrop.classList.add('open');
}
function closeWishlist() {
  wishlistDrawer.classList.remove('open');
  wishlistBackdrop.classList.remove('open');
}

document.getElementById('wishlistBtn').addEventListener('click', openWishlist);
document.getElementById('closeWishlistBtn').addEventListener('click', closeWishlist);
wishlistBackdrop.addEventListener('click', closeWishlist);

// Quick View Modal
window.openProductModal = function (productId) {
  const p = KITCHEN_PRODUCTS.find((item) => item.id === productId);
  if (!p) return;
  currentModalProduct = p;
  currentModalFinish = p.finishes[0];

  document.getElementById('modalImg').src = p.image;
  document.getElementById('modalImg').alt = p.name;
  document.getElementById('modalBadge').textContent = p.badge;
  document.getElementById('modalCategory').textContent = p.categoryLabel.toUpperCase();
  document.getElementById('modalTitle').textContent = p.name;
  document.getElementById('modalRating').textContent = `★★★★★ (${p.rating} · ${p.reviews} reviews)`;
  document.getElementById('modalPrice').textContent = formatINR(p.price);
  document.getElementById('modalDesc').textContent = p.description;
  document.getElementById('modalDims').textContent = p.dims;
  document.getElementById('modalCore').textContent = p.core;

  const pillsWrap = document.getElementById('modalFinishPills');
  pillsWrap.innerHTML = p.finishes
    .map(
      (fin, i) =>
        `<button class="chip ${i === 0 ? 'active' : ''}" onclick="selectModalFinish(this, '${fin}')">${fin}</button>`
    )
    .join('');

  productModalBackdrop.classList.add('open');
};

window.selectModalFinish = function (el, finish) {
  currentModalFinish = finish;
  document.querySelectorAll('#modalFinishPills .chip').forEach((c) => c.classList.remove('active'));
  el.classList.add('active');
};

document.getElementById('closeProductModal').addEventListener('click', () => {
  productModalBackdrop.classList.remove('open');
});
productModalBackdrop.addEventListener('click', (e) => {
  if (e.target === productModalBackdrop) productModalBackdrop.classList.remove('open');
});

document.getElementById('modalAddToCartBtn').addEventListener('click', () => {
  if (!currentModalProduct) return;
  addToCart(currentModalProduct.id, currentModalFinish);
  productModalBackdrop.classList.remove('open');
  openCart();
});

document.getElementById('modalSaveBtn').addEventListener('click', () => {
  if (!currentModalProduct) return;
  toggleWishlist(currentModalProduct.id);
});

// Checkout Modal
document.getElementById('checkoutBtn').addEventListener('click', () => {
  if (!cart.length) {
    showToast('Add a kitchen module before checking out');
    return;
  }
  const total = cart.reduce((s, i) => s + i.price * i.qty, 0);
  document.getElementById('checkoutTotalAmount').textContent = formatINR(total);
  document.getElementById('checkoutFormView').hidden = false;
  document.getElementById('checkoutSuccessView').hidden = true;
  closeCart();
  checkoutModalBackdrop.classList.add('open');
});

document.getElementById('closeCheckoutModal').addEventListener('click', () => {
  checkoutModalBackdrop.classList.remove('open');
});

document.getElementById('checkoutForm').addEventListener('submit', (e) => {
  e.preventDefault();
  const ref = '#DRM-' + Math.floor(10000 + Math.random() * 90000);
  document.getElementById('orderRef').textContent = ref;
  document.getElementById('checkoutFormView').hidden = true;
  document.getElementById('checkoutSuccessView').hidden = false;
  cart = [];
  saveState();
  renderCart();
});

document.getElementById('doneCheckoutBtn').addEventListener('click', () => {
  checkoutModalBackdrop.classList.remove('open');
});

// ==========================================================================
// Interactive 3D Studio Customizer
// ==========================================================================
function updateStudioUI(animate = false) {
  const sizePremium = Math.max(0, (studioState.sizeFt - 10) * 22000);
  const total = studioState.basePrice + studioState.finishAdd + studioState.counterAdd + sizePremium;

  const previewImg = document.getElementById('studioPreviewImg');
  if (previewImg.getAttribute('src') !== studioState.image) {
    previewImg.src = studioState.image;
    previewImg.classList.remove('studio-img-swap');
    void previewImg.offsetWidth;
    previewImg.classList.add('studio-img-swap');
  }

  document.getElementById('previewTint').style.backgroundColor = studioState.tint;
  document.getElementById('hudLayout').textContent = studioState.layout;
  document.getElementById('hudFinish').textContent = studioState.finish;
  document.getElementById('hudCounter').textContent = studioState.counter;
  document.getElementById('selectedFinishName').textContent = studioState.finish;
  document.getElementById('sizeLabel').textContent = `${studioState.sizeFt} ft`;

  const priceEl = document.getElementById('studioPrice');
  priceEl.textContent = formatINR(total);
  if (animate) {
    priceEl.classList.remove('price-pop');
    void priceEl.offsetWidth;
    priceEl.classList.add('price-pop');
    setTimeout(() => priceEl.classList.remove('price-pop'), 260);
  }

  return total;
}

document.getElementById('layoutChips').addEventListener('click', (e) => {
  const btn = e.target.closest('.chip');
  if (!btn) return;
  document.querySelectorAll('#layoutChips .chip').forEach((c) => c.classList.remove('active'));
  btn.classList.add('active');
  studioState.layout = btn.dataset.layout;
  studioState.basePrice = Number(btn.dataset.base);
  studioState.image = btn.dataset.img;
  updateStudioUI(true);
});

document.getElementById('finishSwatches').addEventListener('click', (e) => {
  const btn = e.target.closest('.swatch-btn');
  if (!btn) return;
  document.querySelectorAll('#finishSwatches .swatch-btn').forEach((s) => s.classList.remove('active'));
  btn.classList.add('active');
  studioState.finish = btn.dataset.finish;
  studioState.tint = btn.dataset.tint;
  studioState.finishAdd = Number(btn.dataset.add);
  updateStudioUI(true);
});

document.getElementById('counterChips').addEventListener('click', (e) => {
  const btn = e.target.closest('.chip');
  if (!btn) return;
  document.querySelectorAll('#counterChips .chip').forEach((c) => c.classList.remove('active'));
  btn.classList.add('active');
  studioState.counter = btn.dataset.counter;
  studioState.counterAdd = Number(btn.dataset.add);
  document.getElementById('ctSwatchSample').style.background = btn.dataset.color;
  updateStudioUI(true);
});

document.getElementById('sizeSlider').addEventListener('input', (e) => {
  studioState.sizeFt = Number(e.target.value);
  updateStudioUI(true);
});

const ledToggleBtn = document.getElementById('ledToggleBtn');
const previewStage = document.getElementById('previewStage');
ledToggleBtn.addEventListener('click', () => {
  const isOn = previewStage.classList.toggle('led-on');
  ledToggleBtn.classList.toggle('active', isOn);
  ledToggleBtn.setAttribute('aria-pressed', String(isOn));
  document.getElementById('ledStatusText').textContent = isOn ? 'ON' : 'OFF';
});

document.getElementById('addCustomToCartBtn').addEventListener('click', () => {
  const price = updateStudioUI();
  const customSpec = `${studioState.finish} · ${studioState.counter} · ${studioState.sizeFt} ft`;
  const key = `custom__${studioState.layout}__${customSpec}`;
  const existing = cart.find((i) => i.key === key);

  if (existing) {
    existing.qty += 1;
  } else {
    cart.push({
      key,
      id: 'custom-studio',
      name: `Custom ${studioState.layout}`,
      finish: customSpec,
      price,
      image: studioState.image,
      qty: 1
    });
  }
  saveState();
  renderCart();
  openCart();
  showToast('Custom kitchen build added to cart!');
});

// ==========================================================================
// Consultation Form, Mobile Menu, Scroll Reveal & Counters
// ==========================================================================
document.getElementById('consultForm').addEventListener('submit', (e) => {
  e.preventDefault();
  const name = document.getElementById('cName').value;
  e.target.reset();
  showToast(`Thank you, ${name}! Your 3D design session is booked.`);
});

document.getElementById('mobileMenuBtn').addEventListener('click', () => {
  document.getElementById('navLinks').classList.toggle('open');
});

document.querySelectorAll('#navLinks a').forEach((link) => {
  link.addEventListener('click', () => {
    document.getElementById('navLinks').classList.remove('open');
  });
});

const navbarEl = document.getElementById('navbar');
const scrollProgressEl = document.getElementById('scrollProgress');
let scrollTicking = false;
let isScrolled = false;

function updateOnScroll() {
  scrollTicking = false;
  const scrollY = window.scrollY;
  const shouldBeScrolled = scrollY > 20;
  if (navbarEl && shouldBeScrolled !== isScrolled) {
    isScrolled = shouldBeScrolled;
    navbarEl.classList.toggle('scrolled', isScrolled);
  }

  if (scrollProgressEl) {
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    const ratio = docHeight > 0 ? Math.min(1, Math.max(0, scrollY / docHeight)) : 0;
    scrollProgressEl.style.transform = `scaleX(${ratio})`;
  }
}

window.addEventListener(
  'scroll',
  () => {
    if (!scrollTicking) {
      scrollTicking = true;
      requestAnimationFrame(updateOnScroll);
    }
  },
  { passive: true }
);

// Subtle 3D tilt on Hero Frame for desktop pointers (rAF-throttled)
const heroFrame = document.querySelector('.hero-image-frame');
if (heroFrame && window.matchMedia('(pointer: fine)').matches) {
  let tiltTicking = false;
  let lastMouseEvent = null;

  heroFrame.addEventListener(
    'mousemove',
    (e) => {
      lastMouseEvent = e;
      if (!tiltTicking) {
        tiltTicking = true;
        requestAnimationFrame(() => {
          tiltTicking = false;
          if (!lastMouseEvent) return;
          const rect = heroFrame.getBoundingClientRect();
          const x = (lastMouseEvent.clientX - rect.left) / rect.width - 0.5;
          const y = (lastMouseEvent.clientY - rect.top) / rect.height - 0.5;
          heroFrame.style.transform = `perspective(1000px) rotateY(${x * 4}deg) rotateX(${-y * 4}deg)`;
        });
      }
    },
    { passive: true }
  );
  heroFrame.addEventListener('mouseleave', () => {
    lastMouseEvent = null;
    heroFrame.style.transform = '';
  });
}

// Intersection Observer for Reveal Animations & Metric Counters
const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        revealObserver.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.12 }
);

document.querySelectorAll('.reveal-up, .reveal-scale').forEach((el) => revealObserver.observe(el));

function animateCounters() {
  document.querySelectorAll('.counter').forEach((counter) => {
    const target = Number(counter.dataset.target);
    const duration = 1400;
    const start = performance.now();
    function tick(now) {
      const progress = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      counter.textContent = Math.floor(eased * target).toLocaleString('en-US');
      if (progress < 1) requestAnimationFrame(tick);
      else counter.textContent = target.toLocaleString('en-US');
    }
    requestAnimationFrame(tick);
  });
}

// Initialize App
updateBadges();
renderProducts();
updateStudioUI();
animateCounters();

// Preload & decode all modular kitchen images immediately for 0ms studio & modal switching
[
  'assets/images/hero-kitchen.jpg',
  'assets/images/kitchen-lshape.jpg',
  'assets/images/kitchen-ushape.jpg',
  'assets/images/kitchen-parallel.jpg',
  'assets/images/kitchen-pantry.jpg'
].forEach((src) => {
  const img = new Image();
  img.src = src;
  if (img.decode) {
    img.decode().catch(() => {});
  }
});
