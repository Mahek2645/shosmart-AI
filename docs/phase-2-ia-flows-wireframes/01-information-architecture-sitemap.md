# ShopSmart AI — Information Architecture & Sitemap (Phase 2)

> **Scope:** Complete structural architecture for **ShopSmart AI** across Desktop (`1440×1024`), Laptop (`1280×800`), Tablet (`768×1024`), and Mobile (`390×844`).

---

## 1. Visual Sitemap (Complete Hierarchy)

```mermaid
flowchart TD
    Root["ShopSmart AI Platform"] --> Onboarding["0. Onboarding & Auth"]
    Root --> MainNav["1. Main Navigation"]

    Onboarding --> OB1["Welcome Screen"]
    Onboarding --> OB2["Sign Up / Login"]
    Onboarding --> OB3["Shopping Preferences & Budget (INR)"]
    Onboarding --> OB4["Category Preferences"]

    MainNav --> Home["Home (/)"]
    MainNav --> Explore["Explore (/explore)"]
    MainNav --> Assistant["AI Assistant (/assistant)"]
    MainNav --> TryOn["Virtual Try-On (/virtual-try-on)"]
    MainNav --> Compare["Compare (/compare)"]
    MainNav --> PriceInsights["Price Insights (/price-insights)"]
    MainNav --> Wishlist["Wishlist (/wishlist)"]
    MainNav --> Profile["Profile & Dashboard (/dashboard)"]

    Home --> Search["AI Smart Search & Suggestions"]
    Search --> SearchResults["Search Results + Filters + Sort"]
    SearchResults --> PDP["Product Details (/product/:id)"]

    Explore --> TechCat["Electronics & Tech"]
    TechCat --> Laptops["Laptops / Audio / Mobiles / Accessories"]
    Explore --> FashionCat["Fashion Section"]

    FashionCat --> Women["Women's Fashion"]
    Women --> WList["Dresses · Tops · Shirts · Jeans · Trousers · Skirts · Jackets · Kurtis · Sarees · Ethnic Wear · Co-ord Sets"]
    FashionCat --> Men["Men's Fashion"]
    Men --> MList["Shirts · T-shirts · Jeans · Trousers · Jackets · Blazers · Traditional Wear"]
    FashionCat --> Acc["Accessories"]
    Acc --> AList["Handbags · Shoes · Sunglasses · Watches"]

    PDP --> Gallery["Image Gallery"]
    PDP --> Specs["Technical / Garment Specs"]
    PDP --> Reviews["Reviews + AI Review Intelligence"]
    PDP --> SellerPrice["Seller Comparison + Price History"]
    PDP --> TryOnCTA["CTA: Try It On with AI"]
    TryOnCTA --> TryOnStudio

    TryOn --> TryOnLanding["Virtual Try-On Landing"]
    TryOnLanding --> ModeA["Generate AI Model (Customize & Confirm)"]
    TryOnLanding --> ModeB["Upload Your Photo (Consent, Crop, Rotate)"]
    ModeA --> TryOnStudio["Virtual Try-On Studio (2-Panel Workspace)"]
    ModeB --> TryOnStudio
    TryOnStudio --> TryOnResults["Try-On Results (Before/After, Zoom, Full-Screen)"]
    TryOnResults --> SavedLooks["My Virtual Looks"]

    Profile --> DashOverview["Dashboard Overview"]
    Profile --> DashWishlist["Wishlist"]
    Profile --> DashCompare["Saved Comparisons"]
    Profile --> DashLooks["My Virtual Looks"]
    Profile --> DashAlerts["Price Alerts"]
    Profile --> DashNotif["Notifications"]
    Profile --> DashProfile["Profile & Preferences"]
    Profile --> DashSettings["Settings & Photo Privacy Controls"]
```

---

## 2. Page Hierarchy & Cross-Screen Relationships

