<div align="center">

<img src="public/images/krishna-logo.png" alt="Krishna ElectroHub Logo" width="96" />

# KRISHNA ELECTROHUB

### Consumer Electronics Store — *Powering Your Digital Lifestyle*

<p>
  <img src="https://img.shields.io/badge/React-18.3.1-20232A?style=for-the-badge&logo=react&logoColor=61DAFB" alt="React 18.3.1" />
  <img src="https://img.shields.io/badge/Vite-5.4.11-1B1F23?style=for-the-badge&logo=vite&logoColor=646CFF" alt="Vite 5.4.11" />
  <img src="https://img.shields.io/badge/Tailwind_CSS-4.0.0-0F172A?style=for-the-badge&logo=tailwindcss&logoColor=38BDF8" alt="Tailwind CSS 4.0.0" />
  <img src="https://img.shields.io/badge/Firebase-11.1.0-1E1E1E?style=for-the-badge&logo=firebase&logoColor=FFCA28" alt="Firebase 11.1.0" />
  <img src="https://img.shields.io/badge/Catalog-24_Products-059669?style=for-the-badge" alt="24 Products" />
</p>

<p>
  <a href="#-highlights">Highlights</a> •
  <a href="#-featured-hardware">Featured Hardware</a> •
  <a href="#-architecture">Architecture</a> •
  <a href="#-quick-start">Quick Start</a> •
  <a href="#-routes--demo-access">Routes &amp; Access</a> •
  <a href="#-project-structure">Structure</a>
</p>

</div>

---

> [!NOTE]
> **Zero-Config Ready:** Krishna ElectroHub automatically runs with `localStorage` persistence when Firebase environment keys are not configured, and seamlessly switches to **Firebase Auth + Cloud Firestore** once `.env` credentials are provided.

---

## ✨ Highlights

<table>
  <tr>
    <td width="50%" valign="top">
      <h3>🔍 Multi-Word &amp; Voice Search</h3>
      <p>
        Tokenized search filters across product names, SKUs, categories, badges, colors, variants, and specs. Features a live navbar results dropdown, inline catalog search bar, sorting, and Web Speech API voice search.
      </p>
    </td>
    <td width="50%" valign="top">
      <h3>🛒 Smart Cart, Promos &amp; Checkout</h3>
      <p>
        Persistent bag drawer with quantity controls, promo code redemption (<code>KRISHNA15</code> for 15% off), wishlist saving, multi-step checkout with automatic stock updates, and live order status progression.
      </p>
    </td>
  </tr>
  <tr>
    <td width="50%" valign="top">
      <h3>🔐 Unified Member &amp; Admin Portal</h3>
      <p>
        Single tabbed authentication hub (<code>/auth</code>) combining <strong>Sign In</strong>, <strong>Register</strong>, and <strong>Admin</strong> access in one view — synced with <code>/login</code>, <code>/register</code>, and <code>/admin-login</code> routes.
      </p>
    </td>
    <td width="50%" valign="top">
      <h3>⚙️ Live Admin Inventory Manager</h3>
      <p>
        Create new products, adjust stock quantities, update prices, and delete catalog items in real time — plus side-by-side comparison for up to 3 devices, customer reviews, and an optional Gemini-powered assistant.
      </p>
    </td>
  </tr>
</table>

---

## 📸 Featured Hardware

A glimpse from the **24 seeded products** across **8 consumer electronics categories** (`Smartphones`, `Security Cameras`, `Smart Pens`, `Audio`, `Laptops`, `Wearables`, `Accessories`, and `Drones`):

<table>
  <tr>
    <td align="center" width="33%">
      <img src="public/images/solar-cc-camera.jpg" alt="Vigilant Dual-Lens Solar CC Camera" width="210" />
      <br />
      <strong>Vigilant Dual-Lens Solar CC Camera</strong>
      <br />
      <code>AETH-CAM2</code> • <strong>$249</strong>
      <br />
      <sub>Security Cameras • Solar + 4G LTE</sub>
    </td>
    <td align="center" width="33%">
      <img src="public/images/smart-pen-x.jpg" alt="Aether Laser-Pointer Smart Pen X" width="210" />
      <br />
      <strong>Aether Laser-Pointer Smart Pen X</strong>
      <br />
      <code>AETH-PENX</code> • <strong>$159</strong>
      <br />
      <sub>Smart Pens • Voice + Laser</sub>
    </td>
    <td align="center" width="33%">
      <img src="public/images/indoor-dome-cam.jpg" alt="Aegis Mini 360° Indoor AI Dome Cam" width="210" />
      <br />
      <strong>Aegis Mini 360° Indoor AI Dome Cam</strong>
      <br />
      <code>AETH-CAM3I</code> • <strong>$119</strong>
      <br />
      <sub>Security Cameras • Privacy Shutter</sub>
    </td>
  </tr>
</table>

---

## 🎨 Built-In Interface Themes

Switch palettes live from the header bar — no page reload required:

| Theme ID | Display Name | Mode | Palette Focus |
| :--- | :--- | :--- | :--- |
| `emerald` | **Emerald Dark** *(Default)* | Dark | Deep charcoal, emerald green & burnished gold accents |
| `sunset` | **Warm Cream** | Light | Soft cream surfaces, warm orange & twilight violet accents |
| `alabaster` | **Light Studio** | Light | Editorial studio off-white, bright orange & cobalt contrast |

---

## 🧭 Architecture

