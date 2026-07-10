// --- THEME STATE MANAGER ---
let currentTheme = localStorage.getItem('volttech_theme') || 'dark';
document.documentElement.setAttribute('data-theme', currentTheme);

// --- PRODUCT DATA STORAGE ---
const PRODUCTS = [
  {
    id: 1,
    name: "VoltSound Pro Headphones",
    category: "Audio",
    price: 24999,
    rating: 4.9,
    reviews: 128,
    image: "assets/images/headphones.jpg",
    badge: "Hot",
    offer: "Save ₹1,500 with Bank Card",
    description: "Experience absolute silence with our hybrid active noise-canceling technology and custom-tuned high-fidelity audio drivers."
  },
  {
    id: 2,
    name: "VoltGlide Robotic Vacuum",
    category: "Smart Home",
    price: 39999,
    rating: 4.8,
    reviews: 94,
    image: "assets/images/vacuum.jpg",
    badge: "Featured",
    offer: "Free Accessories Kit Worth ₹2,999",
    description: "Autonomous cleaning redefined with LiDAR laser mapping, intense suction, and intelligent object avoidance."
  },
  {
    id: 3,
    name: "VoltCharge 3-in-1 Stand",
    category: "Power",
    price: 5999,
    rating: 4.7,
    reviews: 210,
    image: "assets/images/charger.jpg",
    badge: "Best Seller",
    offer: "Flat 15% Instant UPI Discount",
    description: "Charge your phone, smartwatch, and earbuds simultaneously with sleek magnetic styling and rapid wireless charging."
  },
  {
    id: 4,
    name: "VoltNeon RGB Light Bar",
    category: "Lighting",
    price: 4499,
    rating: 4.6,
    reviews: 82,
    image: "assets/images/light_bar.jpg",
    badge: "New",
    offer: "Free Smart Bulb with Purchase",
    description: "Vibrant ambient neon lighting bar that syncs with your gaming setup or workspace to deliver immersive lighting effects."
  },
  {
    id: 5,
    name: "VoltGuard Sentinel Cam",
    category: "Security",
    price: 11999,
    rating: 4.9,
    reviews: 150,
    image: "assets/images/security_cam.jpg",
    badge: "Security",
    offer: "Buy 2 Get 10% Extra Off",
    description: "Keep your home safe with high-definition 360-degree motion tracking, smart alerts, and built-in night vision."
  },
  {
    id: 6,
    name: "VoltHub Smart Speaker",
    category: "Smart Home",
    price: 15999,
    rating: 4.8,
    reviews: 340,
    image: "assets/images/hero_speaker.jpg",
    badge: "Choice",
    offer: "Free 6-Month Premium Audio Sync",
    description: "The central controller for your home. Rich 360 sound meets voice control, touch interface, and seamless ecosystem connectivity."
  },
  {
    id: 7,
    name: "VoltPlug Smart Adapter",
    category: "Power",
    price: 999,
    rating: 4.5,
    reviews: 328,
    image: "assets/images/smart_plug.jpg",
    badge: "Budget",
    offer: "Buy 3 for the Price of 2",
    description: "Turn any wall socket smart. Schedule appliances, monitor real-time energy usage, and automate custom charging profiles."
  },
  {
    id: 8,
    name: "VoltBand Health Tracker",
    category: "Smart Home",
    price: 1999,
    rating: 4.4,
    reviews: 190,
    image: "assets/images/fitness_band.jpg",
    badge: "Wearable",
    offer: "Save ₹200 on UPI Payments",
    description: "Premium slim health band with color AMOLED display, tracking steps, sleep, oxygen, and notifying you instantly."
  },
  {
    id: 9,
    name: "VoltBulb RGB Smart Light",
    category: "Lighting",
    price: 799,
    rating: 4.6,
    reviews: 412,
    image: "assets/images/smart_bulb.jpg",
    badge: "Best Seller",
    offer: "Pack of 4 Save 30%",
    description: "Transform room atmosphere with 16 million colors, automated schedules, group triggers, and custom music reactivity."
  },
  {
    id: 10,
    name: "VoltBuds Compact Wireless",
    category: "Audio",
    price: 2999,
    rating: 4.5,
    reviews: 228,
    image: "assets/images/earbuds.jpg",
    badge: "Compact",
    offer: "Free Silicon Protective Case",
    description: "Lightweight true wireless earbuds with punchy bass, 24-hour playback case, and clear call voice separation."
  },
  {
    id: 11,
    name: "VoltBeam 4K Laser Projector",
    category: "Audio",
    price: 74999,
    rating: 4.9,
    reviews: 48,
    image: "assets/images/projector.jpg",
    badge: "Premium",
    offer: "Free 100\" Foldable Projection Screen",
    description: "High-end cinematic projector with true 4K resolution, HDR10+, integrated Dolby sound, and automatic trapezoid screen fits."
  },
  {
    id: 12,
    name: "VoltLock Fingerprint Handle",
    category: "Security",
    price: 18999,
    rating: 4.8,
    reviews: 76,
    image: "assets/images/smart_lock.jpg",
    badge: "Safety",
    offer: "Free Home Installation Service",
    description: "Ensure home security with multiple unlock modes: biometric fingerprint, NFC card, secure passcode, or manual backup keys."
  },
  {
    id: 13,
    name: "VoltCable Fast Charger",
    category: "Power",
    price: 299,
    rating: 4.6,
    reviews: 182,
    image: "assets/images/cable.jpg",
    badge: "Cheap",
    offer: "Flat ₹50 Instant Voucher Coupon",
    description: "Heavy duty braided nylon USB-C to USB-C charging cable. Supports up to 60W Power Delivery and high-speed sync."
  },
  {
    id: 14,
    name: "VoltLight USB Night Bulb",
    category: "Lighting",
    price: 149,
    rating: 4.3,
    reviews: 98,
    image: "assets/images/night_light.jpg",
    badge: "Lowest Price",
    offer: "Flat 20% Discount with UPI",
    description: "Compact plug-and-play USB night lamp. Soft warm light source perfect for bedrooms, reading, or keyboard illumination."
  },
  {
    id: 15,
    name: "VoltStand Desktop Holder",
    category: "Power",
    price: 399,
    rating: 4.5,
    reviews: 142,
    image: "assets/images/phone_holder.jpg",
    badge: "Deal",
    offer: "Save ₹30 on UPI Payments",
    description: "Premium aluminum alloy desktop holder stand. Fully adjustable tilt angles matching smartphones, tablets, or e-readers."
  },
  {
    id: 16,
    name: "VoltTie Cable Organizer",
    category: "Smart Home",
    price: 99,
    rating: 4.4,
    reviews: 62,
    image: "assets/images/cable_organizer.jpg",
    badge: "Steal Deal",
    offer: "Buy 1 Get 1 Free Promo Code",
    description: "Pack of 5 reusable silicone cable winding clips. Keep charger cords tidy and tangle-free on desks or travel bags."
  },
  {
    id: 17,
    name: "VoltSound Air Buds",
    category: "Audio",
    price: 1499,
    rating: 4.3,
    reviews: 120,
    image: "assets/images/earbuds.jpg",
    badge: "Budget",
    offer: "Flat 10% UPI Discount",
    description: "Super lightweight entry-level wireless earbuds with deep bass and instant touch controls."
  },
  {
    id: 18,
    name: "VoltSound Pro Soundbar",
    category: "Audio",
    price: 12999,
    rating: 4.7,
    reviews: 84,
    image: "assets/images/headphones.jpg",
    badge: "Studio",
    offer: "Free HDMI Cable Included",
    description: "Immersive home theater audio soundbar with deep wireless subwoofers and surround voice separation."
  },
  {
    id: 19,
    name: "VoltGlide Lite Cleaner",
    category: "Smart Home",
    price: 21999,
    rating: 4.4,
    reviews: 75,
    image: "assets/images/vacuum.jpg",
    badge: "Sale",
    offer: "Flat ₹2,000 Bank Off",
    description: "Sleek automatic smart vacuum cleaner featuring gyro-navigation pathing and high auto-recharging docks."
  },
  {
    id: 20,
    name: "VoltSwitch Smart Hub",
    category: "Smart Home",
    price: 3499,
    rating: 4.5,
    reviews: 92,
    image: "assets/images/hero_speaker.jpg",
    badge: "Control",
    offer: "Buy 1 Get 1 Pack of Bulbs",
    description: "Wall-mounted smart home toggle switch hub that links your lights, fans, and speakers seamlessly."
  },
  {
    id: 21,
    name: "VoltCharge Wireless Pad",
    category: "Power",
    price: 1299,
    rating: 4.6,
    reviews: 110,
    image: "assets/images/charger.jpg",
    badge: "Rapid",
    offer: "Save ₹150 with UPI Cards",
    description: "Ultra-slim 15W high-density magnetic wireless charging pad matching modern glass setups."
  },
  {
    id: 22,
    name: "VoltCharge Powerbank Pro",
    category: "Power",
    price: 2499,
    rating: 4.8,
    reviews: 146,
    image: "assets/images/cable.jpg",
    badge: "Travel",
    offer: "Free Velvet Carrying Bag",
    description: "Pocket-sized 20,000mAh rapid charging powerbank with dual PD USB-C inputs and LED status panel."
  },
  {
    id: 23,
    name: "VoltGuard Door Sentinel",
    category: "Security",
    price: 8999,
    rating: 4.7,
    reviews: 58,
    image: "assets/images/security_cam.jpg",
    badge: "New Launch",
    offer: "Free Cloud Storage 1 Year",
    description: "Smart doorbell camera sentinel checking package arrivals, tracking faces, and showing live alerts."
  },
  {
    id: 24,
    name: "VoltNeon Ceiling Strip",
    category: "Lighting",
    price: 2299,
    rating: 4.5,
    reviews: 167,
    image: "assets/images/light_bar.jpg",
    badge: "Ambient",
    offer: "Save ₹300 using coupon VOLT20",
    description: "Flexible 5m neon LED light strip syncing with game consoles or music beats dynamically."
  },
  {
    id: 25,
    name: "VoltBulb Filament LED",
    category: "Lighting",
    price: 499,
    rating: 4.6,
    reviews: 80,
    image: "assets/images/smart_bulb.jpg",
    badge: "Vintage",
    offer: "Pack of 2 Offer",
    description: "Retro-style smart amber filament light bulb that supports dimming controls and ambient timers."
  }
];

