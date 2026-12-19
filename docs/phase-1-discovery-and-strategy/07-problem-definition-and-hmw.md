# ShopSmart AI — Problem Definition, HMW & MVP Prioritization

---

## 1. Primary Problem Statement

Online shoppers in India spend disproportionate time researching products, translating opaque technical specifications, sifting through thousands of noisy reviews, and comparing fragmented seller prices. Fashion shoppers face an added visual gap—struggling to imagine how garments, colours, and silhouettes will look on them before purchasing, driving hesitation and high return rates.

**ShopSmart AI** reduces this cognitive and visual uncertainty through explainable AI recommendations, side-by-side product comparisons, structured review intelligence, transparent price tracking, and an interactive AI Virtual Try-On Studio.

---

## 2. Design Challenge

> **How can we unify deep analytical shopping intelligence (specs, reviews, cross-seller pricing) with an intimate, privacy-safe virtual fashion try-on experience inside one calm, minimalist, luxury-editorial web platform—without overwhelming users or pretending to be a direct checkout store?**

---

## 3. Synthesized User Needs & Pain Points

| Domain | Core User Pain Points | Core User Needs |
|---|---|---|
| **Discovery & Search** | Keyword search ignores budget/use-case nuance; sponsored clutter hides true fits. | Plain-English AI search with transparent, editable intent filters. |
| **Comparison** | Tab-switching across 4+ stores; raw spec sheets hide meaningful differences. | One 4-item workspace highlighting key differences + plain-English AI verdict. |
| **Review Trust** | Review overload, shipping noise, fear of manipulated ratings. | Aspect-structured AI summary with volume, recency, and honest scope limits. |
| **Price Fairness** | Inflated MRP discounts; no cross-seller visibility or historical truth. | Multi-seller comparison table, verified price chart, and target-price alerts. |
| **Fashion Look Uncertainty** | Studio models don't reflect buyer's height/skin tone/proportions; photo upload privacy fear. | Dual Try-On Studio (**Personal Photo** with delete control + **Custom AI Model**) + fit disclaimer. |

---

## 4. How Might We (HMW) Framework

### Primary HMW
> **How might we make online shopping more intelligent, personalized, and visually interactive so users can make confident purchasing decisions?**

### Focused Sub-HMW Questions
1. **HMW — AI Search:** How might we translate vague human goals (*"coding + college + light gaming under ₹60k"*) into transparent, adjustable criteria?
2. **HMW — Explainable AI:** How might we show *why* a product is recommended so shoppers trust the AI rather than suspecting hidden sponsorships?
3. **HMW — Comparison:** How might we surface the 3–4 decisive differences between competing products without forcing users to read 40 identical spec rows?
4. **HMW — Review Honesty:** How might we summarize thousands of reviews into actionable themes while remaining honest about data gaps and recency?
5. **HMW — Price Transparency:** How might we help shoppers tell a real bargain from an artificial MRP slash without fabricating missing price data?
6. **HMW — Virtual Try-On Privacy:** How might we make uploading a personal photograph feel safe, respectful, and reversible?
7. **HMW — Inclusive Representation:** How might we empower shoppers who prefer not to upload photos to visualize outfits on a representative custom AI model?
8. **HMW — Responsive Continuity:** How might we let users start discovering on mobile during a commute and finish deep comparison or try-on on desktop seamlessly?

---

## 5. Product, UX & Business Goals

| Goal Category | Objectives |
|---|---|
| **Product Goals** | 1. Compress shortlist-to-confidence time across electronics & fashion.<br>2. Integrate 10 cohesive features into one unified IA (no disconnected tools).<br>3. Deliver a realistic, responsive interactive prototype spanning all key journeys. |
| **UX Goals** | 1. Maintain calm editorial hierarchy using the 5-colour Burgundy/Wine/Ivory palette.<br>2. Achieve **WCAG 2.2 AA** contrast, keyboard accessibility, and clear error/empty states.<br>3. Ensure privacy consent and approximation disclaimers are unmistakable yet friction-light. |
| **Business Goals** | 1. Drive high-intent outbound seller clicks via earned trust rather than dark patterns.<br>2. Increase repeat visits via Saved Looks, Wishlist budgets, and Price Alerts.<br>3. Differentiate in India's crowded e-commerce market via combined AI intelligence + Virtual Try-On. |

---

## 6. MVP Prioritization (MoSCoW)

### Must Have (MVP / V1 Core)
- AI Smart Search with editable intent chips & Match Score methodology
- Explore & Category Browsing (Electronics + 11 Fashion categories) with Filter/Sort panels
- Product Details Page with normalized specs, external seller links, and `"TRY IT ON WITH AI"` CTA
- Product Comparison Dashboard (up to 4 items + Difference highlight + AI summary)
- AI Review Intelligence (themes, aspect bars, volume/recency, uncertainty disclaimer)
- Smart Price Insights (cross-seller table, verified history chart, target price alerts)
- AI Virtual Try-On Studio (both **Upload Personal Photo** + **Generate AI Model**, before/after slider, Save Look, privacy consent & deletion)
- AI Shopping Assistant (conversational copilot with session memory)
- User Dashboard (`Overview`, `Wishlist`, `Saved Comparisons`, `My Virtual Looks`, `Price Alerts`, `Notifications`, `Profile`, `Settings`)
- Complete System States (Loading, Empty, Error, Offline, Upload Failed, AI Generation Failed)

### Should Have (V1.1)
- Shareable public comparison & lookbook links (`WhatsApp` / URL copy)
- Multi-month automated price history accumulation across all Indian retailers
- Hindi (`hi-IN`) UI localization toggle

### Could Have (V2.0)
- Regional Indian languages (`ta-IN`, `te-IN`, `mr-IN`, `bn-IN`)
- Browser extension / mobile share-sheet price & review checker
- Bank/card offer + EMI net-effective price calculator

### Won't Have (Out of Scope for ShopSmart AI)
- Direct native cart/checkout/payment processing (violates merchant-transparency positioning)
- Deterministic "100% Fake Review Detector" labels (epistemically dishonest)
- Exact tailorable physical sizing guarantees from 2D try-on images