```mermaid
flowchart LR
  UI["Storefront UI (Navbar, Hero, Catalog, AuthPage)"] --> Ctx["StoreContext State & Router"]
  Drawers["Cart, Orders, Wishlist, QuickView, Compare, AdminStudio"] --> Ctx
  Ctx -->|"Env Configured"| FB["Firebase (Auth + Firestore)"]
  Ctx -->|"Default Zero-Config"| LS["Browser localStorage Fallback"]
  Ctx -->|"Optional Key Set"| AI["Gemini Product Assistant"]
  Ctx -->|"No API Key"| LocalAI["Local Catalog Search Fallback"]
```

---

## 🚀 Quick Start

```bash
# 1. Install dependencies
npm install

# 2. Start Vite development server (http://localhost:5174)
npm run dev

# 3. Build for production
npm run build
```

| Script | Command | Purpose |
| :--- | :--- | :--- |
| **Development** | `npm run dev` | Starts Vite dev server on port `5174` (`host: true`) |
| **Build** | `npm run build` | Bundles production assets into `dist/` |
| **Preview** | `npm run preview` | Serves the production build locally for inspection |

---

## 🔑 Routes & Demo Access

| Route | Component | Description |
| :--- | :--- | :--- |
| `/` | `HeroSection` + `CatalogSection` | Main storefront home with promo hero, deal timer & product grid |
| `/catalog` | `CatalogSection` | Dedicated catalog view with category pills, search & sort |
| `/auth` | `AuthPage` | Unified **Sign In / Register / Admin** portal *(also `/login`, `/register`, `/admin-login`)* |
| `/profile` | `ProfilePage` | Member details, order counts, saved hardware & plan settings |

> [!TIP]
> **Quick Testing Credentials (Local Mode):**
> - **Promo Code:** `KRISHNA15` *(15% off cart total)*
> - **Admin Login:** `admin@krishna.io` / `admin123` *(or click **Quick Demo Admin Sign In** on `/auth`)*
> - **Customer Demo:** Click **Quick Demo Customer Sign In** on `/auth`

---

## 📂 Project Structure

<details>
<summary><strong>Click to expand full folder &amp; file layout</strong></summary>

```text
├── .env.example                    # Optional Firebase, admin & Gemini env template
├── index.html                      # Document entry + favicon (/images/krishna-logo.png)
├── package.json                    # Dependencies & npm scripts
├── vite.config.js                  # Vite + @tailwindcss/vite plugin configuration
├── README.md                       # Project documentation
├── public/
│   └── images/
│       ├── krishna-logo.png        # Top-left header, footer & browser tab logo
│       ├── indoor-dome-cam.jpg     # Product image (AETH-CAM3I)
│       ├── smart-pen-x.jpg         # Product image (AETH-PENX)
│       └── solar-cc-camera.jpg     # Product image (AETH-CAM2)
└── src/
    ├── App.jsx                     # Route switch & application shell
    ├── index.css                   # Tailwind CSS v4 entry & custom animations
    ├── main.jsx                    # React 18 root mount
    ├── components/
    │   ├── AccountDrawer.jsx       # Slide-over account summary & quick links
    │   ├── AdminStudioModal.jsx    # Admin CRUD inventory manager modal
    │   ├── AiAssistantWidget.jsx   # Floating product assistant drawer
    │   ├── AuthPage.jsx            # Unified Sign In / Register / Admin tabs
    │   ├── CartDrawer.jsx          # Shopping cart, quantity & promo drawer
    │   ├── CatalogSection.jsx      # Category tabs, inline search, sort & grid
    │   ├── CategoryIcon.jsx        # Lucide icon resolver per category
    │   ├── CheckoutModal.jsx       # Multi-step checkout form & confirmation
    │   ├── CompareModal.jsx        # Side-by-side 3-product spec table
    │   ├── DynamicBackgroundInterface.jsx
    │   ├── GuaranteesAndFooter.jsx
    │   ├── HeroSection.jsx         # Spotlight product card, 3D tilt & countdown
    │   ├── Navbar.jsx              # Brand header, theme switcher, live search & nav
    │   ├── OrdersDrawer.jsx        # Order history & live status steps
    │   ├── ProfilePage.jsx         # Dedicated account & membership page
    │   ├── QuickViewModal.jsx      # Product detail modal, variants & reviews
    │   ├── ToastContainer.jsx      # Action feedback toast notifications
    │   └── WishlistDrawer.jsx      # Saved items slide-over drawer
    ├── context/
    │   └── StoreContext.jsx        # Global state, tokenized search, cart & sync
    ├── data/
    │   └── catalog.js              # 24 products & 8 categories dataset
    ├── firebase/
    │   └── config.js               # Firebase initialization & feature detection
    └── styles/
        └── themes.js               # Emerald Dark, Warm Cream & Light Studio styles
```

</details>

---

## ⚙️ Optional Environment Variables

<details>
<summary><strong>Click to view <code>.env.example</code> configuration</strong></summary>

Copy `.env.example` to `.env` only if connecting cloud Firebase or Gemini AI:

```env
# Optional Firebase Configuration (uses local browser storage if unset)
VITE_FIREBASE_API_KEY=
VITE_FIREBASE_AUTH_DOMAIN=
VITE_FIREBASE_PROJECT_ID=
VITE_FIREBASE_STORAGE_BUCKET=
VITE_FIREBASE_MESSAGING_SENDER_ID=
VITE_FIREBASE_APP_ID=
VITE_APP_ID=krishna-hardware-v1

# Optional Admin Credentials / Allowlist
VITE_ADMIN_EMAIL=admin@krishna.io
VITE_ADMIN_PASS=admin123
VITE_ADMIN_EMAILS=admin@krishna.io,admin@aether.io

# Optional Gemini API Key for Shopping Assistant (uses local search if unset)
VITE_GEMINI_API_KEY=
```

</details>

---

<div align="center">
  <sub>Built for <strong>Krishna ElectroHub</strong> — Consumer Electronics Store</sub>
</div>
