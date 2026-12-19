# ShopSmart AI — Official Brand Design System (Phase 3)

## 1. Official Five-Colour Palette & Tokens

| Token Name | Hex | CSS Variable | Application |
|---|---|---|---|
| `brand-burgundy` | `#531B24` | `--color-primary` | Primary CTA buttons, H1–H3 headings, active tabs, focus rings |
| `brand-wine` | `#6A2931` | `--color-secondary` | Body copy, hover/active states on primary buttons, sub-labels |
| `brand-taupe` | `#C6B7A2` | `--color-border` | Card borders, table hairlines, subtle dividers (decorative only) |
| `brand-beige` | `#E7D8C3` | `--color-surface-secondary` | Secondary bands, input backgrounds, table headers, selected comparison cells |
| `brand-ivory` | `#F3ECE2` | `--color-bg` | Main application background, card backgrounds, text on `#531B24`/`#6A2931` |

### Sparingly Used Accessible Semantic Tokens
- `semantic-success`: `#1E5E3A` (`6.59:1` on `#F3ECE2`) — Within budget, price drop, saved confirmation
- `semantic-warning`: `#8A4B08` (`5.79:1` on `#F3ECE2`) — Stretch budget, low stock, image quality caution
- `semantic-error`: `#9E1C28` (`6.76:1` on `#F3ECE2`) — Validation errors, upload failed, offline state

## 2. Typography Scale (`Inter` + `tabular-nums` for `₹`)
- **Display:** `44px / 52px` (`-0.03em`, Weight `600`)
- **H1:** `34px / 42px` (`-0.025em`, Weight `600`)
- **H2:** `24px / 32px` (`-0.02em`, Weight `600`)
- **H3:** `18px / 26px` (`-0.01em`, Weight `600`)
- **Body Large:** `16px / 26px` (Weight `400`)
- **Body Base:** `15px / 24px` (Weight `400`)
- **Caption / Meta:** `12px / 18px` (`+0.02em`, Weight `500`)
- **Button:** `14px / 20px` (Weight `600`)

## 3. Spacing, Grid, Radius & Elevation
- **Spacing Scale:** `4px`, `8px`, `12px`, `16px`, `24px`, `32px`, `48px`, `64px`
- **Responsive Grids:**
  - Desktop (`1440px`, max container `1280px`): 12-column grid, `24px` gutter
  - Laptop (`1280px`): 12-column grid, `24px` gutter
  - Tablet (`768px`): 8-column grid, `20px` gutter
  - Mobile (`390px`): 4-column grid, `16px` gutter
- **Radii:** `6px` (`sm` badges/chips), `10px` (`md` inputs/buttons), `16px` (`lg` cards), `24px` (`xl` studio panels), `9999px` (`pill`)
- **Shadows (Warm Burgundy-tinted):**
  - `shadow-sm`: `0 1px 3px rgba(83, 27, 36, 0.06)`
  - `shadow-md`: `0 8px 24px -4px rgba(83, 27, 36, 0.08)`
  - `shadow-lg`: `0 16px 40px -8px rgba(83, 27, 36, 0.12)`

## 4. Component Inventory & 8 Interaction States
Every core component (`Button`, `Input`, `SearchBar`, `Dropdown`, `ProductCard`, `FashionCard`, `ComparisonCard`, `NavigationBar`, `Sidebar`, `FilterChip`, `Tab`, `Badge`, `Modal`, `Tooltip`, `Toast`, `PriceChart`, `ReviewSummaryCard`, `AIChatBubble`, `SpecRow`, `UploadCard`, `BeforeAfterSlider`, `AIProgressStepper`, `ModelCustomizer`) implements consistent states:
`Default` · `Hover` · `Active` · `Focus (2px #531B24 ring)` · `Disabled` · `Loading` · `Error` · `Success`.
