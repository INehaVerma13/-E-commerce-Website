// --- SECURE CHECKOUT INTERACTION ---
let currentStep = 1;
let checkoutCart = JSON.parse(localStorage.getItem('volttech_cart')) || [];
let activeDiscount = 0.00;
let activePaymentMode = 'upi'; // Default to UPI

// Payment selector toggles
function selectPaymentMode(mode) {
  activePaymentMode = mode;
  
  // Toggle buttons
  document.querySelectorAll('.payment-method-btn').forEach(btn => {
    btn.classList.remove('active');
  });
  document.getElementById(`pay-mode-${mode}`).classList.add('active');
  
  // Toggle detail containers
  document.querySelectorAll('.payment-detail-container').forEach(container => {
    container.classList.remove('active');
  });
  document.getElementById(`details-${mode}`).classList.add('active');
}
window.selectPaymentMode = selectPaymentMode;

// 1. Guard against empty checkout
function checkCartValidity() {
  if (checkoutCart.length === 0) {
    alert("Your ecosystem cart is empty. Please add items to your cart before checking out.");
    window.location.href = 'shop.html';
  }
}

// 2. Render Checkout Summary sidebar items
function renderSummary() {
  const summaryContainer = document.getElementById('checkout-summary-items');
  if (!summaryContainer) return;

  summaryContainer.innerHTML = checkoutCart.map(item => `
    <div class="summary-item">
      <img src="${item.image}" alt="${item.name}">
      <div class="summary-item-info">
        <div class="summary-item-name">${item.name} (${item.quantity})</div>
        <div style="font-size: 11px; color: var(--text-muted);">Color: ${item.options.Color || 'Standard'}</div>
        <div class="summary-item-price">₹${(item.price * item.quantity).toLocaleString('en-IN')}</div>
      </div>
    </div>
  `).join('');

  calculateTotals();
}

// Calculate pricing totals
function calculateTotals() {
  const subtotal = checkoutCart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
  document.getElementById('bill-subtotal').textContent = `₹${subtotal.toLocaleString('en-IN')}`;

  let total = subtotal;
  const discountRow = document.getElementById('bill-discount-row');
  
  if (activeDiscount > 0) {
    const discountVal = subtotal * activeDiscount;
    document.getElementById('bill-discount').textContent = `-₹${discountVal.toLocaleString('en-IN')}`;
    discountRow.style.display = 'flex';
    total = subtotal - discountVal;
  } else {
    discountRow.style.display = 'none';
  }

  document.getElementById('bill-total').textContent = `₹${total.toLocaleString('en-IN')}`;
}

// 3. Wizard Step control
function goToStep(step) {
  // Only validate if moving forward
  if (step > currentStep) {
    if (step === 2) {
      // Validate shipping form
      const form = document.getElementById('form-shipping');
      if (!form.checkValidity()) {
        form.reportValidity();
        return;
      }
    }

    if (step === 3) {
      // Validate corresponding payment mode form
      let activeForm = null;
      if (activePaymentMode === 'upi') activeForm = document.getElementById('form-payment-upi');
      else if (activePaymentMode === 'card') activeForm = document.getElementById('form-payment-card');
      else if (activePaymentMode === 'cod') activeForm = document.getElementById('form-payment-cod');

      if (activeForm && !activeForm.checkValidity()) {
        activeForm.reportValidity();
        return;
      }
    }
  }

  if (step === 3) {
    // Populate confirmation info
    const firstName = document.getElementById('ship-first').value;
    const lastName = document.getElementById('ship-last').value;
    const addr = document.getElementById('ship-addr').value;
    const city = document.getElementById('ship-city').value;
    const stateSelect = document.getElementById('ship-state');
    const state = stateSelect.options[stateSelect.selectedIndex].text;
    const countrySelect = document.getElementById('ship-country');
    const country = countrySelect.options[countrySelect.selectedIndex].text;
    
    document.getElementById('conf-address').textContent = `${firstName} ${lastName}, ${addr}, ${city}, ${state}, ${country}`;
    
    if (activePaymentMode === 'upi') {
      const upiId = document.getElementById('upi-id').value;
      document.getElementById('conf-card').textContent = `UPI ID: ${upiId}`;
    } else if (activePaymentMode === 'card') {
      const rawCardNum = document.getElementById('card-number').value;
      const cleanNum = rawCardNum.replace(/\s/g, '');
      const lastFour = cleanNum.slice(-4) || 'xxxx';
      document.getElementById('conf-card').textContent = `Volt Card ending in -${lastFour}`;
    } else {
      document.getElementById('conf-card').textContent = "Cash on Delivery";
    }
  }

  currentStep = step;

  // Toggle active wizard headers
  document.querySelectorAll('.wizard-step').forEach((el, idx) => {
    const stepNum = idx + 1;
    el.classList.remove('active', 'completed');
    if (stepNum === currentStep) {
      el.classList.add('active');
    } else if (stepNum < currentStep) {
      el.classList.add('completed');
    }
  });

  // Toggle active wizard form panels
  document.querySelectorAll('.checkout-panel').forEach((el, idx) => {
    const stepNum = idx + 1;
    el.classList.remove('active');
    if (stepNum === currentStep) {
      el.classList.add('active');
    }
  });

  // Scroll to top of checkout form
  window.scrollTo({ top: 150, behavior: 'smooth' });
}

