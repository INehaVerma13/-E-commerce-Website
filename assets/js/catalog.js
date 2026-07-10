// --- CATALOG STATE & CONTROLS ---
document.addEventListener('DOMContentLoaded', () => {
  // Elements
  const shopGrid = document.getElementById('shop-grid');
  const searchInput = document.getElementById('header-search-input');
  const searchClearBtn = document.getElementById('header-search-clear');
  const priceSlider = document.getElementById('price-slider');
  const priceValue = document.getElementById('price-slider-value');
  const sortSelect = document.getElementById('sort-select');
  const currentCount = document.getElementById('current-count');
  const totalCount = document.getElementById('total-count');
  const resetBtn = document.getElementById('reset-filters-btn');
  const emptyResetBtn = document.getElementById('empty-state-reset');
  const noResultsState = document.getElementById('no-results-state');
  const categoryFilters = document.getElementById('category-filters');

  // Filter values
  let activeFilters = {
    search: '',
    categories: [],
    maxPrice: 100000,
    sortBy: 'featured'
  };

  // 1. Check URL parameters for starting category and search filters
  function parseUrlParams() {
    const params = new URLSearchParams(window.location.search);
    const categoryParam = params.get('category');
    const searchParam = params.get('q');
    
    if (categoryParam) {
      activeFilters.categories.push(categoryParam);
      
      // Update checkbox UI
      const checkbox = categoryFilters.querySelector(`input[value="${categoryParam}"]`);
      if (checkbox) checkbox.checked = true;
    }

    if (searchParam) {
      activeFilters.search = searchParam.trim();
      searchInput.value = searchParam.trim();
      searchClearBtn.style.display = 'block';
    }
  }

  // 2. Filter & Sort Logic
  function applyFilters() {
    // Filter
    let filtered = PRODUCTS.filter(product => {
      // Search term match
      const query = activeFilters.search.toLowerCase();
      const matchesSearch = !query || 
                            product.name.toLowerCase().includes(query) || 
                            product.category.toLowerCase().includes(query) ||
                            product.description.toLowerCase().includes(query);

      // Category filter match
      const matchesCategory = activeFilters.categories.length === 0 || 
                               activeFilters.categories.includes(product.category);

      // Price match
      const matchesPrice = product.price <= activeFilters.maxPrice;

      return matchesSearch && matchesCategory && matchesPrice;
    });

    // Sort
    if (activeFilters.sortBy === 'price-low') {
      filtered.sort((a, b) => a.price - b.price);
    } else if (activeFilters.sortBy === 'price-high') {
      filtered.sort((a, b) => b.price - a.price);
    } else if (activeFilters.sortBy === 'rating') {
      filtered.sort((a, b) => b.rating - a.rating);
    }

    renderCatalog(filtered);
  }

  // 3. Render HTML Product Cards
  function renderCatalog(items) {
    totalCount.textContent = PRODUCTS.length;
    currentCount.textContent = items.length;

    if (items.length === 0) {
      shopGrid.style.display = 'none';
      noResultsState.style.display = 'block';
      return;
    }

    noResultsState.style.display = 'none';
    shopGrid.style.display = 'grid';

    shopGrid.innerHTML = items.map(p => `
      <div class="product-card">
        <span class="product-badge badge badge-cyan">${p.badge}</span>
        <button class="product-wishlist flex-center" aria-label="Wishlist">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"></path></svg>
        </button>
        <button class="product-share flex-center" onclick="shareProduct(${p.id}, event)" aria-label="Share product" style="position: absolute; top: 16px; right: 60px; z-index: 5; background: rgba(15, 17, 26, 0.5); border: 1px solid var(--glass-border); width: 36px; height: 36px; border-radius: 50%; color: var(--text-secondary); transition: var(--transition-fast); display: flex; align-items: center; justify-content: center; cursor: pointer;">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 12v8a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-8"></path><polyline points="16 6 12 2 8 6"></polyline><line x1="12" y1="2" x2="12" y2="15"></line></svg>
        </button>
        <div class="product-image-container">
          <a href="product.html?id=${p.id}">
            <img src="${p.image}" alt="${p.name}">
          </a>
        </div>
        <div class="product-card-details">
          <div class="product-card-category">${p.category}</div>
          <a href="product.html?id=${p.id}">
            <h3 class="product-card-title">${p.name}</h3>
          </a>
          <div class="product-rating" style="margin-bottom: 8px;">
            ★ ${p.rating} <span>(${p.reviews})</span>
          </div>
          <div class="product-price-row" style="display:flex; align-items:baseline; gap:8px; flex-wrap:wrap; margin-bottom: 8px;">
            <span class="product-card-price" style="font-size:18px; font-weight:700; color:var(--text-primary);">₹${p.price.toLocaleString('en-IN')}</span>
            <span class="product-card-mrp" style="text-decoration:line-through; font-size:12px; color:var(--text-muted);">₹${Math.round(p.price * 1.25).toLocaleString('en-IN')}</span>
            <span class="product-card-discount" style="color:var(--success); font-size:12px; font-weight:600;">(20% OFF)</span>
          </div>
          <div style="font-size: 11px; color: var(--accent-cyan); font-weight: 600; margin-bottom: 8px; background: rgba(0, 242, 254, 0.06); padding: 4px 8px; border-radius: 4px; border: 1px dashed rgba(0, 242, 254, 0.2); display: inline-block;">
            🎁 ${p.offer || "Special Sale Offer"}
          </div>
          <div style="font-size: 11px; color: var(--text-muted); display: flex; justify-content: space-between; align-items: center;">
            <span>✔ Free Delivery</span>
            <button class="add-to-cart-btn flex-center" data-id="${p.id}" aria-label="Add to cart" style="width:32px; height:32px; border-radius:50%; background:var(--bg-tertiary); border:1px solid var(--glass-border); color:var(--text-secondary); transition:var(--transition-fast);">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="9" cy="21" r="1"></circle><circle cx="20" cy="21" r="1"></circle><path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"></path></svg>
            </button>
          </div>
        </div>
      </div>
    `).join('');

    // Bind Wishlist elements
    shopGrid.querySelectorAll('.product-wishlist').forEach(btn => {
      btn.addEventListener('click', (e) => {
        e.stopPropagation();
        btn.classList.toggle('active');
        const path = btn.querySelector('path');
        if (btn.classList.contains('active')) {
          path.setAttribute('fill', 'currentColor');
        } else {
          path.setAttribute('fill', 'none');
        }
      });
    });

    // Bind Add to Cart buttons
    shopGrid.querySelectorAll('.add-to-cart-btn').forEach(btn => {
      btn.addEventListener('click', (e) => {
        e.stopPropagation();
        const id = parseInt(btn.dataset.id);
        addToCart(id, 1, {Color: 'Carbon Black'});
      });
    });
  }

  // 4. Bind Event Listeners
  
  // Search text change
  searchInput.addEventListener('input', (e) => {
    activeFilters.search = e.target.value;
    searchClearBtn.style.display = e.target.value ? 'block' : 'none';
    applyFilters();
  });

  // Clear search query
  searchClearBtn.addEventListener('click', () => {
    searchInput.value = '';
    activeFilters.search = '';
    searchClearBtn.style.display = 'none';
    applyFilters();
  });

  // Category selection checkboxes
  categoryFilters.querySelectorAll('input').forEach(checkbox => {
    checkbox.addEventListener('change', () => {
      activeFilters.categories = Array.from(categoryFilters.querySelectorAll('input:checked'))
        .map(cb => cb.value);
      applyFilters();
    });
  });

  // Price Slider input
  priceSlider.addEventListener('input', (e) => {
    activeFilters.maxPrice = parseInt(e.target.value);
    priceValue.textContent = `₹${parseInt(e.target.value).toLocaleString('en-IN')}`;
    applyFilters();
  });

  // Sorting selection
  sortSelect.addEventListener('change', (e) => {
    activeFilters.sortBy = e.target.value;
    applyFilters();
  });

  // Clear all filters
  function clearAllFilters() {
    searchInput.value = '';
    searchClearBtn.style.display = 'none';
    
    categoryFilters.querySelectorAll('input').forEach(cb => cb.checked = false);
    
    priceSlider.value = 100000;
    priceValue.textContent = '₹1,00,000';
    
    sortSelect.value = 'featured';

    activeFilters = {
      search: '',
      categories: [],
      maxPrice: 100000,
      sortBy: 'featured'
    };

    applyFilters();
  }

  resetBtn.addEventListener('click', clearAllFilters);
  emptyResetBtn.addEventListener('click', clearAllFilters);

  // View Toggle Logic
  const viewGridBtn = document.getElementById('view-grid-btn');
  const viewListBtn = document.getElementById('view-list-btn');

  if (viewGridBtn && viewListBtn) {
    viewGridBtn.addEventListener('click', () => {
      shopGrid.classList.remove('list-view');
      viewGridBtn.classList.add('active');
      viewGridBtn.style.background = 'rgba(0, 242, 254, 0.1)';
      viewGridBtn.style.borderColor = 'var(--accent-cyan)';
      
      viewListBtn.classList.remove('active');
      viewListBtn.style.background = '';
      viewListBtn.style.borderColor = '';
    });

    viewListBtn.addEventListener('click', () => {
      shopGrid.classList.add('list-view');
      viewListBtn.classList.add('active');
      viewListBtn.style.background = 'rgba(0, 242, 254, 0.1)';
      viewListBtn.style.borderColor = 'var(--accent-cyan)';
      
      viewGridBtn.classList.remove('active');
      viewGridBtn.style.background = '';
      viewGridBtn.style.borderColor = '';
    });
  }

  // Initialize
  parseUrlParams();
  applyFilters();
});
