# ShopSmart AI — Product Requirements Document (PRD)

**Version:** 2.0 (Phase 1 — Expanded with AI Virtual Try-On Studio & User Dashboard)  
**Target Platforms:** Desktop (`1440×1024`), Laptop (`1280×800`), Tablet (`768×1024`), Mobile (`390×844`)  
**Market & Currency:** India (`₹` INR, `en-IN` formatting, i18n-ready)

---

## 1. System Principles & Guardrails

1. **Merchant Transparency:** Clearly show external seller name, listed price, availability status, `Last Updated` timestamp, and outbound seller link.
2. **Epistemic Honesty (Reviews & Prices):**
   - AI review summaries display `Number of reviews analyzed`, recency window, and a disclaimer that summaries reflect available public review data and may be incomplete. Never claim deterministic fake-review detection.
   - Price history charts render only verified historical snapshots; newly tracked products state the tracking start date instead of fabricating curves.
3. **Virtual Try-On Honesty & Privacy:**
   - Visible disclaimer on Studio & Results: *"Virtual try-on provides a visual style approximation and does not guarantee exact garment sizing, physical fit, or fabric behaviour."*
   - Pre-upload privacy notice & explicit consent checkbox explaining why the photo is needed, how it is processed, retention rules, and 1-click deletion controls.

---

## 2. Core Feature Requirements (Features A–I)

### Feature A: AI Smart Search
- Natural-language parsing across electronics & fashion (e.g., *"Find me the best laptop under ₹60,000 for coding, college and light gaming"*, *"Festive burgundy kurta set under ₹3,000"*).
- Displays editable intent chips (`Category`, `Budget`, `Use Case`, `Must-Haves`), Match Score (`%`) with expandable methodology breakdown, pros/cons, budget compatibility tag, and zero-result constraint-relaxation suggestions.

### Feature B: Personalized Recommendations
- Driven by onboarding preferences, budget ceiling, saved categories, and session context.
- Every recommendation card includes a plain-English `"Why recommended"` rationale and quick feedback (`More like this` / `Not relevant`).

### Feature C: Product Comparison (Up to 4 Products)
- Persistent comparison tray (`0–4` items) with recoverable limit-reached modal when attempting a 5th item.
- Normalized specs (`Price`, `Brand`, `Ratings`, `Processor`, `RAM`, `Storage`, `Battery`, `Display`, `Performance`, `Warranty`, `Pros & Cons` — plus fashion equivalents like `Fabric`, `Fit`, `Care`, `Return Policy` when comparing apparel).
- `"Highlight Differences Only"` toggle + AI comparison summary verdict.

### Feature D: AI Review Intelligence
- Positive themes, negative themes/complaints, aspect scores (`Build Quality`, `Performance`, `Battery Life`, `Durability`, `Value for Money` — or `Fabric`, `Stitching`, `Sizing Accuracy`, `Comfort` for fashion), sentiment distribution bar, review volume, and recency breakdown + uncertainty disclaimer.

### Feature E: Smart Price Insights
- Current listed price across sellers (`Amazon`, `Flipkart`, `Myntra`, `Ajio`, `Croma`, brand store), price difference vs. lowest offer, verified historical chart (when available), target-price alert setup, and confirmation toast/dashboard sync.

### Feature F: Smart Wishlist
- Save electronics and fashion items into custom lists, track total budget (`₹`), jump to Compare or Virtual Try-On, and toggle price alerts.

### Feature G: AI Shopping Assistant
- Conversational copilot with session memory chips, budget controls, inline product cards, `"Why it fits"` explanations, follow-up prompt chips, and direct Compare / Try-On actions.

### Feature H: AI Virtual Try-On Studio (Major Product Pillar)
- **Route & Tagline:** `/virtual-try-on` — *"Try It Before You Buy It."*
- **Entry Points:**
  1. Dedicated `Virtual Try-On` navigation item → Virtual Try-On Landing Page (`"See How It Looks Before You Buy."`).
  2. Homepage promotional section (`"Your Style. Your Choice. Try Before You Buy."`) with licensed demo before/after comparison and CTAs (`Try It On Now`, `Explore Fashion`).
  3. Eligible fashion Product Detail Pages (`"Try It On with AI"` prominent CTA, passing `productId` directly into the Studio without requiring re-search).
- **Mode A — AI-Generated Model:**
  - Inclusive customization without assumptions about identity/body type: `Model Presentation`, `Skin Tone`, `Hairstyle`, `Hair Colour`, `General Appearance`, `Body Proportions`, `Height Range`, `Fashion Preferences`.
  - Generate model preview → user confirms before outfit generation.
