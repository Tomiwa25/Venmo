(() => {
  'use strict';

  /* ==========================================================================
     1. CATALOG PRODUCTS & SPECIFICATIONS
     ========================================================================== */
  const products = [
    // -------------------------------------------------------------
    // WALLETS (₦15,000 – ₦35,000)
    // -------------------------------------------------------------
    {
      id: 'wallet-01',
      name: 'The Atelier Snap Bifold',
      category: 'wallet',
      finish: 'Caramel / Solid Brass Snap',
      price: 22500,
      image: 'assets/products/wallet-tan-snap.jpg',
      leather: 'Full-Grain Tuscan Vachetta Cowhide',
      hardware: 'Concealed Solid Brass Snap Tab',
      stitch: '8 SPI Cream Linen Saddle Stitch',
      edge: 'Heated Iron Creased & Friction Burnished',
      description: 'Handcrafted full-grain saddle tan leather bifold featuring an engineered exterior snap-strap closure, hand-creased perimeter borders, and dual banknote sleeves.'
    },
    {
      id: 'wallet-02',
      name: 'The Architect Vertical Wallet',
      category: 'wallet',
      finish: 'Cognac / Side Retention Tab',
      price: 19000,
      image: 'assets/products/wallet-vertical-tan.jpg',
      leather: 'Full-Grain Vegetable-Tanned Buttero',
      hardware: 'Reinforced Leather Snap Tab',
      stitch: 'Tonal Waxed Flax Saddle Seam',
      edge: 'Glass-Smooth Tokonole Polished Edge',
      description: 'Slim vertical profile crafted from vegetable-tanned vachetta leather with a secure side retention tab, quick-access exterior slot, and travel passport sleeve.'
    },
    {
      id: 'wallet-03',
      name: 'The Executive Noir Bifold',
      category: 'wallet',
      finish: 'Obsidian / Perimeter Saddle Stitch',
      price: 24500,
      image: 'assets/products/wallet-black-bifold.jpg',
      leather: 'French Box Calf Leather',
      hardware: 'Minimalist Plain Exterior (No Badges)',
      stitch: 'Fine 9 SPI Tone-on-Tone Stitching',
      edge: 'Matte Hand-Painted Architectural Border',
      description: 'Sleek black calfskin bifold with hand-turned edges, 8 beveled card slots, and dual currency compartments. 100% plain leather without labels or hardware plates.'
    },
    {
      id: 'wallet-04',
      name: 'The Heritage Trifold',
      category: 'wallet',
      finish: 'Deep Espresso / ID Thumb-Slide',
      price: 28500,
      image: 'assets/products/wallet-espresso-trifold.jpg',
      leather: 'Italian Pull-Up Vegetable-Tanned Calfskin',
      hardware: 'Reinforced Internal Gusset',
      stitch: 'Waxed Polyester Thread Saddle Seams',
      edge: 'Hand-Skived Beveled Borders',
      description: 'Deep espresso Italian calfskin trifold architecture featuring 6 precision-cut card slots, thumb-slide credential window, and reinforced double bill sleeve. 100% plain leather.'
    },
    {
      id: 'wallet-05',
      name: 'The Saddle Snap Bifold',
      category: 'wallet',
      finish: 'Dark Chocolate / Snap Tab',
      price: 26000,
      image: 'assets/products/wallet-espresso-snap.jpg',
      leather: 'Full-Grain Oiled Pull-Up Leather',
      hardware: 'Solid Brass Snap Retention Clasp',
      stitch: 'Heavyweight Flax Stitching',
      edge: 'Natural Beeswax Friction Burnished',
      description: 'Rich dark chocolate pull-up leather bifold featuring an exterior snap retention clasp, natural pull-up depth, and reinforced banknote compartment.'
    },
    {
      id: 'wallet-06',
      name: 'The Atelier Collector Edition',
      category: 'wallet',
      finish: 'Curated Palette / Snap Closure',
      price: 32000,
      image: 'assets/products/wallet-trio-atelier.jpg',
      leather: 'Curated Full-Grain Steerhide',
      hardware: 'Hand-Set Snap Hardware',
      stitch: 'Double-Needle Saddle Stitching',
      edge: 'Multi-Stage Hand-Burnished Perimeter',
      description: 'Atelier master craftsman edition featuring our signature snap architecture in vegetable-tanned steerhide, burnished with organic beeswax.'
    },

    // -------------------------------------------------------------
    // BELTS (₦30,000 – ₦75,000)
    // -------------------------------------------------------------
    {
      id: 'belt-01',
      name: 'The Classic Dress Belt',
      category: 'belt',
      finish: 'Obsidian / Brushed Palladium Nickel',
      price: 54000,
      image: 'assets/products/belt-black-nickel.jpg',
      leather: 'Full-Grain Tuscan Bridle Leather',
      hardware: 'Solid Hypoallergenic Brushed Palladium Buckle',
      stitch: '8 SPI Tone-on-Tone Hand Saddle Stitch',
      edge: 'Hand-Burnished Natural Beeswax',
      description: 'An architectural everyday belt with clean proportions. Cut exclusively from the hide double-butt to eliminate stretch, finished with an understated brushed palladium buckle.'
    },
    {
      id: 'belt-02',
      name: 'The Signature Cognac Belt',
      category: 'belt',
      finish: 'Cognac / Solid Cast Brass',
      price: 58000,
      image: 'assets/products/belt-cognac-brass.jpg',
      leather: 'English Bridle Leather (Sedgwick, UK)',
      hardware: 'Solid Cast Brass with Satin Gold Finish',
      stitch: 'Contrast Honey Flax Hand Saddle Stitch',
      edge: 'Glass-Smooth Tokonole Friction Edge',
      description: 'Dressed with natural waxes for rich depth of color. Over months of wear, the deep cognac undertones develop an irreplaceable golden amber patina.'
    },
    {
      id: 'belt-03',
      name: 'The Tuscan Veg-Tan Coil',
      category: 'belt',
      finish: 'Natural Amber / Raw Grain',
      price: 48000,
      image: 'assets/products/belt-natural-vegtan.jpg',
      leather: '10oz Raw Tuscan Vegetable-Tanned Blank',
      hardware: 'Unmounted / Ready for Custom Hardware',
      stitch: 'Raw Uncut Craft Heritage',
      edge: 'Hand-Skived Beveled Raw Edge',
      description: 'Untreated raw vegetable-tanned belt coil sourced directly from Tuscan tanneries, engineered to develop a deep golden amber patina unique to your journey.'
    },
    {
      id: 'belt-04',
      name: 'The English Point Harness Belt',
      category: 'belt',
      finish: 'Chestnut / Hand-Beveled Tip',
      price: 38000,
      image: 'assets/products/belt-english-point.jpg',
      leather: 'Heavyweight 10oz Full-Grain Harness Leather',
      hardware: 'Solid Antiqued Roller Buckle Ready',
      stitch: 'Hand-Pierced Pricking Iron Holes',
      edge: 'Water-Burnished & Beeswax Slicked',
      description: 'Heavyweight 10oz full-grain harness leather strap hand-beveled with an authentic English point tip, burnished with natural beeswax and gum tragacanth.'
    },
    {
      id: 'belt-05',
      name: 'The Atelier Harness Belt',
      category: 'belt',
      finish: 'Mahogany / Solid Cast Brass Roller',
      price: 45000,
      image: 'assets/products/belt-hardware-artisan.jpg',
      leather: 'Mahogany Harness Bridle Leather',
      hardware: 'Solid Cast Brass Roller Buckle & Keeper',
      stitch: 'Perimeter Saddle Stitching',
      edge: 'Multiple Friction-Burnished Coats',
      description: 'Hand-cut mahogany harness strap paired with a solid cast brass roller buckle and hand-stitched leather keeper, tested for decades of daily wear.'
    },
    {
      id: 'belt-06',
      name: 'The Hand-Braided Bridle Belt',
      category: 'belt',
      finish: 'Midnight Black / Antiqued Brass',
      price: 68000,
      image: 'assets/products/belt-woven-brass.jpg',
      leather: 'Interwoven Full-Grain Bridle Strands',
      hardware: 'Heavyweight Antiqued Brass Roller Buckle',
      stitch: 'Hand-Braided Interlocking Architecture',
      edge: 'Treated Natural Grain Finish',
      description: 'Intricately hand-braided vegetable-tanned bridle leather belt paired with a solid antiqued roller buckle, dual-tone leather keeper, and burnished tip.'
    }
  ];

  const formatMoney = amount =>
    new Intl.NumberFormat('en-NG', {
      style: 'currency',
      currency: 'NGN',
      maximumFractionDigits: 0
    }).format(amount);

  /* ==========================================================================
     2. PRODUCTS CATALOG RENDERING & FILTERING
     ========================================================================== */
  const grid = document.querySelector('#product-grid');
  const filters = [...document.querySelectorAll('.filter')];
  let currentFilter = 'all';

  function setFilter(filter) {
    currentFilter = filter;
    filters.forEach(btn => {
      const active = btn.dataset.filter === filter;
      btn.classList.toggle('active', active);
      btn.setAttribute('aria-pressed', String(active));
    });

    if (!grid) return;
    grid.replaceChildren();

    const matching = products.filter(p => filter === 'all' || p.category === filter);
    matching.forEach(product => {
      const card = document.createElement('article');
      card.className = 'product-card reveal';
      card.innerHTML = `
        <div class="product-photo" data-quickview="${product.id}" tabindex="0" role="button" aria-label="View details for ${product.name}">
          <img src="${product.image}" alt="${product.name} in ${product.finish}" loading="lazy">
          <span class="product-tag">${product.category === 'belt' ? 'BELT' : 'WALLET'} / VENMO</span>
          <span class="product-quickview-badge">Quick View ↗</span>
        </div>
        <div class="product-meta">
          <div>
            <h3>${product.name}</h3>
            <p>${product.finish}</p>
          </div>
          <strong>${formatMoney(product.price)}</strong>
        </div>
        <div class="product-card-actions">
          <button class="add-button" type="button" data-add="${product.id}" aria-label="Add ${product.name} to bag">
            <span>Add to bag</span>
            <span>↗</span>
          </button>
          <button class="quickview-btn" type="button" data-quickview="${product.id}" aria-label="Inspect ${product.name}">
            👁
          </button>
        </div>
      `;
      grid.appendChild(card);
    });

    if (window.ScrollTrigger) requestAnimationFrame(() => window.ScrollTrigger.refresh());
  }

  filters.forEach(btn => btn.addEventListener('click', () => setFilter(btn.dataset.filter)));
  document.querySelectorAll('[data-filter-link]').forEach(link => {
    link.addEventListener('click', () => setFilter(link.dataset.filterLink));
  });
  setFilter('all');

  /* ==========================================================================
     3. PRODUCT QUICK VIEW MODAL
     ========================================================================== */
  const modal = document.querySelector('#product-modal');
  const modalBackdrop = document.querySelector('#modal-backdrop');
  const modalCloseBtn = document.querySelector('#modal-close-btn');
  const modalAddToBag = document.querySelector('#modal-add-to-bag');
  let activeModalProduct = null;
  let lastModalFocus = null;

  function openQuickView(productId) {
    const product = products.find(p => p.id === productId);
    if (!product || !modal) return;

    activeModalProduct = product;
    lastModalFocus = document.activeElement;

    document.querySelector('#modal-product-img').src = product.image;
    document.querySelector('#modal-product-img').alt = product.name;
    document.querySelector('#modal-product-tag').textContent = `${product.category.toUpperCase()} / VENMO ATELIER`;
    document.querySelector('#modal-product-title').textContent = product.name;
    document.querySelector('#modal-product-desc').textContent = product.description;
    document.querySelector('#modal-product-price').textContent = formatMoney(product.price);
    document.querySelector('#modal-meta-leather').textContent = product.leather;
    document.querySelector('#modal-meta-hardware').textContent = product.hardware;
    document.querySelector('#modal-meta-stitch').textContent = product.stitch;
    document.querySelector('#modal-meta-edge').textContent = product.edge;

    modalBackdrop.hidden = false;
    modal.classList.add('open');
    modal.setAttribute('aria-hidden', 'false');
    document.body.classList.add('modal-open');
    modalCloseBtn?.focus();
  }

  function closeQuickView() {
    if (!modal) return;
    modal.classList.remove('open');
    modal.setAttribute('aria-hidden', 'true');
    modalBackdrop.hidden = true;
    document.body.classList.remove('modal-open');
    if (lastModalFocus && typeof lastModalFocus.focus === 'function') {
      lastModalFocus.focus();
    }
  }

  document.addEventListener('click', e => {
    const qvTarget = e.target.closest('[data-quickview]');
    if (qvTarget) {
      openQuickView(qvTarget.dataset.quickview);
    }
  });

  document.addEventListener('keydown', e => {
    if (e.key === 'Enter' || e.key === ' ') {
      const qvTarget = document.activeElement?.closest('.product-photo[data-quickview]');
      if (qvTarget) {
        e.preventDefault();
        openQuickView(qvTarget.dataset.quickview);
      }
    }
  });

  modalCloseBtn?.addEventListener('click', closeQuickView);
  modalBackdrop?.addEventListener('click', closeQuickView);

  modalAddToBag?.addEventListener('click', () => {
    if (activeModalProduct) {
      addToCart(activeModalProduct.id);
      closeQuickView();
      openCart();
    }
  });

  /* ==========================================================================
     4. SHOPPING BAG & LOCAL STORAGE PERSISTENCE (Standard & Bespoke)
     ========================================================================== */
  const storageKey = 'venmo-concept-bag-v2';
  // Cart items structure: { [id]: { id, name, finish, price, image, quantity, isBespoke, specs } }
  let cart = {};

  try {
    const saved = JSON.parse(localStorage.getItem(storageKey) || '{}');
    if (saved && typeof saved === 'object' && !Array.isArray(saved)) {
      cart = saved;
    }
  } catch (e) {
    cart = {};
  }

  const drawer = document.querySelector('#cart-drawer');
  const backdrop = document.querySelector('#drawer-backdrop');
  const cartItemsContainer = document.querySelector('#cart-items');
  const cartCountEl = document.querySelector('#cart-count');
  const cartSubtotalEl = document.querySelector('#cart-subtotal');
  let lastDrawerFocus = null;

  function persistCart() {
    try {
      localStorage.setItem(storageKey, JSON.stringify(cart));
    } catch (e) {
      /* Safe failure if storage restricted */
    }
  }

  function renderCart() {
    if (!cartItemsContainer) return;
    cartItemsContainer.replaceChildren();
    let total = 0;
    let count = 0;

    const itemKeys = Object.keys(cart);

    itemKeys.forEach(key => {
      const item = cart[key];
      if (!item || item.quantity <= 0) return;

      count += item.quantity;
      total += item.quantity * item.price;

      const row = document.createElement('div');
      row.className = 'cart-row';
      row.innerHTML = `
        <img src="${item.image}" alt="${item.name}">
        <div>
          <strong>${item.name}</strong>
          <small>${item.finish}</small>
          ${item.specs ? `<small style="color: var(--gold);">${item.specs}</small>` : ''}
          <span>${formatMoney(item.price)}</span>
          <div class="quantity">
            <button type="button" data-cart-adjust="${item.id}" data-delta="-1" aria-label="Decrease quantity for ${item.name}">−</button>
            <output aria-label="Current quantity">${item.quantity}</output>
            <button type="button" data-cart-adjust="${item.id}" data-delta="1" aria-label="Increase quantity for ${item.name}">+</button>
          </div>
        </div>
      `;
      cartItemsContainer.appendChild(row);
    });

    if (count === 0) {
      const empty = document.createElement('div');
      empty.className = 'empty-cart';
      empty.innerHTML = `
        <p>Your shopping bag is currently empty.</p>
        <a href="#bespoke" class="button-dark" style="margin-top: 14px; font-size: 10px; padding: 12px 20px;">Design Bespoke Piece ↗</a>
      `;
      cartItemsContainer.appendChild(empty);
    }

    if (cartCountEl) cartCountEl.textContent = count;
    if (cartSubtotalEl) cartSubtotalEl.textContent = formatMoney(total);
    persistCart();
  }

  function addToCart(productId) {
    const product = products.find(p => p.id === productId);
    if (!product) return;

    if (!cart[productId]) {
      cart[productId] = {
        id: product.id,
        name: product.name,
        finish: product.finish,
        price: product.price,
        image: product.image,
        quantity: 1
      };
    } else {
      cart[productId].quantity = Math.min((cart[productId].quantity || 0) + 1, 99);
    }

    renderCart();
  }

  function openCart() {
    if (!drawer) return;
    lastDrawerFocus = document.activeElement;
    if (backdrop) backdrop.hidden = false;
    drawer.classList.add('open');
    drawer.setAttribute('aria-hidden', 'false');
    document.body.classList.add('drawer-open');
    drawer.querySelector('.drawer-close')?.focus();
  }

  function closeCart() {
    if (!drawer) return;
    drawer.classList.remove('open');
    drawer.setAttribute('aria-hidden', 'true');
    if (backdrop) backdrop.hidden = true;
    document.body.classList.remove('drawer-open');
    if (lastDrawerFocus && typeof lastDrawerFocus.focus === 'function') {
      lastDrawerFocus.focus();
    }
  }

  document.querySelector('.cart-trigger')?.addEventListener('click', openCart);
  document.querySelector('#drawer-close-btn')?.addEventListener('click', closeCart);
  backdrop?.addEventListener('click', closeCart);

  grid?.addEventListener('click', e => {
    const addBtn = e.target.closest('[data-add]');
    if (addBtn) {
      addToCart(addBtn.dataset.add);
      openCart();
    }
  });

  cartItemsContainer?.addEventListener('click', e => {
    const adjustBtn = e.target.closest('[data-cart-adjust]');
    if (!adjustBtn) return;
    const id = adjustBtn.dataset.cartAdjust;
    const delta = Number(adjustBtn.dataset.delta);

    if (cart[id]) {
      cart[id].quantity = Math.max(0, Math.min(cart[id].quantity + delta, 99));
      if (cart[id].quantity === 0) {
        delete cart[id];
      }
      renderCart();
    }
  });

  // Modal / Drawer Global Keyboard Listeners
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape') {
      if (modal && modal.classList.contains('open')) closeQuickView();
      if (drawer && drawer.classList.contains('open')) closeCart();
    }

    // Drawer Focus Trap
    if (e.key === 'Tab' && drawer && drawer.classList.contains('open')) {
      const focusable = [...drawer.querySelectorAll('button:not([disabled]), a[href]')];
      if (!focusable.length) return;
      const first = focusable[0];
      const last = focusable[focusable.length - 1];

      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    }
  });

  renderCart();

  /* ==========================================================================
     5. FEATURE 1: BESPOKE LEATHER CUSTOMIZER STUDIO
     ========================================================================== */
  const bespokeState = {
    type: 'belt', // 'belt' | 'wallet'
    material: 'buttero', // 'buttero' | 'bridle' | 'chevre' | 'pueblo'
    color: '#0b0b0b',
    colorName: 'Obsidian Noir',
    hardware: 'palladium', // 'palladium' | 'gold' | 'gunmetal' | 'brass'
    stitch: 'tone', // 'tone' | 'ecru' | 'gold' | 'charcoal'
    monogram: '',
    foil: 'blind', // 'blind' | 'gold' | 'silver'
    size: '34' // '28'..'44' for belt, 'bifold' | 'slim' for wallet
  };

  const materialNames = {
    buttero: 'Italian Buttero Full-Grain',
    bridle: 'English Bridle Leather',
    chevre: 'French Chèvre Sully Goatskin',
    pueblo: 'Badalassi Carlo Pueblo'
  };

  const materialPrices = {
    buttero: 0,
    bridle: 3500,
    chevre: 4500,
    pueblo: 2500
  };

  const hardwareNames = {
    palladium: 'Brushed Palladium Silver',
    gold: 'Champagne Satin Gold',
    gunmetal: 'Matte Gunmetal Titanium',
    brass: 'Solid Antique Brass'
  };

  const hardwareHex = {
    palladium: { stroke: '#e0e5e8', fill: '#c0c5c8' },
    gold: { stroke: '#e8cca4', fill: '#c6a77a' },
    gunmetal: { stroke: '#5a5b5e', fill: '#3d3e40' },
    brass: { stroke: '#d4ab59', fill: '#b58f4a' }
  };

  const stitchNames = {
    tone: 'Tone-on-Tone (Matching)',
    ecru: 'French Ecru Linen',
    gold: 'Champagne Gold Thread',
    charcoal: 'Charcoal Linen Stitch'
  };

  const stitchHex = {
    tone: null, // calculated from leather color
    ecru: '#f2ece1',
    gold: '#c6a77a',
    charcoal: '#222222'
  };

  const sizeContainer = document.querySelector('#size-options-container');
  const sizeHint = document.querySelector('#size-hint');
  const previewContainer = document.querySelector('#preview-svg-container');
  const bespokePriceEl = document.querySelector('#bespoke-price');
  const specLeather = document.querySelector('#spec-leather');
  const specHardware = document.querySelector('#spec-hardware');
  const specStitch = document.querySelector('#spec-stitch');

  function calculateBespokePrice() {
    const base = bespokeState.type === 'belt' ? 32000 : 26000;
    const materialAdd = materialPrices[bespokeState.material] || 0;
    const foilAdd = (bespokeState.monogram && (bespokeState.foil === 'gold' || bespokeState.foil === 'silver')) ? 2500 : 0;
    return base + materialAdd + foilAdd;
  }

  function renderSizeOptions() {
    if (!sizeContainer) return;
    sizeContainer.replaceChildren();

    if (bespokeState.type === 'belt') {
      if (sizeHint) sizeHint.textContent = '5-Hole Precision Spacing';
      const beltSizes = ['30', '32', '34', '36', '38', '40', '42'];
      if (!beltSizes.includes(bespokeState.size)) bespokeState.size = '34';

      beltSizes.forEach(s => {
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = `option-chip ${bespokeState.size === s ? 'active' : ''}`;
        btn.textContent = `${s}"`;
        btn.setAttribute('role', 'radio');
        btn.setAttribute('aria-checked', String(bespokeState.size === s));
        btn.addEventListener('click', () => {
          bespokeState.size = s;
          renderSizeOptions();
          updateBespokeVisualizer();
        });
        sizeContainer.appendChild(btn);
      });
    } else {
      if (sizeHint) sizeHint.textContent = 'Minimalist Profile';
      const walletStyles = [
        { key: 'bifold', label: 'Bifold (8 Card)' },
        { key: 'slim', label: 'Slim Sleeve (5 Card)' }
      ];
      if (bespokeState.size !== 'bifold' && bespokeState.size !== 'slim') bespokeState.size = 'bifold';

      walletStyles.forEach(w => {
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = `option-chip ${bespokeState.size === w.key ? 'active' : ''}`;
        btn.textContent = w.label;
        btn.setAttribute('role', 'radio');
        btn.setAttribute('aria-checked', String(bespokeState.size === w.key));
        btn.addEventListener('click', () => {
          bespokeState.size = w.key;
          renderSizeOptions();
          updateBespokeVisualizer();
        });
        sizeContainer.appendChild(btn);
      });
    }
  }

  function updateBespokeVisualizer() {
    const leatherColor = bespokeState.color;
    const hw = hardwareHex[bespokeState.hardware];
    const stitchColor = bespokeState.stitch === 'tone' ? (leatherColor === '#0b0b0b' ? '#333' : '#221811') : stitchHex[bespokeState.stitch];
    const foilColor = bespokeState.foil === 'gold' ? '#c6a77a' : (bespokeState.foil === 'silver' ? '#e0e5e8' : 'rgba(0,0,0,0.5)');
    const monogramText = bespokeState.monogram.toUpperCase();

    let svgHtml = '';

    if (bespokeState.type === 'belt') {
      svgHtml = `
        <svg viewBox="0 0 500 240" width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <filter id="leatherShadow" x="-10%" y="-10%" width="130%" height="130%">
              <feDropShadow dx="0" dy="12" stdDeviation="14" flood-color="#000000" flood-opacity="0.6"/>
            </filter>
            <linearGradient id="leatherShine" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stop-color="#ffffff" stop-opacity="0.15"/>
              <stop offset="50%" stop-color="#000000" stop-opacity="0"/>
              <stop offset="100%" stop-color="#000000" stop-opacity="0.3"/>
            </linearGradient>
          </defs>
          <!-- Coiled Belt Body -->
          <g filter="url(#leatherShadow)">
            <!-- Outer Loop -->
            <path d="M 90 120 C 90 50, 420 50, 420 120 C 420 190, 140 190, 140 120 C 140 80, 360 80, 360 120"
                  fill="none" stroke="${leatherColor}" stroke-width="42" stroke-linecap="round"/>
            <path d="M 90 120 C 90 50, 420 50, 420 120 C 420 190, 140 190, 140 120 C 140 80, 360 80, 360 120"
                  fill="none" stroke="url(#leatherShine)" stroke-width="42" stroke-linecap="round"/>
            <!-- Hand Saddle Stitching Edge Lines -->
            <path d="M 90 120 C 90 50, 420 50, 420 120 C 420 190, 140 190, 140 120 C 140 80, 360 80, 360 120"
                  fill="none" stroke="${stitchColor}" stroke-width="1.8" stroke-dasharray="4 3" stroke-linecap="round"/>
          </g>
          <!-- Buckle & Keepers on the left -->
          <g transform="translate(60, 95)" filter="url(#leatherShadow)">
            <!-- Buckle Frame -->
            <rect x="0" y="0" width="38" height="52" rx="8" fill="none" stroke="${hw.stroke}" stroke-width="6"/>
            <!-- Buckle Prong -->
            <rect x="16" y="22" width="22" height="7" rx="2" fill="${hw.fill}"/>
            <!-- Leather Keeper Loop -->
            <rect x="44" y="5" width="14" height="42" rx="3" fill="${leatherColor}" stroke="${stitchColor}" stroke-width="1"/>
          </g>
          <!-- Belt Holes -->
          <g fill="#151210" stroke="${stitchColor}" stroke-width="0.8">
            <circle cx="340" cy="120" r="3"/>
            <circle cx="360" cy="120" r="3"/>
            <circle cx="380" cy="120" r="3.5" fill="none" stroke="#c6a77a" stroke-width="1.5"/> <!-- Center Hole -->
            <circle cx="400" cy="120" r="3"/>
          </g>
          <!-- Monogram Stamped on Strap Tip -->
          ${monogramText ? `
            <text x="250" y="125" fill="${foilColor}" font-family="'Manrope', sans-serif" font-size="12" font-weight="800" letter-spacing="2" text-anchor="middle">
              ${monogramText}
            </text>
          ` : ''}
          <text x="250" y="225" fill="#888" font-family="'DM Sans', sans-serif" font-size="10" text-anchor="middle" letter-spacing="1">
            ${bespokeState.size}" WAIST • 5-HOLE PRECISION SPACING
          </text>
        </svg>
      `;
    } else {
      svgHtml = `
        <svg viewBox="0 0 500 240" width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <filter id="walletShadow" x="-10%" y="-10%" width="130%" height="130%">
              <feDropShadow dx="0" dy="16" stdDeviation="16" flood-color="#000000" flood-opacity="0.55"/>
            </filter>
            <linearGradient id="walletShine" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stop-color="#ffffff" stop-opacity="0.12"/>
              <stop offset="60%" stop-color="#000000" stop-opacity="0"/>
              <stop offset="100%" stop-color="#000000" stop-opacity="0.25"/>
            </linearGradient>
          </defs>
          <g transform="translate(130, 25)" filter="url(#walletShadow)">
            <!-- Main Wallet Outer Shell -->
            <rect x="0" y="0" width="240" height="170" rx="14" fill="${leatherColor}" stroke="#ffffff10" stroke-width="1"/>
            <rect x="0" y="0" width="240" height="170" rx="14" fill="url(#walletShine)"/>
            <!-- Outer Saddle Stitching Line -->
            <rect x="6" y="6" width="228" height="158" rx="10" fill="none" stroke="${stitchColor}" stroke-width="1.8" stroke-dasharray="4 3"/>
            <!-- Card Slot Curved Notch -->
            <path d="M 30 75 Q 120 100 210 75" fill="none" stroke="${stitchColor}" stroke-width="1.8" stroke-dasharray="4 3"/>
            <path d="M 30 115 Q 120 140 210 115" fill="none" stroke="${stitchColor}" stroke-width="1.8" stroke-dasharray="4 3"/>
            <!-- Atelier Hardware Accent / Snap -->
            <circle cx="120" cy="22" r="5" fill="${hw.fill}" stroke="${hw.stroke}" stroke-width="1.5"/>
            <!-- Monogram Deboss / Foil -->
            ${monogramText ? `
              <text x="120" y="152" fill="${foilColor}" font-family="'Manrope', sans-serif" font-size="13" font-weight="800" letter-spacing="3" text-anchor="middle">
                ${monogramText}
              </text>
            ` : `
              <text x="120" y="152" fill="#ffffff20" font-family="'Manrope', sans-serif" font-size="10" font-weight="700" letter-spacing="2" text-anchor="middle">
                VENMO ATELIER
              </text>
            `}
          </g>
          <text x="250" y="225" fill="#888" font-family="'DM Sans', sans-serif" font-size="10" text-anchor="middle" letter-spacing="1">
            ${bespokeState.size === 'bifold' ? 'BIFOLD ARCHITECTURE (8 CARDS)' : 'SLIM SLEEVE (5 CARDS)'}
          </text>
        </svg>
      `;
    }

    if (previewContainer) previewContainer.innerHTML = svgHtml;

    // Update Specification Tags
    if (specLeather) specLeather.textContent = `${materialNames[bespokeState.material]} (${bespokeState.colorName})`;
    if (specHardware) specHardware.textContent = hardwareNames[bespokeState.hardware];
    if (specStitch) specStitch.textContent = `${stitchNames[bespokeState.stitch]} (8 SPI)`;

    // Update Price
    if (bespokePriceEl) bespokePriceEl.textContent = formatMoney(calculateBespokePrice());
  }

  // Type Switchers
  document.querySelectorAll('.type-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.type-btn').forEach(b => {
        b.classList.remove('active');
        b.setAttribute('aria-checked', 'false');
      });
      btn.classList.add('active');
      btn.setAttribute('aria-checked', 'true');
      bespokeState.type = btn.dataset.type;
      renderSizeOptions();
      updateBespokeVisualizer();
    });
  });

  // Material Cards
  document.querySelectorAll('.material-card').forEach(card => {
    card.addEventListener('click', () => {
      document.querySelectorAll('.material-card').forEach(c => {
        c.classList.remove('active');
        c.setAttribute('aria-checked', 'false');
      });
      card.classList.add('active');
      card.setAttribute('aria-checked', 'true');
      bespokeState.material = card.dataset.material;
      updateBespokeVisualizer();
    });
  });

  // Color Swatches
  const colorNameLabel = document.querySelector('#color-name-label');
  document.querySelectorAll('.swatch-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.swatch-btn').forEach(b => {
        b.classList.remove('active');
        b.setAttribute('aria-checked', 'false');
      });
      btn.classList.add('active');
      btn.setAttribute('aria-checked', 'true');
      bespokeState.color = btn.dataset.color;
      bespokeState.colorName = btn.dataset.colorName;
      if (colorNameLabel) colorNameLabel.textContent = bespokeState.colorName;
      updateBespokeVisualizer();
    });
  });

  // Hardware Chips
  document.querySelectorAll('[data-hardware]').forEach(chip => {
    chip.addEventListener('click', () => {
      document.querySelectorAll('[data-hardware]').forEach(c => {
        c.classList.remove('active');
        c.setAttribute('aria-checked', 'false');
      });
      chip.classList.add('active');
      chip.setAttribute('aria-checked', 'true');
      bespokeState.hardware = chip.dataset.hardware;
      updateBespokeVisualizer();
    });
  });

  // Stitch Chips
  document.querySelectorAll('[data-stitch]').forEach(chip => {
    chip.addEventListener('click', () => {
      document.querySelectorAll('[data-stitch]').forEach(c => {
        c.classList.remove('active');
        c.setAttribute('aria-checked', 'false');
      });
      chip.classList.add('active');
      chip.setAttribute('aria-checked', 'true');
      bespokeState.stitch = chip.dataset.stitch;
      updateBespokeVisualizer();
    });
  });

  // Monogram & Foil
  const monogramInput = document.querySelector('#monogram-input');
  monogramInput?.addEventListener('input', e => {
    bespokeState.monogram = e.target.value.trim().slice(0, 4);
    updateBespokeVisualizer();
  });

  document.querySelectorAll('[data-foil]').forEach(chip => {
    chip.addEventListener('click', () => {
      document.querySelectorAll('[data-foil]').forEach(c => {
        c.classList.remove('active');
        c.setAttribute('aria-checked', 'false');
      });
      chip.classList.add('active');
      chip.setAttribute('aria-checked', 'true');
      bespokeState.foil = chip.dataset.foil;
      updateBespokeVisualizer();
    });
  });

  // Add Bespoke to Bag Handler
  const addBespokeBtn = document.querySelector('#add-bespoke-btn');
  addBespokeBtn?.addEventListener('click', () => {
    const bespokeId = `bespoke-${bespokeState.type}-${Date.now()}`;
    const bespokePrice = calculateBespokePrice();
    const typeLabel = bespokeState.type === 'belt' ? 'Bespoke Belt' : 'Bespoke Wallet';
    const specsSummary = `${materialNames[bespokeState.material]} • ${hardwareNames[bespokeState.hardware]} • ${bespokeState.size}${bespokeState.type === 'belt' ? '"' : ''}${bespokeState.monogram ? ` • Monogram: [${bespokeState.monogram}]` : ''}`;

    cart[bespokeId] = {
      id: bespokeId,
      name: typeLabel,
      finish: `${bespokeState.colorName} / Made-to-Order`,
      specs: specsSummary,
      price: bespokePrice,
      image: bespokeState.type === 'belt' ? 'assets/products/belt-black-nickel.jpg' : 'assets/products/wallet-tan-snap.jpg',
      quantity: 1,
      isBespoke: true
    };

    renderCart();
    openCart();
  });

  renderSizeOptions();
  updateBespokeVisualizer();

  /* ==========================================================================
     6. FEATURE 2: THE REVERSE CRAFT PROVENANCE JOURNEY
     ========================================================================== */
  const stages = [
    {
      step: 1,
      badge: 'STAGE 01 / 05',
      watermark: '01',
      subtitle: 'RAW SOURCING & SLOW PIT TANNING',
      headline: 'Raw Tuscan Vegetable-Tanned Steer',
      body: 'Sourced exclusively from heavy 9–10 oz full-grain European steer hides tanned over 60 days in Tuscan wooden vats with natural chestnut and mimosa tannins. The strap lies on the atelier cutting bench—firm, natural, aromatic, and completely free of synthetic chromium salts.',
      metric: '100% Chromium-Free Tuscan Tannin • Heavy 9–10 oz Prime Double-Butt',
      image: 'assets/craft-05-tool-profile.webp',
      alt: 'Stage 1: Raw vegetable-tanned leather strap on granite bench'
    },
    {
      step: 2,
      badge: 'STAGE 02 / 05',
      watermark: '02',
      subtitle: 'MICRON CALIBRATION & AXIS ALIGNMENT',
      headline: 'Manual Gauge & Axis Alignment',
      body: 'Hand-positioning the heavy-gauge steel English point punch tool along the center spine axis of the strap. Even a fraction of a millimeter misalignment would throw off the silhouette when fastened, demanding complete tactile focus.',
      metric: 'Centerline Spine Calibrated • Hand-Fitted Steel Punch Guide',
      image: 'assets/craft-02-punch-align.webp',
      alt: 'Stage 2: Aligning English point punch tool on leather belt strap'
    },
    {
      step: 3,
      badge: 'STAGE 03 / 05',
      watermark: '03',
      subtitle: 'UNYIELDING ATELIER IMPACT',
      headline: 'Rawhide Mallet Drive on Granite',
      body: 'Resting atop a high-density black granite anvil that absorbs vibrations, the artisan drives the heavy-gauge steel punch tool through the 9–10 oz dense steer leather in a single decisive mallet strike. This guarantees a razor-clean perimeter without distorting the leather’s tensile structure.',
      metric: 'Vibration-Damped Granite Slab • Single-Blow Clean Shearing',
      image: 'assets/craft-03-mallet-strike.webp',
      alt: 'Stage 3: Striking punch tool with rawhide mallet on leather belt'
    },
    {
      step: 4,
      badge: 'STAGE 04 / 05',
      watermark: '04',
      subtitle: 'TIP GEOMETRY & SEPARATION',
      headline: 'The Freshly Punched English Point',
      body: 'The excess leather falls away, revealing a pristine, symmetrical English pointed belt tip. The cut is so sharp that the raw grain fibers remain perfectly aligned without fraying, ready for edge beveling and friction burnishing.',
      metric: 'Micron-Sharp Forged Steel • Zero Fiber Fraying',
      image: 'assets/craft-04-punched-tip.webp',
      alt: 'Stage 4: Freshly cut English point tip resting with steel punch tool'
    },
    {
      step: 5,
      badge: 'STAGE 05 / 05',
      watermark: '05',
      subtitle: 'THE COMPLETED PIECE',
      headline: 'The Hand-Finished Form & Polished Contours',
      body: 'The completed belt strap is hand-rolled and inspected under directional raking light. Edges have been beveled, hand-burnished with natural tokonole, and sealed with organic beeswax, achieving a warm, supple temper that will soften and develop an irreplaceable patina over decades of daily presence.',
      metric: 'Natural Organic Beeswax Seal • Mirror-Burnished Edge',
      image: 'assets/craft-01-raw-blank.webp',
      alt: 'Stage 5: Coiled handcrafted vegetable-tanned leather belt blank'
    }
  ];

  let currentStageIndex = 4; // Starts at Stage 5 (Reverse mode)
  let journeyDirection = 'reverse'; // 'reverse' | 'forward'

  const stageImg = document.querySelector('#stage-img');
  const stageBadge = document.querySelector('#stage-badge');
  const stageSubtitle = document.querySelector('#stage-subtitle');
  const stageHeadline = document.querySelector('#stage-headline');
  const stageBody = document.querySelector('#stage-body');
  const stageMetric = document.querySelector('#stage-metric');
  const stageWatermark = document.querySelector('#stage-watermark');
  const stepperProgress = document.querySelector('#stepper-progress');
  const stepNodes = document.querySelectorAll('.step-node');
  const prevStageBtn = document.querySelector('#stage-prev-btn');
  const nextStageBtn = document.querySelector('#stage-next-btn');
  const dirButtons = document.querySelectorAll('.direction-btn');

  function renderStage(index) {
    currentStageIndex = Math.max(0, Math.min(index, stages.length - 1));
    const stage = stages[currentStageIndex];

    if (stageImg) {
      stageImg.style.opacity = '0.2';
      stageImg.style.transform = 'scale(1.03)';
      setTimeout(() => {
        stageImg.src = stage.image;
        stageImg.alt = stage.alt;
        stageImg.style.opacity = '1';
        stageImg.style.transform = 'scale(1)';
      }, 180);
    }

    if (stageBadge) stageBadge.textContent = stage.badge;
    if (stageSubtitle) stageSubtitle.textContent = stage.subtitle;
    if (stageHeadline) stageHeadline.textContent = stage.headline;
    if (stageBody) stageBody.textContent = stage.body;
    if (stageMetric) stageMetric.innerHTML = `<strong>Atelier Benchmark:</strong> ${stage.metric}`;
    if (stageWatermark) stageWatermark.textContent = stage.watermark;

    // Update stepper nodes
    stepNodes.forEach(node => {
      const stepNum = Number(node.dataset.step);
      node.classList.toggle('active', stepNum === stage.step);
      node.classList.toggle('visited', stepNum < stage.step);
    });

    // Update progress track percentage
    if (stepperProgress) {
      const pct = ((stage.step - 1) / (stages.length - 1)) * 100;
      stepperProgress.style.width = `${pct}%`;
    }

    // Update button text contextually
    if (prevStageBtn) {
      prevStageBtn.disabled = currentStageIndex === 0;
    }
    if (nextStageBtn) {
      nextStageBtn.disabled = currentStageIndex === stages.length - 1;
    }
  }

  dirButtons.forEach(btn => {
    btn.addEventListener('click', () => {
      dirButtons.forEach(b => {
        b.classList.remove('active');
        b.setAttribute('aria-pressed', 'false');
      });
      btn.classList.add('active');
      btn.setAttribute('aria-pressed', 'true');
      journeyDirection = btn.dataset.dir;

      // When switching, jump to appropriate start
      if (journeyDirection === 'reverse') {
        renderStage(4); // Stage 5
      } else {
        renderStage(0); // Stage 1
      }
    });
  });

  stepNodes.forEach(node => {
    node.addEventListener('click', () => {
      const targetStep = Number(node.dataset.step);
      const targetIndex = stages.findIndex(s => s.step === targetStep);
      if (targetIndex !== -1) renderStage(targetIndex);
    });
  });

  prevStageBtn?.addEventListener('click', () => {
    if (currentStageIndex > 0) renderStage(currentStageIndex - 1);
  });

  nextStageBtn?.addEventListener('click', () => {
    if (currentStageIndex < stages.length - 1) renderStage(currentStageIndex + 1);
  });

  renderStage(4); // Default to Stage 5 (Reverse Deconstruction)

  /* ==========================================================================
     7. FEATURE 3: SOURCED LUXURY FEATURES (PATINA & SIZING)
     ========================================================================== */
  // Patina Simulator
  const patinaRange = document.querySelector('#patina-range');
  const patinaVisual = document.querySelector('#patina-visual');
  const patinaLabel = document.querySelector('#patina-label');

  const patinaStages = [
    { label: 'Day 1: Fresh from Atelier', color: '#9e6938', shadow: 'inset 0 2px 10px rgba(0,0,0,0.2)' },
    { label: '6 Months: Honey Warmth & Supple Sheen', color: '#824f24', shadow: 'inset 0 2px 14px rgba(0,0,0,0.3)' },
    { label: '2 Years: Golden Chestnut Patina', color: '#663914', shadow: 'inset 0 3px 18px rgba(0,0,0,0.45)' },
    { label: '10 Years: Heritage Espresso & Deep Luster', color: '#381f0b', shadow: 'inset 0 4px 22px rgba(0,0,0,0.65)' }
  ];

  patinaRange?.addEventListener('input', e => {
    const val = Number(e.target.value);
    const p = patinaStages[val] || patinaStages[0];
    if (patinaVisual) {
      patinaVisual.style.background = p.color;
      patinaVisual.style.boxShadow = p.shadow;
    }
    if (patinaLabel) patinaLabel.textContent = p.label;
  });

  // Trouser-to-Belt Size Calculator
  const trouserSelect = document.querySelector('#trouser-select');
  const recommendedBeltEl = document.querySelector('#recommended-belt-size');
  const sizingExplanationEl = document.querySelector('#sizing-explanation');

  function updateBeltSizing() {
    if (!trouserSelect || !recommendedBeltEl) return;
    const trouserSize = Number(trouserSelect.value);
    const recommendedBelt = trouserSize + 2;
    recommendedBeltEl.textContent = `${recommendedBelt}"`;
    if (sizingExplanationEl) {
      sizingExplanationEl.textContent = `Center hole calibrated for ${trouserSize}" waist (+/- 2" buffer)`;
    }
  }

  trouserSelect?.addEventListener('change', updateBeltSizing);
  updateBeltSizing();

  /* ==========================================================================
     8. MOBILE NAVIGATION DRAWER
     ========================================================================== */
  const toggle = document.querySelector('.menu-toggle');
  const nav = document.querySelector('.nav-links');

  function closeMenu() {
    if (!toggle || !nav) return;
    toggle.setAttribute('aria-expanded', 'false');
    toggle.setAttribute('aria-label', 'Open navigation menu');
    nav.classList.remove('is-open');
  }

  toggle?.addEventListener('click', () => {
    const open = toggle.getAttribute('aria-expanded') !== 'true';
    toggle.setAttribute('aria-expanded', String(open));
    toggle.setAttribute('aria-label', open ? 'Close navigation menu' : 'Open navigation menu');
    nav?.classList.toggle('is-open', open);
  });

  nav?.querySelectorAll('a').forEach(a => a.addEventListener('click', closeMenu));

  /* ==========================================================================
     9. SMOOTH SCROLLING & ANIMATIONS (Lenis + GSAP with Safe CDN Fallbacks)
     ========================================================================== */
  const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  // Safe fallback if GSAP or Lenis CDN fails or reduced motion enabled
  if (prefersReduced || !window.gsap || !window.ScrollTrigger) {
    const scrub = document.querySelector('.scrub-text');
    if (scrub) scrub.style.color = '#111111';
    return;
  }

  const gsap = window.gsap;
  const ST = window.ScrollTrigger;
  gsap.registerPlugin(ST);

  // Initialize Lenis smooth inertia scroll
  if (window.Lenis) {
    const lenis = new window.Lenis({
      duration: 1.2,
      smoothWheel: true,
      wheelMultiplier: 0.9
    });

    lenis.on('scroll', ST.update);
    gsap.ticker.add(time => lenis.raf(time * 1000));
    gsap.ticker.lagSmoothing(0);

    // Smooth anchor navigation
    document.querySelectorAll('a[href^="#"]').forEach(link => {
      link.addEventListener('click', event => {
        const href = link.getAttribute('href');
        if (!href || href === '#') return;
        const target = document.querySelector(href);
        if (!target) return;
        event.preventDefault();
        lenis.scrollTo(target, { offset: -90, duration: 1.1 });
      });
    });
  }

  // Hero animations
  gsap.from('.hero-copy > *', {
    y: 32,
    opacity: 0,
    duration: 1.05,
    stagger: 0.11,
    ease: 'power3.out',
    delay: 0.15
  });

  gsap.from('.hero-feature', {
    y: 24,
    opacity: 0,
    duration: 1,
    delay: 0.7,
    ease: 'power3.out'
  });

  gsap.to('.hero-product img', {
    yPercent: 12,
    ease: 'none',
    scrollTrigger: {
      trigger: '.hero',
      start: 'top top',
      end: 'bottom top',
      scrub: true
    }
  });

  gsap.to('.hero-watermark', {
    xPercent: -5,
    ease: 'none',
    scrollTrigger: {
      trigger: '.hero',
      start: 'top top',
      end: 'bottom top',
      scrub: true
    }
  });

  // Staggered reveal for sections
  gsap.utils.toArray('.reveal').forEach(el => {
    gsap.from(el, {
      y: 50,
      opacity: 0,
      duration: 0.95,
      ease: 'power3.out',
      clearProps: 'transform,opacity',
      scrollTrigger: {
        trigger: el,
        start: 'top 88%',
        once: true
      }
    });
  });

  // Word-by-word scroll-scrubbed brand manifesto
  const manifesto = document.querySelector('.scrub-text');
  if (manifesto) {
    const raw = manifesto.textContent.trim();
    manifesto.textContent = '';
    raw.split(/\s+/).forEach((word, i, arr) => {
      const span = document.createElement('span');
      span.className = 'scrub-word';
      span.textContent = word;
      manifesto.appendChild(span);
      if (i < arr.length - 1) manifesto.appendChild(document.createTextNode(' '));
    });

    const words = manifesto.querySelectorAll('.scrub-word');
    gsap.to(words, {
      color: '#111111',
      stagger: { each: 1 / words.length },
      ease: 'none',
      scrollTrigger: {
        trigger: manifesto,
        start: 'top 85%',
        end: 'bottom 35%',
        scrub: true
      }
    });
  }

  window.addEventListener('load', () => ST.refresh());
})();