// --- CART STATE MANAGEMENT ---
let cart = JSON.parse(localStorage.getItem('volttech_cart')) || [];

// Save cart to local storage
function saveCart() {
  localStorage.setItem('volttech_cart', JSON.stringify(cart));
  updateCartUI();
}

// Open Cart Drawer
function openCartDrawer() {
  document.querySelector('.cart-drawer').classList.add('active');
  document.querySelector('.cart-overlay').classList.add('active');
  document.body.style.overflow = 'hidden'; // Prevent background scrolling
}

// Close Cart Drawer
function closeCartDrawer() {
  document.querySelector('.cart-drawer').classList.remove('active');
  document.querySelector('.cart-overlay').classList.remove('active');
  document.body.style.overflow = '';
}

// Add Item to Cart
function addToCart(productId, quantity = 1, options = {}) {
  const product = PRODUCTS.find(p => p.id === productId);
  if (!product) return;

  const existingItemIndex = cart.findIndex(item => item.id === productId && JSON.stringify(item.options) === JSON.stringify(options));

  if (existingItemIndex > -1) {
    cart[existingItemIndex].quantity += quantity;
  } else {
    cart.push({
      ...product,
      quantity,
      options
    });
  }

  saveCart();
  openCartDrawer();
  triggerCartAlert(product.name);
}

