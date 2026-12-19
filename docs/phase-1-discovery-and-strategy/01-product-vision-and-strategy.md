# ShopSmart AI — Product Vision & Strategy (Phase 1)

> **Epistemic Status**: This document defines the foundational product strategy, assumptions, and proposed metrics for **ShopSmart AI**. All market/user claims are explicitly tagged as **[Hypothesis]**, **[Secondary Observation]**, or **[Proposed Metric — Unvalidated]**; no primary user interviews or live telemetry have been fabricated.

---

## 1. Product Vision & Positioning

- **Product Name:** ShopSmart AI
- **Tagline:** *Shop Smarter. Compare Better. Buy Confidently.*
- **Product Type:** AI-powered shopping assistant and virtual fashion try-on platform.
- **Target Market:** India (INR `₹`, `en-IN` formatting e.g. `₹59,990` / `₹1,24,999`, Indian e-commerce & fashion sizing ecosystem).
- **Platforms:**
  - Desktop (`1440 × 1024`)
  - Laptop (`1280 × 800`)
  - Tablet (`768 × 1024`)
  - Mobile (`390 × 844`)
- **Language Architecture:** English at MVP launch, architected for future Hindi (`hi-IN`) and regional Indian language support via externalized `i18n` keys and text-expansion-tolerant layouts.

### Core Mission
Eliminate online shopping decision fatigue across both **considered electronics/lifestyle purchases** and **fashion apparel** by combining conversational AI discovery, normalized comparisons, structured review intelligence, transparent price tracking, and an interactive **AI Virtual Try-On Studio**.

### Radical Transparency & Ethics Principles (Non-Negotiable)
1. **No Fake Storefront Pretense:** ShopSmart AI is a discovery, comparison, price-intelligence, and virtual try-on platform—not a direct checkout merchant. Seller names, listed prices, availability timestamps, and external purchase links are always explicit.
2. **Ranking Integrity:** AI Match Scores and recommendations are never silently boosted by affiliate commission rates.
3. **Virtual Try-On Honesty:** Virtual try-on is explicitly framed as a **visual style approximation**—never claiming to guarantee exact physical garment fit, fabric drape, or tailoring accuracy.
4. **Photo Privacy First:** Personal photo uploads require explicit pre-upload consent, clear explanation of processing, and immediate user-controlled deletion of uploaded photos and saved looks.

---

## 2. Ten Core Product Capabilities

1. **AI Shopping Assistant** — Multi-turn conversational copilot remembering budget, use-case, and style preferences within the session.
2. **Smart Product Search** — Natural-language intent parsing (`"best laptop under ₹60,000 for coding and light gaming"` or `"burgundy festive kurti under ₹2,500"`) with editable filter chips and transparent Match Score methodology.
3. **Personalized Recommendations** — Profile- and preference-driven suggestions paired with explicit *"Why recommended"* rationales.
4. **Product Comparison** — Side-by-side comparison of up to 4 products with difference highlighting and an AI trade-off summary.
5. **AI Review Intelligence** — Aspect-level review synthesis (Build, Performance, Battery, Durability, Value / Fit & Fabric for fashion), sentiment bars, volume/recency context, and uncertainty disclaimers.
6. **Price Tracking** — Cross-seller price comparison (`Amazon`, `Flipkart`, `Myntra`, `Ajio`, `Croma`, brand stores), verified price history (never fabricated when unavailable), and target-price alerts.
7. **Wishlist** — Multi-list shortlisting, budget tracking, and 1-click jump from Wishlist into Compare or Virtual Try-On.
8. **AI Virtual Try-On Studio** — Dual-mode fashion visualization (**Upload Your Photo** OR **Generate AI Model**) across 11 fashion categories (`Dresses`, `Tops`, `Shirts`, `Jeans`, `Trousers`, `Jackets`, `Kurtis`, `Sarees`, `Ethnic Wear`, `Co-ord Sets`, `Men's Clothing`), complete with before/after slider, zoom, full-screen preview, and Saved Looks.
9. **User Dashboard** — Unified personal workspace: `Overview`, `Wishlist`, `Saved Comparisons`, `My Virtual Looks`, `Price Alerts`, `Notifications`, `Profile`, and `Settings`.
10. **Responsive Shopping Experience** — Purpose-built adaptations across Desktop, Laptop, Tablet, and Mobile (touch-friendly upload, stacked try-on panels, horizontal product carousels, simplified mobile nav).

---

## 3. Business Model & Trust Architecture

> **[Assumption — Requires Market Validation]**

- **Primary Revenue:** Transparent affiliate/referral commissions on outbound seller clicks across electronics and fashion partners.
- **Trust Firewall:** Commission rates never alter AI Match Scores or seller sorting; non-affiliate sellers remain visible when they offer the lowest verified price.
- **Future Expansion:** Optional Pro tier (instant WhatsApp/SMS price-drop alerts, expanded Saved Looks cloud vault) and anonymized category trend insights.

---

## 4. Proposed Success Metrics (Unvalidated KPIs)

> **[Proposed KPIs — Not Measured Outcomes]**

| Pillar | Proposed Metric | Target Signal |
|---|---|---|
| **Discovery** | Search-to-Product-View Conversion | First-page relevance of AI Smart Search |
| **Comparison** | Comparison Completion Rate | % of multi-item sessions reaching AI summary |
| **Virtual Try-On** | Try-On Completion & Save Look Rate | Completion across Upload Photo vs. Generate AI Model flows |
| **Trust & Retention** | Price Alert Activation & 30-Day Repeat Usage | Ongoing reliance on ShopSmart AI before purchases |
| **AI Quality** | Recommendation Usefulness Rating | Explicit user feedback on AI Match explanations |