- **Mode B — Upload Your Own Photo:**
  - Pre-upload Privacy & Consent card (purpose, processing explanation, no training without separate explicit consent, signed/private access, retention policy, and 1-click deletion controls).
  - Drag-and-drop / Browse (`JPG`, `JPEG`, `PNG`, `WebP`) + Mobile camera/gallery option.
  - Photo guidance checklist (`Full-body front-facing`, `Good lighting`, `Clear clothing outline`, `Unobstructed body visibility`, `Avoid group photos`, `Avoid heavy filters`).
  - Validation & editing: invalid file format/size/dimension errors, upload progress, upload failed recovery, image quality warning, preview with **crop, reposition, rotate**, replace/delete photo, and Confirm CTA.
- **Fashion Taxonomy & Eligibility:**
  - **Women:** `Dresses`, `Tops`, `Shirts`, `Jeans`, `Trousers`, `Skirts`, `Jackets`, `Kurtis`, `Sarees`, `Ethnic wear`, `Co-ord sets`.
  - **Men:** `Shirts`, `T-shirts`, `Jeans`, `Trousers`, `Jackets`, `Blazers`, `Traditional wear`.
  - **Accessories:** `Handbags`, `Shoes`, `Sunglasses`, `Watches`.
  - *Guardrail:* Only enable Virtual Try-On on categories supported by the connected AI provider; prevent mixing incompatible garment categories unless multi-garment mode is supported.
- **Studio Workspace & Results:**
  - **Desktop/Laptop:** Two-panel workspace — Left Panel (photo/model canvas + adjustment controls), Right Panel (categories, gallery, colour variants, size guide, selected outfit, `Generate Try-On`).
  - **Mobile (`390×844`):** Vertically stacked canvas + touch-friendly horizontal carousel + mobile comparison controls.
  - **Results View:** Original vs. Generated result, before/after comparison slider, zoom, full-screen view, `Regenerate`, `Change Product`, `Change Colour`, `Try Another Outfit` (multi-outfit exploration), `Save Look` (`My Looks`), `Download`, `Add to Wishlist`, `View Product Details`.
  - **Size, Fit & Visual Approximation Disclaimer:** Brand size guide + fit descriptions alongside an explicit notice that 2D AI visual try-on is a style approximation—not a body measurement or sizing guarantee.
- **Full-Stack Architecture & Explicit Demo Mode:**
  - **Database Tables:** `virtual_tryon_sessions` (`id`, `user_id`, `selected_product_id`, `model_type`, `status`, `created_at`), `virtual_tryon_images` (`id`, `session_id`, `original_image_path`, `generated_image_path`, `image_type`, `created_at`), `saved_looks` (`id`, `user_id`, `session_id`, `product_id`, `created_at`), `virtual_model_preferences` (`id`, `user_id`, `preferences`, `created_at`).
  - **API Endpoints:** `POST /api/virtual-tryon/upload`, `POST /api/virtual-tryon/generate-model`, `POST /api/virtual-tryon/generate`, `GET /api/virtual-tryon/status/[sessionId]`, `GET /api/virtual-tryon/history`, `POST /api/virtual-tryon/save-look`, `DELETE /api/virtual-tryon/[sessionId]`, `POST /api/virtual-tryon/delete-image`.
  - **Async Progress States:** `Uploading image` → `Preparing model` → `Processing garment` → `Generating preview` → `Completed` / `Failed`.
  - **Demo Mode Transparency:** If external AI image-generation provider credentials are not configured, clearly label the Studio as **Demo Mode** with pre-licensed sample outputs and a setup path for connecting a live provider—never pretending live AI synthesis occurred when unconfigured.

### Feature I: User Dashboard
- Left sidebar (desktop) / segmented tabs (mobile) covering:
  1. `Overview` (recent searches, active alerts, recent looks, saved comparisons summary)
  2. `Wishlist`
  3. `Saved Comparisons`
  4. `My Virtual Looks` (gallery of saved try-on results with open/try-another/delete controls)
  5. `Price Alerts` (active target prices, current status, pause/delete)
  6. `Notifications`
  7. `Profile` (shopping preferences, budget defaults, preferred categories)
  8. `Settings` (privacy & uploaded photo deletion controls, notification channels, language architecture readiness)

---

## 3. Accessibility & Technical UX Standards
- **WCAG 2.2 AA:** ≥ `4.5:1` text contrast (`#531B24` & `#6A2931` on `#F3ECE2`/`#E7D8C3` exceed `7.6:1`), ≥ `3:1` UI boundary/focus indicator contrast (`#531B24` focus rings, never relying on `#C6B7A2` alone for interactive focus), `44×44 px` minimum touch targets, keyboard navigation, and `aria-live` status updates.