// Quantity Adjustments
function changeQuantity(productId, options, delta) {
  const itemIndex = cart.findIndex(item => item.id === productId && JSON.stringify(item.options) === JSON.stringify(options));
  if (itemIndex > -1) {
    cart[itemIndex].quantity += delta;
    if (cart[itemIndex].quantity <= 0) {
      cart.splice(itemIndex, 1);
    }
    saveCart();
  }
}

// Remove Item from Cart
function removeFromCart(productId, options) {
  cart = cart.filter(item => !(item.id === productId && JSON.stringify(item.options) === JSON.stringify(options)));
  saveCart();
}

// Get Cart Total
function getCartTotal() {
  return cart.reduce((total, item) => total + (item.price * item.quantity), 0);
}

// Get Cart Item Count
function getCartCount() {
  return cart.reduce((count, item) => count + item.quantity, 0);
}

// Update Cart Count and Drawer Content
function updateCartUI() {
  // Update badges
  const badges = document.querySelectorAll('.cart-count');
  const count = getCartCount();
  badges.forEach(badge => {
    badge.textContent = count;
    badge.style.display = count > 0 ? 'flex' : 'none';
  });

  // Render items inside drawer
  const cartItemsContainer = document.querySelector('.cart-items');
  if (!cartItemsContainer) return;

  if (cart.length === 0) {
    cartItemsContainer.innerHTML = `<div class="cart-empty-message">Your shopping cart is empty.</div>`;
    document.querySelector('.cart-summary-total span').textContent = '₹0';
    return;
  }

  cartItemsContainer.innerHTML = cart.map(item => {
    const optionLabels = Object.entries(item.options || {})
      .map(([key, val]) => `<span style="font-size:11px; color:var(--text-muted); margin-right:8px;">${key}: ${val}</span>`)
      .join('');

    return `
      <div class="cart-item">
        <img src="${item.image}" alt="${item.name}">
        <div class="cart-item-info">
          <div>
            <div class="cart-item-title">${item.name}</div>
            <div style="margin-top:2px;">${optionLabels}</div>
          </div>
          <div class="cart-item-price">₹${item.price.toLocaleString('en-IN')}</div>
          <div class="cart-item-actions">
            <div class="quantity-selector">
              <button class="quantity-btn minus" data-id="${item.id}" data-options='${JSON.stringify(item.options)}'>-</button>
              <span class="quantity-value">${item.quantity}</span>
              <button class="quantity-btn plus" data-id="${item.id}" data-options='${JSON.stringify(item.options)}'>+</button>
            </div>
            <button class="remove-item" data-id="${item.id}" data-options='${JSON.stringify(item.options)}'>Remove</button>
          </div>
        </div>
      </div>
    `;
  }).join('');

  // Update total
  const total = getCartTotal();
  document.querySelector('.cart-summary-total span').textContent = `₹${total.toLocaleString('en-IN')}`;

  // Bind event listeners to drawer buttons
  cartItemsContainer.querySelectorAll('.quantity-btn').forEach(btn => {
    btn.addEventListener('click', (e) => {
      const id = parseInt(e.target.dataset.id);
      const options = JSON.parse(e.target.dataset.options);
      const isPlus = e.target.classList.contains('plus');
      changeQuantity(id, options, isPlus ? 1 : -1);
    });
  });

  cartItemsContainer.querySelectorAll('.remove-item').forEach(btn => {
    btn.addEventListener('click', (e) => {
      const id = parseInt(e.target.dataset.id);
      const options = JSON.parse(e.target.dataset.options);
      removeFromCart(id, options);
    });
  });
}

