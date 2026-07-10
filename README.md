# VoltTech ⚡ E-Commerce Smart Gadgets Platform

VoltTech is a premium e-commerce web application specializing in next-generation smart home gadgets (speakers, smart vacuums, security cameras, chargers, and neon accessories). It is built with a highly responsive, glassmorphic dark-theme UI and premium micro-animations.

---

## 🚀 Key Features

*   **Responsive Glassmorphic Design**: Tailored HSL colors, smooth transitions, and premium glowing indicator animations matching Amazon/Flipkart card layouts.
*   **Dual Mode Color Swappers**: Seamless dynamic toggling between Dark Mode and Light Mode with persisted user preference settings.
*   **Dynamic Banner Announcements**: Scrolling ticker announcements inside the header that shrink on scroll to optimize device viewing area.
*   **Live Countdown Flash Sales**: Ticking midnight-loop countdown boxes featured on the Homepage and product detail pages to prompt deal completions.
*   **Microphone, Camera & Scanner Search**:
    *   Simulated Voice and Image upload search triggers.
    *   Simulated interactive QR & Barcode Scanner overlay showing ticks, bounding frames, and target product auto-fills.
*   **Interactive Multi-Slide Carousels**: Automated image sliders in the hero header panel and buyer review sections.
*   **Modular Product Specifications**: Dynamic specifications picker options (e.g. standard vs. Pro models adding configuration costs in real-time) with dual CTAs (**Add To Cart** and express **Buy Now**).
*   **Indianized Checkout Wizard**:
    *   Step-by-step navigation allowing back-tracking edits.
    *   10-digit mobile check and 6-digit PIN code validations.
    *   State selection dropdowns listing all Indian States.
    *   Coupon system (`VOLT20`) with live discount updates.
    *   Three localized payment structures: Credit/Debit Cards, Cash on Delivery, and UPI showing simulated QR scan templates.
*   **Social Share Clipboard Copy**: One-click sharing buttons on product cards and pages copy clean URLs directly to the clipboard.

---

## 🛠️ Technology Stack

*   **Core**: HTML5, Vanilla JavaScript (ES6+)
*   **Styling**: Custom CSS3 Variable Tokens (Glassmorphic, Flexbox, CSS Grid)
*   **Icons**: Line SVG icons

---

## 💻 Local Quick Start

To run the project locally on your machine, choose one of the following methods:

### Method 1: Python Web Server (Recommended)
If you have Python installed, spin up a simple HTTP server in the workspace root directory:
```bash
# Run server
python -m http.server 8000
```
Open **`http://localhost:8000`** in your browser.

### Method 2: Standard Browser Run
Since the application uses pure front-end technologies, you can open it directly:
*   Double-click `index.html` inside your file browser to open the landing page.

---

## 📁 Directory Structure

```text
├── assets/
│   ├── css/
│   │   └── style.css      # Core Design System, Variables & Micro-animations
│   └── js/
│       ├── app.js         # Shared E-Commerce Logic, Search bar & Cart overlays
│       ├── catalog.js     # Catalog lists, Grid/List view modifiers & sidebar filters
│       ├── product.js     # Configurator logic, Review submissions & specifications
│       └── place-order.js # Multi-step purchase wizard, Indian forms & validations
├── index.html             # Homepage Landing, Hero Carousels & Testimonials
├── shop.html              # Dynamic Device Catalog & Filters
├── product.html           # Item Details Page & Dual Purchase CTAs
└── place-order.html       # Place Order Wizard & Payment Screen
```

---

## 🛡️ License

Distributed under the MIT License. Feel free to use and adapt this project for your portfolio.