| Primary Route | Parent | Child / Modal Views | Outbound Connections |
|---|---|---|---|
| `/` (**Home**) | Root | Search Suggestions dropdown, Personalized Recommendations, Trending Products, Try-On Promo Banner | → `/search`, `/assistant`, `/explore`, `/virtual-try-on`, `/product/:id` |
| `/explore` (**Explore**) | Main Nav | Electronics Categories, Women's Fashion (11 subcategories), Men's Fashion (7 subcategories), Accessories (4), Filter Drawer, Sort Bar | → `/product/:id`, `/compare`, `/virtual-try-on?category=...` |
| `/search` (**AI Smart Search**) | Global Header | Intent Chip Editor, Match Score Breakdown Drawer, Zero-Results Relaxer | → `/product/:id`, `/compare`, `/assistant` |
| `/assistant` (**AI Shopping Assistant**) | Main Nav | Session Context Pill Bar, Budget Slider, Conversation Stream, Inline Product Cards | → `/product/:id`, `/compare`, `/wishlist` |
| `/product/:id` (**Product Details**) | Discovery / Search | Gallery Lightbox, Specs Table, AI Review Intelligence Tab, Seller Comparison & Price History Tab, Target Price Alert Modal | → `/compare`, `/virtual-try-on?productId=:id`, External Seller URL |
| `/compare` (**Compare Products**) | Main Nav / Tray | Product Picker Modal (up to 4 items), Diff-Only Toggle, AI Comparison Verdict | → `/product/:id`, `/dashboard/comparisons`, External Seller URL |
| `/price-insights` (**Price Insights**) | Main Nav | Tracked Items Feed, Multi-Seller Table, Verified Price Chart, Alert Creator | → `/product/:id`, `/dashboard/alerts` |
| `/virtual-try-on` (**Virtual Try-On**) | Main Nav / PDP | Landing Mode Picker, Consent & Photo Uploader (Crop/Rotate), AI Model Customizer, 2-Panel Studio, AI Processing State, Before/After Result + Full-Screen | → `/dashboard/looks`, `/product/:id`, `/wishlist` |
| `/wishlist` (**Wishlist**) | Main Nav | Custom Lists, Budget Tally (`₹`), Quick Compare Selector, Alert Toggle | → `/compare`, `/virtual-try-on?productId=:id`, `/product/:id` |
| `/dashboard/*` (**User Dashboard**) | Profile Icon | `Overview`, `Wishlist`, `Saved Comparisons`, `My Virtual Looks`, `Price Alerts`, `Notifications`, `Profile`, `Settings` | → Any saved product, comparison, or virtual look |

---

## 3. Responsive Navigation Architecture (Desktop vs. Tablet vs. Mobile)

| Viewport | Top Header | Primary Navigation Pattern | Persistent Utility Controls |
|---|---|---|---|
| **Desktop (`1440×1024`) & Laptop (`1280×800`)** | 72px sticky bar: Brand mark + centered AI Search pill + primary links (`Home`, `Explore`, `AI Assistant`, `Virtual Try-On`, `Compare`, `Price Insights`) | Horizontal top nav + inline mega-dropdown on `Explore` (Electronics / Women / Men / Accessories) + left sidebar inside `/dashboard` | Wishlist icon with count, Notification bell, Profile avatar, Floating bottom-right Compare Tray (`0–4`) |
| **Tablet (`768×1024`)** | 64px sticky bar: Hamburger drawer (`Explore`, `Price Insights`, `Settings`) + Search icon + Core links (`AI Assistant`, `Virtual Try-On`, `Compare`) | Collapsible left drawer + horizontal category pill strip | Bottom Compare bar when ≥ 1 item selected |
| **Mobile (`390×844`)** | 56px compact top bar: ShopSmart AI mark + Search trigger + Notification/Profile icon | **5-item Bottom Tab Bar:** `Home` · `Explore` · `AI Chat` · `Try-On` · `Saved` (opens Wishlist / Compare / Profile hub) | Swipeable category pills, bottom-sheet Filters/Sort, floating `Compare (n)` pill above bottom nav |

### Why Mobile Uses a Restructured 5-Tab Bar (Not Shrunk Desktop Nav)
8 top-level links (`Home`, `Explore`, `AI Assistant`, `Virtual Try-On`, `Compare`, `Price Insights`, `Wishlist`, `Profile`) cannot fit at `44×44 px` touch targets on a `390px` screen. Mobile elevates the 4 highest-frequency entry points (`Home`, `Explore`, `AI Chat`, `Try-On`) and groups `Wishlist`, `Compare`, `Price Insights`, and `Profile` cleanly inside the `Saved / Hub` tab and contextual bottom sheets.