// Micro-animation alert popup on add-to-cart
function triggerCartAlert(productName) {
  const alertContainer = document.getElementById('cart-alert') || createCartAlertContainer();
  alertContainer.innerHTML = `
    <div class="cart-alert-content">
      <span class="cart-alert-icon">✓</span>
      <span><strong>${productName}</strong> added to cart!</span>
    </div>
  `;
  alertContainer.classList.add('show');
  setTimeout(() => {
    alertContainer.classList.remove('show');
  }, 3000);
}

function createCartAlertContainer() {
  const container = document.createElement('div');
  container.id = 'cart-alert';
  document.body.appendChild(container);
  
  // Apply quick styles dynamically
  const style = document.createElement('style');
  style.textContent = `
    #cart-alert {
      position: fixed;
      bottom: 24px;
      right: 24px;
      background: var(--bg-tertiary);
      border: 1px solid var(--accent-cyan);
      border-radius: var(--radius-md);
      box-shadow: var(--shadow-glow);
      padding: 16px 24px;
      z-index: 2000;
      transform: translateY(100px);
      opacity: 0;
      transition: all var(--transition-normal);
    }
    #cart-alert.show {
      transform: translateY(0);
      opacity: 1;
    }
    .cart-alert-content {
      display: flex;
      align-items: center;
      gap: 12px;
    }
    .cart-alert-icon {
      background: rgba(0, 242, 254, 0.1);
      color: var(--accent-cyan);
      width: 24px;
      height: 24px;
      border-radius: 50%;
      display: flex;
      align-items: center;
      justify-content: center;
      font-weight: bold;
    }
  `;
  document.head.appendChild(style);
  return container;
}

