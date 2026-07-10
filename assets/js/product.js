// --- PRODUCT PAGE INTERACTION & INITIALIZATION ---
document.addEventListener('DOMContentLoaded', () => {
  // 1. Get Product ID from URL
  const urlParams = new URLSearchParams(window.location.search);
  const productId = parseInt(urlParams.get('id')) || 6; // Default to VoltHub speaker (ID 6)
  
  // Find product
  const product = PRODUCTS.find(p => p.id === productId);
  if (!product) {
    // If invalid product, redirect to shop
    window.location.href = 'shop.html';
    return;
  }

  // 2. Populate Product Data to UI
  document.getElementById('breadcrumb-category').textContent = product.category;
  document.getElementById('breadcrumb-category').href = `shop.html?category=${product.category}`;
  document.getElementById('breadcrumb-name').textContent = product.name;
  
  document.getElementById('product-title').textContent = product.name;
  document.getElementById('product-badge').textContent = product.badge;
  document.getElementById('product-desc').textContent = product.description;
  
  // Dynamic detailed price populate
  document.getElementById('product-price').innerHTML = `
    <div style="display:flex; align-items:baseline; gap:12px; flex-wrap:wrap; margin-bottom: 8px;">
      <span style="font-size:32px; font-weight:800; color:var(--accent-cyan);">₹${product.price.toLocaleString('en-IN')}</span>
      <span style="text-decoration:line-through; font-size:16px; color:var(--text-muted);">M.R.P.: ₹${Math.round(product.price * 1.25).toLocaleString('en-IN')}</span>
      <span style="color:var(--success); font-size:16px; font-weight:700;">(20% OFF)</span>
    </div>
    <div style="font-size: 13px; color: var(--text-secondary); margin-bottom:12px; display:flex; gap:16px; align-items:center; flex-wrap:wrap;">
      <span>✔ Free Delivery</span>
      <span style="color:var(--accent-cyan); font-weight:600; background:rgba(0,242,254,0.1); padding:4px 8px; border-radius:4px; border:1px dashed rgba(0,242,254,0.3);">🎁 Offer: ${product.offer || "Special Deal"}</span>
    </div>
    <div id="detail-countdown-container" style="background: rgba(255, 0, 127, 0.05); border: 1px dashed #ff007f; padding: 12px 16px; border-radius: 6px; margin-bottom: 20px; font-size: 13px; color: #ff007f; font-weight: 600; display: inline-flex; align-items: center; gap: 8px;">
      <span>⏰ Limited Deal Ends In:</span>
      <span id="detail-countdown" style="font-family: monospace; font-size: 14px; background: rgba(255, 0, 127, 0.1); padding: 2px 6px; border-radius: 4px;">--h --m --s</span>
    </div>
  `;

  // Start Detail Countdown Timer
  function updateDetailCountdown() {
    const countdownEl = document.getElementById('detail-countdown');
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
    countdownEl.textContent = `${hStr}h ${mStr}m ${sStr}s`;
  }
  updateDetailCountdown();
  setInterval(updateDetailCountdown, 1000);

  document.getElementById('main-product-image').src = product.image;
  document.getElementById('main-product-image').alt = product.name;

  // Set page meta title
  document.title = `VoltTech | Buy ${product.name}`;

  // 3. Render gallery thumbnails
  const thumbnailsContainer = document.getElementById('gallery-thumbnails');
  // Generate 3 thumbnails using the main product image (representing different views)
  thumbnailsContainer.innerHTML = `
    <div class="thumbnail-item active" data-img="${product.image}">
      <img src="${product.image}" alt="View 1">
    </div>
    <div class="thumbnail-item" data-img="${product.image}">
      <img src="${product.image}" style="filter: hue-rotate(45deg); opacity: 0.8;" alt="Angle 2">
    </div>
    <div class="thumbnail-item" data-img="${product.image}">
      <img src="${product.image}" style="filter: saturate(1.5) brightness(1.1);" alt="Detail View">
    </div>
  `;

  // Bind gallery swap event
  const mainImage = document.getElementById('main-product-image');
  const thumbs = thumbnailsContainer.querySelectorAll('.thumbnail-item');
  thumbs.forEach(thumb => {
    thumb.addEventListener('click', () => {
      thumbs.forEach(t => t.classList.remove('active'));
      thumb.classList.add('active');
      
      // Dynamic styles matching the selected thumbnail filters
      const thumbImg = thumb.querySelector('img');
      mainImage.src = thumb.dataset.img;
      mainImage.style.filter = thumbImg.style.filter;
    });
  });

  // 4. Quantity Adjustments (Details Page)
  let localQty = 1;
  const qtyVal = document.getElementById('prod-quantity');
  const btnMinus = document.getElementById('prod-minus');
  const btnPlus = document.getElementById('prod-plus');

  btnMinus.addEventListener('click', () => {
    if (localQty > 1) {
      localQty--;
      qtyVal.textContent = localQty;
    }
  });

  btnPlus.addEventListener('click', () => {
    localQty++;
    qtyVal.textContent = localQty;
  });

  // 5. Configurator, Add to Cart, and Buy Now Forms
  const configForm = document.getElementById('product-config-form');
  
  function getUpdatedPrice() {
    const spec = configForm.elements['specs'] ? configForm.elements['specs'].value : '';
    let price = product.price;
    if (spec.includes('Pro')) {
      price += 4000;
    }
    return price;
  }

  function syncPriceDisplay() {
    const finalPrice = getUpdatedPrice();
    const mainPriceSpan = document.querySelector('#product-price span');
    if (mainPriceSpan) {
      mainPriceSpan.textContent = finalPrice.toLocaleString('en-IN');
    }
    const buyButtonSpan = document.querySelector('#buy-now-btn span');
    if (buyButtonSpan) {
      buyButtonSpan.textContent = finalPrice.toLocaleString('en-IN');
    }
  }

  configForm.addEventListener('change', syncPriceDisplay);
  syncPriceDisplay();

  configForm.addEventListener('submit', (e) => {
    e.preventDefault();
    
    const color = configForm.elements['color'].value;
    const spec = configForm.elements['specs'].value;
    
    const options = {
      Color: color,
      Option: spec
    };
    
    addToCart(product.id, localQty, options);
  });

  const buyNowBtn = document.getElementById('buy-now-btn');
  if (buyNowBtn) {
    buyNowBtn.addEventListener('click', () => {
      const color = configForm.elements['color'].value;
      const spec = configForm.elements['specs'].value;
      
      const options = {
        Color: color,
        Option: spec
      };
      
      addToCart(product.id, localQty, options);
      window.location.href = 'place-order.html';
    });
  }

  const detailShareBtn = document.getElementById('detail-share-btn');
  if (detailShareBtn) {
    detailShareBtn.addEventListener('click', (e) => {
      shareProduct(product.id, e);
    });
  }

  // 6. Tabs Toggling
  const tabButtons = document.querySelectorAll('.tab-btn');
  const tabContents = document.querySelectorAll('.tab-content');

  tabButtons.forEach(btn => {
    btn.addEventListener('click', () => {
      tabButtons.forEach(b => b.classList.remove('active'));
      tabContents.forEach(c => c.classList.remove('active'));

      btn.classList.add('active');
      const tabId = btn.dataset.tab;
      document.getElementById(tabId).classList.add('active');
    });
  });

  // 7. Dynamic Reviews & Review Persistence
  const initialReviews = {
    1: [
      { author: "Alex Mercer", rating: 5, date: "2026-06-12", comment: "Outstanding sound profile and zero white noise from active noise cancellation. Very happy!" },
      { author: "Emily Watson", rating: 4, date: "2026-06-08", comment: "Super comfy for long coding sessions. Wish the charger cable was a bit longer but overall top tier." }
    ],
    2: [
      { author: "Jason Bourne", rating: 5, date: "2026-07-02", comment: "Navigates rugs and wood floors flawlessly. Scans house in 5 mins." },
      { author: "Clara Oswald", rating: 5, date: "2026-06-25", comment: "Picks up pet hair like absolute magic. Strongly recommended." }
    ],
    3: [
      { author: "Peter Parker", rating: 4, date: "2026-07-04", comment: "Magnets are very strong. Holds heavy phones easily. Rapid charges quickly." }
    ],
    4: [
      { author: "Gwen Stacy", rating: 5, date: "2026-07-01", comment: "The ambient light is super bright and the reactive modes match game audio perfectly." }
    ],
    5: [
      { author: "Tony Stark", rating: 5, date: "2026-06-30", comment: "Fantastic motion tracking capabilities. Best consumer camera specs on the market right now." }
    ],
    6: [
      { author: "Clark Kent", rating: 5, date: "2026-07-08", comment: "Sound fills the whole room. Extremely clean treble and satisfying sub-bass." },
      { author: "Bruce Wayne", rating: 5, date: "2026-07-05", comment: "High security, elegant UI, matches my clean decor. Perfect ecosystem hub." },
      { author: "Diana Prince", rating: 4, date: "2026-06-28", comment: "Touch response is immediate. Wish there were a few more accent colors, but Aurora purple is nice." }
    ],
    7: [
      { author: "Rohan Das", rating: 5, date: "2026-07-07", comment: "Simplifies control over my ancient table fan. Integrates with Alexa instantly." }
    ],
    8: [
      { author: "Priya Sharma", rating: 4, date: "2026-07-06", comment: "Battery backup is crazy. Lasted almost 9 days. Tracking is fairly accurate." }
    ],
    9: [
      { author: "Kabir Khan", rating: 5, date: "2026-07-08", comment: "Super bright colors! The neon purple gives my room a premium cyberpunk vibe." }
    ],
    10: [
      { author: "Nikhil G.", rating: 5, date: "2026-07-03", comment: "Unbeatable value at this pricing. Punchy bass and case is super compact." }
    ],
    11: [
      { author: "Aishwarya R.", rating: 5, date: "2026-07-09", comment: "Decided to replace my tv with this. The laser color reproduction is cinematic and bright." }
    ],
    12: [
      { author: "Vikram Sen", rating: 4, date: "2026-07-05", comment: "Fingerprint scanner responds immediately. Feels very secure and heavy duty." }
    ],
    13: [
      { author: "Aniket M.", rating: 5, date: "2026-07-09", comment: "Super sturdy cable. Charges my phone rapidly." }
    ],
    14: [
      { author: "Sneha P.", rating: 4, date: "2026-07-08", comment: "Extremely helpful warm light. Doesn't disturb my sleep." }
    ],
    15: [
      { author: "Rahul K.", rating: 5, date: "2026-07-09", comment: "Heavy metal stand, doesn't wobble at all." }
    ],
    16: [
      { author: "Manish S.", rating: 5, date: "2026-07-07", comment: "Keeps all my charger cables organized on my desk. Great buy." }
    ]
  };

  // Load reviews from localStorage or load default
  let reviewStore = JSON.parse(localStorage.getItem('volttech_reviews')) || initialReviews;
  
  function saveReviews() {
    localStorage.setItem('volttech_reviews', JSON.stringify(reviewStore));
  }

  function renderReviews() {
    const list = document.getElementById('product-reviews-list');
    const productReviews = reviewStore[product.id] || [];
    
    // Update count labels
    const reviewsCountText = `(${productReviews.length} reviews)`;
    document.getElementById('product-reviews-count').textContent = reviewsCountText;
    document.getElementById('tab-reviews-heading').textContent = `Customer Reviews (${productReviews.length})`;
    
    // Average Star Rating calculation
    if (productReviews.length > 0) {
      const avg = productReviews.reduce((sum, r) => sum + r.rating, 0) / productReviews.length;
      let starsHtml = '';
      for (let i = 1; i <= 5; i++) {
        starsHtml += i <= Math.round(avg) ? '★' : '☆';
      }
      document.getElementById('product-stars').textContent = starsHtml;
    }

    if (productReviews.length === 0) {
      list.innerHTML = `<p style="color:var(--text-secondary); text-align:center; padding: 20px 0;">No reviews yet for this product. Be the first to share your thoughts!</p>`;
      return;
    }

    list.innerHTML = productReviews.map(r => {
      let stars = '';
      for(let i=1; i<=5; i++) {
        stars += i <= r.rating ? '★' : '☆';
      }
      const initials = r.author.split(' ').map(n => n[0]).join('').toUpperCase().substring(0, 2);
      
      return `
        <div class="review-item">
          <div class="review-user-row">
            <div class="review-user-info">
              <div class="review-avatar">${initials}</div>
              <div>
                <h4 style="font-size:14px; font-weight:600;">${r.author}</h4>
                <div style="color:var(--warning); font-size:12px; margin-top:2px;">${stars}</div>
              </div>
            </div>
            <span class="review-date">${r.date}</span>
          </div>
          <p style="color:var(--text-secondary); font-size:13px; line-height:1.6;">"${r.comment}"</p>
        </div>
      `;
    }).join('');
  }

  // Bind Add Review Form Submission
  const addReviewForm = document.getElementById('add-review-form');
  addReviewForm.addEventListener('submit', (e) => {
    e.preventDefault();
    
    const nameInput = document.getElementById('review-name');
    const ratingSelect = document.getElementById('review-rating');
    const textInput = document.getElementById('review-text');

    const newReview = {
      author: nameInput.value,
      rating: parseInt(ratingSelect.value),
      date: new Date().toISOString().split('T')[0],
      comment: textInput.value
    };

    if (!reviewStore[product.id]) {
      reviewStore[product.id] = [];
    }

    reviewStore[product.id].unshift(newReview); // Add to beginning of array
    saveReviews();
    renderReviews();

    // Clear form
    nameInput.value = '';
    textInput.value = '';
    ratingSelect.value = '5';

    alert('Review posted successfully to VoltTech ecosystem records!');
  });

  // Initial reviews render
  renderReviews();
});