// Expose goToStep globally for onclick attributes
window.goToStep = goToStep;

// 4. Initialize DOM handlers
document.addEventListener('DOMContentLoaded', () => {
  // Validate cart has items
  checkCartValidity();
  
  // Render sidebar summary items
  renderSummary();

  // Bind coupon codes
  const applyCouponBtn = document.getElementById('apply-coupon-btn');
  const couponInput = document.getElementById('coupon-code');
  const couponAlert = document.getElementById('coupon-alert');

  applyCouponBtn.addEventListener('click', () => {
    const code = couponInput.value.trim().toUpperCase();
    if (code === 'VOLT20') {
      activeDiscount = 0.20; // 20% discount
      couponAlert.textContent = "Coupon VOLT20 (20% Off) applied successfully!";
      couponAlert.style.color = "var(--success)";
      couponAlert.style.display = "block";
      calculateTotals();
    } else {
      activeDiscount = 0.00;
      couponAlert.textContent = "Invalid coupon code.";
      couponAlert.style.color = "var(--error)";
      couponAlert.style.display = "block";
      calculateTotals();
    }
  });

  // Credit Card real-time previews inputs matching
  const cardNameInput = document.getElementById('card-name');
  const cardNumInput = document.getElementById('card-number');
  const cardExpiryInput = document.getElementById('card-expiry');
  const cardCvvInput = document.getElementById('card-cvv');

  const ccPreviewName = document.getElementById('cc-preview-name');
  const ccPreviewNum = document.getElementById('cc-preview-num');
  const ccPreviewExpiry = document.getElementById('cc-preview-expiry');
  const ccPreviewCvv = document.getElementById('cc-preview-cvv');

  // Sync Cardholder Name
  cardNameInput.addEventListener('input', (e) => {
    ccPreviewName.textContent = e.target.value || 'Your Name';
  });

  // Format Card Number (space every 4 digits)
  cardNumInput.addEventListener('input', (e) => {
    let value = e.target.value.replace(/\s+/g, '').replace(/[^0-9]/gi, '');
    let matches = value.match(/\d{4,16}/g);
    let match = (matches && matches[0]) || '';
    let parts = [];

    for (let i = 0, len = match.length; i < len; i += 4) {
      parts.push(match.substring(i, i + 4));
    }

    if (parts.length > 0) {
      e.target.value = parts.join(' ');
      ccPreviewNum.textContent = parts.join(' ');
    } else {
      e.target.value = value;
      ccPreviewNum.textContent = value || '•••• •••• •••• ••••';
    }
  });

  // Format Card Expiry (adds / after 2 digits)
  cardExpiryInput.addEventListener('input', (e) => {
    let value = e.target.value.replace(/\D/g, '');
    if (value.length > 2) {
      value = value.substring(0, 2) + '/' + value.substring(2, 4);
    }
    e.target.value = value;
    ccPreviewExpiry.textContent = value || 'MM/YY';
  });

  // Sync CVV preview (dots for security)
  cardCvvInput.addEventListener('input', (e) => {
    let dots = '•'.repeat(e.target.value.length);
    ccPreviewCvv.textContent = dots || '•••';
  });

  // Place Order final trigger
  const placeOrderBtn = document.getElementById('btn-place-order');
  placeOrderBtn.addEventListener('click', () => {
    // Generate order ID
    const randomNum = Math.floor(10000 + Math.random() * 90000);
    const alphabet = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
    const chars = alphabet[Math.floor(Math.random() * 26)] + alphabet[Math.floor(Math.random() * 26)] + alphabet[Math.floor(Math.random() * 26)];
    const orderId = `VOLT-${randomNum}-${chars}`;

    document.getElementById('success-id').textContent = orderId;
    document.querySelector('.success-modal-overlay').classList.add('active');
  });

  // Return home and flush cart
  const finishCheckoutBtn = document.getElementById('success-return-home');
  finishCheckoutBtn.addEventListener('click', () => {
    // Clear cart data
    localStorage.removeItem('volttech_cart');
    window.location.href = 'index.html';
  });
});