// --- INITIALIZE DOM EVENTS ---
document.addEventListener('DOMContentLoaded', () => {
  // Inject and Bind Theme Toggle Button
  const navActions = document.querySelector('.nav-actions');
  if (navActions) {
    const themeBtn = document.createElement('button');
    themeBtn.className = 'nav-btn';
    themeBtn.id = 'theme-toggle-btn';
    themeBtn.title = 'Toggle Light/Dark Theme';
    themeBtn.setAttribute('aria-label', 'Toggle Theme');
    
    // Set appropriate SVG icon based on currentTheme
    themeBtn.innerHTML = getThemeIconSvg(currentTheme);
    
    // Insert it before the cart count button
    const cartBtn = document.getElementById('cart-btn');
    if (cartBtn) {
      navActions.insertBefore(themeBtn, cartBtn);
    } else {
      navActions.appendChild(themeBtn);
    }
    
    themeBtn.addEventListener('click', () => {
      currentTheme = currentTheme === 'dark' ? 'light' : 'dark';
      document.documentElement.setAttribute('data-theme', currentTheme);
      localStorage.setItem('volttech_theme', currentTheme);
      themeBtn.innerHTML = getThemeIconSvg(currentTheme);
    });
  }

  // Inject Top Announcement Bar with Limited Time Countdown inside header
  const headerEl = document.querySelector('header');
  if (headerEl) {
    const promoBar = document.createElement('div');
    promoBar.className = 'top-promo-bar';
    promoBar.style.cssText = `
      background: linear-gradient(90deg, #ff007f, #7928ca, #00f2fe);
      color: #ffffff;
      font-size: 12px;
      font-weight: 600;
      text-align: center;
      width: 100%;
      height: 36px;
      display: flex;
      justify-content: center;
      align-items: center;
      gap: 12px;
      box-shadow: 0 2px 10px rgba(0,0,0,0.15);
      letter-spacing: 0.05em;
      transition: all var(--transition-normal);
    `;
    promoBar.innerHTML = `
      <span>⚡ FLASH SALE: MEGA DEALS UP TO 60% OFF! ⚡</span>
      <span style="background: rgba(255,255,255,0.2); padding: 2px 8px; border-radius: 4px; font-family: monospace;" id="promo-countdown">ENDS IN: --:--:--</span>
    `;
    headerEl.insertBefore(promoBar, headerEl.firstChild);

    // Countdown timer logic
    function updatePromoCountdown() {
      const countdownEl = document.getElementById('promo-countdown');
      if (!countdownEl) return;
      const now = new Date();
      const endOfDay = new Date();
      endOfDay.setHours(23, 59, 59, 999);
      let diff = endOfDay - now;
      if (diff < 0) diff = 0;
      const hours = Math.floor(diff / (1000 * 60 * 60));
      const minutes = Math.floor((diff / (1000 * 60)) % 60);
      const seconds = Math.floor((diff / 1000) % 60);
      const hStr = String(hours).padStart(2, '0');
      const mStr = String(minutes).padStart(2, '0');
      const sStr = String(seconds).padStart(2, '0');
      countdownEl.textContent = `ENDS IN: ${hStr}h ${mStr}m ${sStr}s`;
    }
    updatePromoCountdown();
    setInterval(updatePromoCountdown, 1000);
  }

  // Inject Header Search Bar dynamically with Microphone & Camera Search
  const headerContainer = document.querySelector('.header-container');
  if (headerContainer) {
    const searchForm = document.createElement('form');
    searchForm.action = 'shop.html';
    searchForm.method = 'GET';
    searchForm.className = 'header-search';
    searchForm.style.position = 'relative';
    searchForm.innerHTML = `
      <button type="submit" aria-label="Search" style="background:transparent; border:none; color:var(--text-muted); cursor:pointer; padding:0 8px; display:flex; align-items:center;">
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="11" cy="11" r="8"></circle><line x1="21" y1="21" x2="16.65" y2="16.65"></line></svg>
      </button>
      <input type="text" name="q" id="header-search-input" placeholder="Search smart tech gadgets..." required autocomplete="off" style="flex: 1; min-width: 50px;">
      <button type="button" id="header-search-clear" style="display:none; background:transparent; border:none; color:var(--text-muted); cursor:pointer; padding:0 6px; font-size:14px;">✕</button>
      <button type="button" id="header-search-cam" title="Image Search" class="search-icon-btn" aria-label="Search by Image">
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M23 19a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4l2-3h6l2 3h4a2 2 0 0 1 2 2z"></path><circle cx="12" cy="13" r="4"></circle></svg>
      </button>
      <button type="button" id="header-search-mic" title="Voice Search" class="search-icon-btn" aria-label="Search by Voice">
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 1a3 3 0 0 0-3 3v8a3 3 0 0 0 6 0V4a3 3 0 0 0-3-3z"></path><path d="M19 10v2a7 7 0 0 1-14 0v-2"></path><line x1="12" y1="19" x2="12" y2="23"></line><line x1="8" y1="23" x2="16" y2="23"></line></svg>
      </button>
      <button type="button" id="header-search-scan" title="Scan Barcode/QR" class="search-icon-btn" aria-label="Scan QR Code">
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 7V5a2 2 0 0 1 2-2h2"></path><path d="M17 3h2a2 2 0 0 1 2 2v2"></path><path d="M21 17v2a2 2 0 0 1-2 2h-2"></path><path d="M7 21H5a2 2 0 0 1-2-2v-2"></path><line x1="7" y1="12" x2="17" y2="12"></line><line x1="7" y1="8" x2="17" y2="8"></line><line x1="7" y1="16" x2="17" y2="16"></line></svg>
      </button>
    `;
    
    const navLinks = headerContainer.querySelector('.nav-links');
    if (navLinks) {
      headerContainer.insertBefore(searchForm, navLinks);
    } else {
      headerContainer.appendChild(searchForm);
    }

    // Toggle clear button visibility on input
    const input = searchForm.querySelector('#header-search-input');
    const clearBtn = searchForm.querySelector('#header-search-clear');
    const micBtn = searchForm.querySelector('#header-search-mic');
    const camBtn = searchForm.querySelector('#header-search-cam');
    const scanBtn = searchForm.querySelector('#header-search-scan');

    if (input && clearBtn) {
      input.addEventListener('input', () => {
        clearBtn.style.display = input.value ? 'block' : 'none';
      });
      clearBtn.addEventListener('click', () => {
        input.value = '';
        clearBtn.style.display = 'none';
        input.dispatchEvent(new Event('input'));
      });
    }

    if (micBtn && input) {
      micBtn.addEventListener('click', () => triggerVoiceSearch(input));
    }
    if (camBtn && input) {
      camBtn.addEventListener('click', () => triggerImageSearch(input));
    }
    if (scanBtn && input) {
      scanBtn.addEventListener('click', () => triggerScanner(input));
    }
  }

  // --- Voice Search Simulation ---
  function triggerVoiceSearch(inputElement) {
    let overlay = document.getElementById('voice-search-overlay');
    if (!overlay) {
      overlay = document.createElement('div');
      overlay.id = 'voice-search-overlay';
      overlay.className = 'search-overlay';
      overlay.innerHTML = `
        <div class="search-overlay-content">
          <div class="pulsing-wave-circle">
            <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 1a3 3 0 0 0-3 3v8a3 3 0 0 0 6 0V4a3 3 0 0 0-3-3z"></path><path d="M19 10v2a7 7 0 0 1-14 0v-2"></path><line x1="12" y1="19" x2="12" y2="23"></line><line x1="8" y1="23" x2="16" y2="23"></line></svg>
          </div>
          <h2 style="font-size: 24px; margin-bottom: 8px; color: var(--text-primary);">Listening...</h2>
          <p style="color: var(--text-secondary); font-size: 14px;">Speak now to search products</p>
          <button class="btn btn-secondary" style="margin-top: 24px; padding: 8px 24px; border-radius: 4px; border: 1px solid var(--glass-border); background: var(--bg-tertiary); color: var(--text-primary); cursor: pointer;" onclick="document.getElementById('voice-search-overlay').classList.remove('active')">Cancel</button>
        </div>
      `;
      document.body.appendChild(overlay);
    }

    overlay.classList.add('active');

    setTimeout(() => {
      if (overlay.classList.contains('active')) {
        const text = "Pro Headphones";
        inputElement.value = text;
        inputElement.dispatchEvent(new Event('input'));
        overlay.classList.remove('active');
        if (!window.location.pathname.includes('shop.html')) {
          window.location.href = `shop.html?q=${encodeURIComponent(text)}`;
        }
      }
    }, 2200);
  }

  // --- Image Search Simulation ---
  function triggerImageSearch(inputElement) {
    let overlay = document.getElementById('image-search-overlay');
    if (!overlay) {
      overlay = document.createElement('div');
      overlay.id = 'image-search-overlay';
      overlay.className = 'search-overlay';
      overlay.innerHTML = `
        <div class="search-overlay-content">
          <div class="pulsing-wave-circle" style="animation: none; background: rgba(0, 242, 254, 0.1); border-color: var(--accent-cyan); display:flex; align-items:center; justify-content:center;">
            <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M23 19a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4l2-3h6l2 3h4a2 2 0 0 1 2 2z"></path><circle cx="12" cy="13" r="4"></circle></svg>
          </div>
          <h2 style="font-size: 24px; margin-bottom: 8px; color: var(--text-primary);">Image Search</h2>
          <p style="color: var(--text-secondary); font-size: 14px; margin-bottom: 20px;">Upload a product photo to find matches</p>
          <input type="file" id="mock-image-file" style="display:none;" accept="image/*">
          <button class="btn btn-primary" onclick="document.getElementById('mock-image-file').click()" style="margin-bottom: 12px; width: 100%; border-radius: 4px; padding: 10px; border: 1px solid var(--accent-cyan); background: var(--accent-cyan); color: #000; font-weight:600; cursor:pointer;">Select Image File</button>
          <button class="btn btn-secondary" style="width: 100%; border-radius: 4px; padding: 10px; border: 1px solid var(--glass-border); background: var(--bg-tertiary); color: var(--text-primary); cursor:pointer;" onclick="document.getElementById('image-search-overlay').classList.remove('active')">Cancel</button>
        </div>
      `;
      document.body.appendChild(overlay);

      const fileInput = overlay.querySelector('#mock-image-file');
      fileInput.addEventListener('change', () => {
        const h2 = overlay.querySelector('h2');
        const p = overlay.querySelector('p');
        h2.textContent = "Analyzing Image...";
        p.textContent = "Searching smart tech ecosystem...";

        setTimeout(() => {
          if (overlay.classList.contains('active')) {
            const text = "Robotic Vacuum";
            inputElement.value = text;
            inputElement.dispatchEvent(new Event('input'));
            overlay.classList.remove('active');
            h2.textContent = "Image Search";
            p.textContent = "Upload a product photo to find matches";
            if (!window.location.pathname.includes('shop.html')) {
              window.location.href = `shop.html?q=${encodeURIComponent(text)}`;
            }
          }
        }, 1800);
      });
    }

    overlay.classList.add('active');
  }

  // --- QR/Barcode Scanner Simulation ---
  function triggerScanner(inputElement) {
    let overlay = document.getElementById('scanner-overlay');
    if (!overlay) {
      overlay = document.createElement('div');
      overlay.id = 'scanner-overlay';
      overlay.className = 'search-overlay';
      overlay.innerHTML = `
        <div class="search-overlay-content" style="position: relative; max-width: 450px;">
          <h2 style="font-size: 22px; margin-bottom: 16px; color: var(--text-primary);">QR & Barcode Scanner</h2>
          <p style="color: var(--text-secondary); font-size: 13px; margin-bottom: 24px;">Align barcode or QR code inside the frame to scan</p>
          
          <div style="position: relative; width: 200px; height: 200px; margin: 0 auto 30px; border: 2px solid var(--accent-cyan); border-radius: 8px; overflow: hidden; background: #07080d; display:flex; align-items:center; justify-content:center;">
            <!-- Corner brackets -->
            <div style="position: absolute; top: 10px; left: 10px; width: 20px; height: 20px; border-top: 4px solid var(--accent-cyan); border-left: 4px solid var(--accent-cyan);"></div>
            <div style="position: absolute; top: 10px; right: 10px; width: 20px; height: 20px; border-top: 4px solid var(--accent-cyan); border-right: 4px solid var(--accent-cyan);"></div>
            <div style="position: absolute; bottom: 10px; left: 10px; width: 20px; height: 20px; border-bottom: 4px solid var(--accent-cyan); border-left: 4px solid var(--accent-cyan);"></div>
            <div style="position: absolute; bottom: 10px; right: 10px; width: 20px; height: 20px; border-bottom: 4px solid var(--accent-cyan); border-right: 4px solid var(--accent-cyan);"></div>
            
            <!-- Simulated Laser Line -->
            <div style="position: absolute; width: 100%; height: 2px; background: #00ff66; box-shadow: 0 0 10px #00ff66; animation: scan-laser 2s infinite linear;"></div>
            
            <!-- QR Icon SVG -->
            <svg width="64" height="64" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1" style="opacity: 0.3; color: var(--text-primary);"><rect x="3" y="3" width="7" height="7"></rect><rect x="14" y="3" width="7" height="7"></rect><rect x="14" y="14" width="7" height="7"></rect><rect x="3" y="14" width="7" height="7"></rect></svg>
          </div>
          
          <button class="btn btn-secondary" style="width: 100%; border-radius: 4px; padding: 10px; border: 1px solid var(--glass-border); background: var(--bg-tertiary); color: var(--text-primary); cursor: pointer;" onclick="document.getElementById('scanner-overlay').classList.remove('active')">Cancel</button>
        </div>
      `;
      document.body.appendChild(overlay);
      
      // Inject scan animation style if not already there
      if (!document.getElementById('scan-laser-style')) {
        const style = document.createElement('style');
        style.id = 'scan-laser-style';
        style.textContent = `
          @keyframes scan-laser {
            0% { top: 0%; }
            50% { top: 100%; }
            100% { top: 0%; }
          }
        `;
        document.head.appendChild(style);
      }
    }

    overlay.classList.add('active');

    setTimeout(() => {
      if (overlay.classList.contains('active')) {
        const text = "VoltNeon Smart Bulb";
        inputElement.value = text;
        inputElement.dispatchEvent(new Event('input'));
        overlay.classList.remove('active');
        if (!window.location.pathname.includes('shop.html')) {
          window.location.href = `shop.html?q=${encodeURIComponent(text)}`;
        }
      }
    }, 2500);
  }

  function getThemeIconSvg(theme) {
    if (theme === 'light') {
      return `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="theme-icon"><circle cx="12" cy="12" r="5"></circle><line x1="12" y1="1" x2="12" y2="3"></line><line x1="12" y1="21" x2="12" y2="23"></line><line x1="4.22" y1="4.22" x2="5.64" y2="5.64"></line><line x1="18.36" y1="18.36" x2="19.78" y2="19.78"></line><line x1="1" y1="12" x2="3" y2="12"></line><line x1="21" y1="12" x2="23" y2="12"></line><line x1="4.22" y1="19.78" x2="5.64" y2="18.36"></line><line x1="18.36" y1="5.64" x2="19.78" y2="4.22"></line></svg>`;
    } else {
      return `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="theme-icon"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"></path></svg>`;
    }
  }
  // Sticky Navbar Scroll
  const header = document.querySelector('header');
  window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
      header.classList.add('scrolled');
    } else {
      header.classList.remove('scrolled');
    }
  });

  // Cart Drawer open/close listeners
  const cartBtn = document.getElementById('cart-btn');
  const closeCartBtn = document.querySelector('.close-cart');
  const overlay = document.querySelector('.cart-overlay');

  if (cartBtn) cartBtn.addEventListener('click', openCartDrawer);
  if (closeCartBtn) closeCartBtn.addEventListener('click', closeCartDrawer);
  if (overlay) overlay.addEventListener('click', closeCartDrawer);

  // Mobile Menu Toggling
  const menuToggle = document.querySelector('.menu-toggle');
  const navLinks = document.querySelector('.nav-links');

  if (menuToggle && navLinks) {
    menuToggle.addEventListener('click', () => {
      navLinks.classList.toggle('active');
      menuToggle.textContent = navLinks.classList.contains('active') ? '✕' : '☰';
    });
  }

  // Update initial UI
  updateCartUI();
});

// Global Share Helper
window.shareProduct = function(productId, event) {
  if (event) {
    event.preventDefault();
    event.stopPropagation();
  }
  const link = `${window.location.origin}${window.location.pathname.substring(0, window.location.pathname.lastIndexOf('/'))}/product.html?id=${productId}`;
  
  navigator.clipboard.writeText(link).then(() => {
    triggerCartAlert("Link copied! Share it with friends.");
  }).catch(() => {
    const tempInput = document.createElement('input');
    tempInput.value = link;
    document.body.appendChild(tempInput);
    tempInput.select();
    try {
      document.execCommand('copy');
      triggerCartAlert("Link copied! Share it with friends.");
    } catch (err) {
      console.error("Failed to copy link: ", err);
    }
    document.body.removeChild(tempInput);
  });
};
