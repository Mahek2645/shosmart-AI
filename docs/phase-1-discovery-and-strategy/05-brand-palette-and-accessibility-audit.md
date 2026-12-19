# ShopSmart AI — Official Brand Palette & WCAG 2.2 AA Audit

> **Mandatory Palette Rule:** The ShopSmart AI interface uses the five-colour Official Brand Palette exclusively for surfaces, typography, borders, and primary interactions. Semantic colours (success, warning, error) are used *sparingly* for status feedback while maintaining WCAG 2.2 AA contrast.

---

## 1. Official Five-Colour Brand Palette

| Token Role | Brand Colour Name | Hex | Primary Usage Rules |
|---|---|---|---|
| **Primary Accent / Headings / CTA** | **Primary Burgundy** | `#531B24` | Primary CTA buttons, H1–H3 headings, active navigation pills, high-emphasis icons, focus rings. |
| **Secondary Accent / Body / Hover** | **Deep Wine** | `#6A2931` | Body copy, hover/active states on Primary Burgundy buttons, secondary headings, sub-labels. |
| **Structural Dividers** | **Warm Taupe** | `#C6B7A2` | Card hairlines, table row dividers, subtle input outlines (resting state), muted decorative accents. |
| **Secondary Surfaces** | **Soft Beige** | `#E7D8C3` | Secondary section bands, input backgrounds, table header fills, comparison highlight cells, inactive chips. |
| **Canvas & Cards** | **Warm Ivory** | `#F3ECE2` | Main application background, primary card surfaces, modal surfaces, inverted text on `#531B24` / `#6A2931`. |

---

## 2. Verified WCAG 2.2 Contrast Matrix

All contrast ratios below were mathematically verified against W3C relative luminance formulas (`(L1 + 0.05) / (L2 + 0.05)`):

| Foreground / Element | Background | Contrast Ratio | WCAG 2.2 Status | Design Rule |
|---|---|---|---|---|
| **Primary Burgundy (`#531B24`)** | **Warm Ivory (`#F3ECE2`)** | **11.55 : 1** | **AAA Pass** | Ideal for headings, primary links, and high-emphasis data. |
| **Primary Burgundy (`#531B24`)** | **Soft Beige (`#E7D8C3`)** | **9.68 : 1** | **AAA Pass** | Ideal for input labels, active tabs, and secondary section titles. |
| **Primary Burgundy (`#531B24`)** | **Warm Taupe (`#C6B7A2`)** | **6.90 : 1** | **AA Pass (Near AAA)** | Safe for badges/tags using `#C6B7A2` pill fills with `#531B24` text. |
| **Deep Wine (`#6A2931`)** | **Warm Ivory (`#F3ECE2`)** | **9.07 : 1** | **AAA Pass** | Ideal for long-form body text, descriptions, and review summaries. |
| **Deep Wine (`#6A2931`)** | **Soft Beige (`#E7D8C3`)** | **7.60 : 1** | **AAA Pass** | Safe for input text, placeholder labels, and secondary card copy. |
| **Deep Wine (`#6A2931`)** | **Warm Taupe (`#C6B7A2`)** | **5.42 : 1** | **AA Pass** | Safe for normal text on taupe badges if needed. |
| **Warm Ivory (`#F3ECE2`)** | **Primary Burgundy (`#531B24`)** | **11.55 : 1** | **AAA Pass** | Mandatory text/icon colour on primary CTA buttons & dark banners. |
| **Soft Beige (`#E7D8C3`)** | **Primary Burgundy (`#531B24`)** | **9.68 : 1** | **AAA Pass** | Safe for subtle secondary text on dark burgundy headers. |
| **Warm Ivory (`#F3ECE2`)** | **Deep Wine (`#6A2931`)** | **9.07 : 1** | **AAA Pass** | Mandatory text colour on hover/active button states. |

### Critical Accessibility Guardrails (Non-Compliant Pairs — Forbidden)
1. **Never use Warm Taupe (`#C6B7A2`) for text on Warm Ivory (`#F3ECE2`) or Soft Beige (`#E7D8C3`):**
   - Contrast is `1.67 : 1` and `1.40 : 1` respectively (fails WCAG AA `4.5:1`).
   - *Fix:* Use Deep Wine (`#6A2931`) at 80–100% opacity or Primary Burgundy (`#531B24`) for all readable text, timestamps, and metadata.
2. **Never place Primary Burgundy (`#531B24`) and Deep Wine (`#6A2931`) directly as foreground/background text:**
   - Contrast is `1.27 : 1`. Always pair dark wine/burgundy text with `#F3ECE2` or `#E7D8C3`.
3. **WCAG 2.2 SC 1.4.11 (Non-Text Contrast ≥ 3:1) for Borders & Focus Rings:**
   - Warm Taupe (`#C6B7A2`) against Warm Ivory (`#F3ECE2`) has `1.67 : 1` contrast—great for *decorative dividers and card hairlines*, **insufficient** as the sole indicator of an interactive input boundary or focus ring.
   - *Fix:* Interactive inputs on Soft Beige (`#E7D8C3`) / Warm Ivory (`#F3ECE2`) use a `1.5px` border in `#6A2931` (or `#531B24` on hover/focus) or an explicit `2px` `#531B24` focus ring with `2px` `#F3ECE2` offset (`11.55 : 1` contrast!).
4. **Card Elevation Hierarchy Without Stark White:**
   - Since both main canvas and card backgrounds use `#F3ECE2` (with `#E7D8C3` for secondary sections), cards gain clear spatial separation via `1px solid #C6B7A2` borders, generous spacing, subtle warm shadow (`rgba(83, 27, 36, 0.06)`), and intentional `#E7D8C3` section alternating bands.

---

## 3. Sparingly Applied Semantic Tokens (WCAG AA Verified on `#F3ECE2` / `#E7D8C3`)

Only used for explicit state feedback (budget fit, price drops, stock warnings, form errors) and always paired with an icon + text label (never colour alone):

| Semantic Role | Suggested Hex (Warm-Harmonized) | Contrast vs `#F3ECE2` | Contrast vs `#E7D8C3` | Usage |
|---|---|---|---|---|
| **Success (Positive / Within Budget / Price Drop)** | `#1E5E3A` (Deep Forest Green) | `6.59 : 1` (AA Pass) | `5.52 : 1` (AA Pass) | `Within Budget`, `Lowest Tracked Price`, `Saved to Wishlist` |
| **Warning (Stretch / Caution / Low Stock)** | `#8A4B08` (Deep Amber Ochre) | `5.79 : 1` (AA Pass) | `4.86 : 1` (AA Pass) | `₹2,000 Over Budget`, `Limited Stock`, `Mixed Durability Feedback` |
| **Error (Validation / Out of Stock / Offline)** | `#9E1C28` (Crimson Alert) | `6.76 : 1` (AA Pass) | `5.66 : 1` (AA Pass) | Form validation errors, `Out of Stock`, `No Internet Connection` |
