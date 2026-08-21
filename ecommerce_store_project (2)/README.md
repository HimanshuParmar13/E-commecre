# Amazon E-Commerce Platform & Admin Control Center
### University Examination & Final Term Project Submission

A responsive e-commerce web application featuring a customer storefront, shopping cart, wishlist, live order tracking, Rufus AI assistant, and an authenticated **Admin Control Center** with product CRUD, order logistics, review moderation, and password security.

---

## 🌟 Key Features

### 🛒 Customer Storefront
1. **Dynamic Product Catalog**: 5+ detailed products with high-resolution imagery, discounts, star ratings, and real-time inventory tracking.
2. **Multi-Department Filtering**: Filter by category (Electronics, Wearables, Home & Kitchen, Computers, Furniture), customer review stars, Prime delivery, and dynamic price range slider.
3. **Interactive Shopping Cart**: Live quantity adjustments, dynamic subtotal calculations, free shipping progress bar, and instant cart drawer.
4. **Saved Wishlist**: 1-click wishlist toggle with live item counter and quick "Move to Cart" actions.
5. **Checkout & Order Fulfillment**: Multi-step checkout with address selection, simulated payment methods, order confirmation, and live parcel tracking numbers.
6. **Customer Reviews**: Modal for rating products (1–5 stars), writing customer feedback, and real-time review updates.
7. **Rufus AI Shopping Expert**: Interactive assistant for comparing products, checking warranties, and asking deal recommendations.
8. **Mobile Bottom Navigation Dock**: Native iOS & Android navigation bar with safe-area notch support (`pb-safe`).

### 🛡️ Admin Control Center
1. **Secret Trigger**: Type `admin` in the search bar or click the Admin button in the header.
2. **Password Security Gate**: Secure master password authentication (`admin123`) with interactive **Eye Toggle Hider** for masked/unmasked password visibility.
3. **Product CRUD Management**: Add new products with tags/images, edit prices/stock, and delete items with immediate catalog synchronization.
4. **Order Logistics & Status Fulfillment**: Change order statuses across `Pending`, `Processing`, `Shipped`, and `Delivered`.
5. **Review Moderation**: Approve or delete customer reviews.
6. **Viva Defense & University Exam Guide**: Built-in examiner Q&A cheat sheet, architecture documentation, and system diagrams.
7. **Seamless Logout**: 1-click logout button that invalidates the admin session and returns the user to the customer storefront.

---

## 🛠️ Technology Stack

- **Frontend Framework**: React 19 with TypeScript
- **Styling**: Tailwind CSS with custom responsive breakpoints & safe-area utilities
- **Build System**: Vite
- **Icons**: Lucide React
- **Architecture**: Unidirectional state architecture with immutable dispatchers

---

## 🚀 Quick Start & Installation

### Prerequisites
- Node.js (v18.0.0 or higher)
- npm or yarn

### Steps to Run Locally
```bash
# 1. Extract the project ZIP
unzip ecommerce_store_project.zip -d ecommerce_store
cd ecommerce_store

# 2. Install all dependencies
npm install

# 3. Start development server
npm run dev
```

Open your browser and navigate to:
```
http://localhost:3000
```

---

## 🔑 Admin Credentials

| Parameter | Value |
|---|---|
| **Search Trigger** | Type `admin` in the top search bar |
| **Admin Password** | `admin123` |
| **Password Hider** | Click the eye icon to toggle visibility |

---

## 📂 Project Directory Structure

```
├── public/                     # Static assets and downloadable archive
│   └── ecommerce_store_project.zip
├── src/
│   ├── components/             # Reusable UI & Modal components
│   │   ├── AdminModal.tsx      # Authenticated Admin Control & Viva Guide
│   │   ├── AiAssistant.tsx     # Rufus AI shopping assistant
│   │   ├── CartDrawer.tsx      # Slide-over interactive shopping cart
│   │   ├── CategoryDrawer.tsx  # Amazon "All" department menu
│   │   ├── CheckoutModal.tsx   # Order placement & address selection
│   │   ├── Header.tsx          # Top navigation, search & admin trigger
│   │   ├── HeroCarousel.tsx    # Responsive promotional hero banner
│   │   ├── MobileBottomNav.tsx # iOS/Android sticky navigation dock
│   │   ├── OrdersModal.tsx     # Order history & parcel tracking
│   │   ├── ProductCard.tsx     # Product card with price & quick buy
│   │   ├── ProductDetailModal.tsx # Full product specs & reviews
│   │   ├── ProductGrid.tsx     # Catalog grid with collapsible filter
│   │   ├── ReviewModal.tsx     # Customer review submission modal
│   │   ├── SubNav.tsx          # Category bar & quick deal filters
│   │   └── WishlistDrawer.tsx  # Saved items drawer
│   ├── data/
│   │   └── products.ts         # Initial product catalog & review dataset
│   ├── App.tsx                 # Root application state & handlers
│   ├── index.css               # Global Tailwind styles & safe-area utilities
│   ├── main.tsx                # Application DOM entry point
│   └── types.ts                # TypeScript interfaces and data models
├── index.html                  # Responsive HTML5 entry with mobile meta tags
├── package.json                # Dependencies and npm scripts
├── tsconfig.json               # TypeScript compiler configuration
├── vite.config.ts              # Vite configuration
└── PROJECT_PROPOSAL.md         # Full University Project Proposal Report
```

---

## 🎓 Examination Viva Defense Summary

- **Q: How does state synchronization work between Admin and Customer?**
  *A: The root `App.tsx` maintains single-source-of-truth state for products, orders, and reviews. When an admin updates a product or fulfills an order, state changes immediately propagate down to customer components.*
- **Q: How is the admin panel secured?**
  *A: The admin panel is gated behind password verification with masked input states, eye-toggle controls, and session state invalidation upon logout.*
