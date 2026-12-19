# ShopSmart AI — Low-Fidelity Grayscale Wireframes (Part 2: Screens 36–67)

> **Grayscale Wireframe Standard (Pre-Visual Design):** Neutral grayscale only (`#FFFFFF`, `#F2F2F2`, `#D4D4D4`, `#666666`, `#1A1A1A`). Covers **Section H: AI Virtual Try-On (36–52)**, **Section I: User Dashboard (53–60)**, and **Section J: System States (61–67)**.

---

## Section H: AI Virtual Try-On Studio (Screens 36–52)

### WF-36 · Virtual Try-On Landing Page (`/virtual-try-on`)
- **Purpose:** Introduce the Virtual Try-On Studio (*"See How It Looks Before You Buy."*) and route users cleanly into Personal Photo Upload or AI Model Generation.
- **Layout:**
```text
+-----------------------------------------------------------------------+
| [Header Nav]                             [Demo Mode Indicator if any] |
+-----------------------------------------------------------------------+
| [H1: See How It Looks Before You Buy.]                                |
| [Subtitle: Visualize outfits on your own photo or a custom AI model]  |
|                                                                       |
| +-------------------------------+   +-------------------------------+ |
| | OPTION 1: UPLOAD YOUR PHOTO   |   | OPTION 2: GENERATE AI MODEL   | |
| | [Wireframe Silhouette Icon]   |   | [Custom Model Avatar Icon]    | |
| | Full-body front photo         |   | Customize skin, hair, height  | |
| | Formats: JPG, JPEG, PNG, WebP |   | & proportions — no photo req. | |
| | [Privacy Lock Note & Consent] |   |                               | |
| | [Primary: Upload Photo ->]    |   | [Primary: Generate Model ->]  | |
| +-------------------------------+   +-------------------------------+ |
|                                                                       |
| [Notice: Visual approximation only — does not guarantee physical fit] |
+-----------------------------------------------------------------------+
```
- **Hierarchy:** 1° Headline & 2 Mode Cards → 2° Privacy & Format Summary → 3° Visual Approximation Disclaimer.
- **Navigation:** Main nav `Virtual Try-On`, or preloaded via fashion PDP `Try It On with AI`.
- **Primary Action:** Choose `Upload Photo` (→ WF-37/38) or `Generate Model` (→ WF-41). **Secondary:** `Explore Fashion Catalog` (→ WF-44).
- **Next Journey:** Mode Selection & Studio Setup.

### WF-37 · Choose Try-On Method (Inline Switcher / Modal when entering from PDP)
- **Purpose:** When arriving from a fashion PDP (`"Try It On with AI"`), show the pre-loaded garment badge at top and let the user pick Upload Photo, Reuse Saved Model, or Generate New Model.
- **Layout:** Top Selected Garment Strip (`[Thumb] Burgundy Silk Kurti · ₹2,499`) → 3 Radio Cards (`Use Saved Model/Photo`, `Upload New Photo`, `Generate AI Model`) → `[Continue to Studio]`.
- **Hierarchy:** 1° Pre-loaded garment context & Method cards → 2° Continue CTA.
- **Navigation:** Back to PDP (WF-18).
- **Primary Action:** `Continue` (→ WF-38 or WF-41). **Secondary:** `Change Product`.
- **Next Journey:** Photo Upload or Model Customization.

### WF-38 · Upload Personal Photo (Consent & Dropzone)
- **Purpose:** Collect explicit privacy consent and accept `JPG/JPEG/PNG/WebP` photo uploads (desktop drag-and-drop; mobile camera/gallery).
- **Layout:** Privacy Consent Box (`[Checkbox] I consent to AI try-on processing. Photos are private, never used for training, and deletable anytime. [Read Policy]`) → Drag-and-Drop Zone (`[Upload Icon] Drag photo here or [Browse Files] / [Use Camera on Mobile]`) → Right Column: Upload Instructions link + Progress bar slot.
- **Hierarchy:** 1° Privacy Consent + Dropzone → 2° Supported Formats (`JPG, PNG, WebP · Max 10MB`) → 3° Photo Tips.
- **Navigation:** Back to WF-36; links to WF-39 (Instructions).
- **Primary Action:** Select/Drop Photo (→ Progress → WF-40). **Secondary:** `Switch to AI Model instead` (→ WF-41).
- **Next Journey:** Image Preview & Crop (WF-40) or Error State (WF-66).

### WF-39 · Upload Instructions (Photo Guidelines Drawer/Panel)
- **Purpose:** Prevent poor generations upfront with clear visual Do/Don't photo examples.
- **Layout:** Split Checklist: **DO (`✓`)** (`Full-body front-facing pose`, `Even bright lighting`, `Clear clothing outline`, `Plain background`) vs. **AVOID (`✕`)** (`Group photos`, `Heavy filters`, `Seated/obstructed poses`, `Backlit silhouettes`) + `[Got It]`.
- **Hierarchy:** 1° Visual Do/Don't pairs → 2° Actionable checklist.
- **Navigation:** Inline beside WF-38 on desktop; expandable sheet on mobile.
- **Primary Action:** `Got It / Upload Photo` (→ WF-38). **Secondary:** `Use AI Model instead`.
- **Next Journey:** Upload Personal Photo (WF-38).

### WF-40 · Image Preview, Crop, Reposition & Rotate
- **Purpose:** Let users inspect, frame, rotate, replace, or delete their uploaded photo before running AI try-on.
- **Layout:** Large Grayscale Canvas (`9:16` crop frame overlay) + Top Warning Banner slot (`[If low-light/crop risk: Quality Warning + Proceed or Replace]`) → Toolbar (`[Crop] [Reposition] [Rotate 90°] [Replace Photo] [Delete Photo]`) → `[Primary: Confirm Photo & Choose Outfit ->]`.
- **Hierarchy:** 1° Framed Photo Preview & Confirm CTA → 2° Crop/Rotate/Replace controls → 3° Delete Photo.
- **Navigation:** Back to WF-38.
- **Primary Action:** `Confirm Photo` (→ WF-44/45 Studio). **Secondary:** `Replace Photo`, `Delete Photo` (→ WF-38).
- **Next Journey:** Studio Workspace (WF-44/45).

### WF-41 · Generate AI Model (Entry & Overview)
- **Purpose:** Offer a zero-photo privacy-preserving path to visualize clothing on a customized virtual fashion model.
- **Layout:** Left Preview Silhouette (`Updates live as options change`) + Right Form Panel (`Inclusive preset selector + Custom attribute controls`) + `[Primary: Generate Model Preview]`.
- **Hierarchy:** 1° Customization form & Generate CTA → 2° Live silhouette/preview area.
- **Navigation:** Back to WF-36; toggle to `Upload Photo` (WF-38).
- **Primary Action:** `Generate Model Preview` (→ WF-43). **Secondary:** `Reset to Defaults`.
- **Next Journey:** AI Model Preferences (WF-42) & Generated Model Preview (WF-43).

### WF-42 · AI Model Preferences (Inclusive Customization Controls)
- **Purpose:** Customize diverse, non-presumptive model attributes cleanly.
- **Layout:** Grouped Pill & Slider Controls:
  1. `Model Presentation` (Feminine / Masculine / Androgynous / Diverse Editorial)
  2. `Skin Tone` (6–8 neutral tonal swatches)
  3. `Hairstyle` & `Hair Colour`
  4. `General Appearance` (Editorial / Casual / Classic)
  5. `Body Proportions` (Petite / Athletic / Curvy / Broad / Tall-Slender)
  6. `Height Range` (`4'11"–5'2"`, `5'3"–5'6"`, `5'7"–5'10"`, `5'11"+`)
- **Hierarchy:** 1° Attribute pills & swatches → 2° Height & Proportion selectors.
- **Navigation:** Right panel of WF-41.
- **Primary Action:** `Generate Model` (→ WF-43). **Secondary:** `Save as Default Model`.
- **Next Journey:** Generated Model Preview (WF-43).

### WF-43 · Generated Model Preview & Confirmation
- **Purpose:** Allow users to inspect and approve the generated AI model before trying outfits.
- **Layout:** Centered `400×600` Model Preview Frame + Attribute Summary Pills (`5'4" · Curvy · Warm Tone`) → `[Primary: Confirm Model & Enter Studio ->]` + `[Secondary: Regenerate | Edit Preferences]`.
- **Hierarchy:** 1° Model Preview & Confirm CTA → 2° Edit/Regenerate controls.
- **Navigation:** Back to WF-42.
- **Primary Action:** `Confirm Model` (→ Studio WF-45). **Secondary:** `Edit Preferences` (→ WF-42).
- **Next Journey:** Fashion Category & Clothing Selection inside Studio.

### WF-44 · Fashion Category Selection (Inside Studio & Explore)
- **Purpose:** Filter outfits cleanly by AI-supported categories (`Women`, `Men`, `Accessories` where supported).
- **Layout:** `[Tabs: Women | Men | Accessories]` → Subcategory Pill Strip (`Dresses`, `Tops`, `Shirts`, `Jeans`, `Trousers`, `Skirts`, `Jackets`, `Kurtis`, `Sarees`, `Ethnic Wear`, `Co-ord Sets` | `T-shirts`, `Blazers`, `Traditional Wear`) + `[Unsupported category badge if AI cannot try-on e.g. Watches]`.
- **Hierarchy:** 1° Gender/Group tabs & Subcategory pills → 2° Eligibility notice.
- **Navigation:** Top of Studio Right Panel (and `/explore` Fashion).
- **Primary Action:** Filter gallery (→ WF-45). **Secondary:** Clear category.
- **Next Journey:** Clothing Product Gallery (WF-45).

### WF-45 · Clothing Product Gallery (2-Panel Studio Workspace)
- **Purpose:** Core interactive Virtual Try-On Studio (`/virtual-try-on`): Left Panel holds active Photo/Model, Right Panel lets users browse & select outfits.
- **Layout:**
```text
+-----------------------------------------------------------------------+
| STUDIO HEADER: [<- Exit]  ShopSmart Virtual Try-On   [Demo Mode Pill] |
+-----------------------------------+-----------------------------------+
| LEFT PANEL (Model / Photo Canvas) | RIGHT PANEL (Outfit Picker)       |
| +-------------------------------+ | [Search outfits...]               |
| |                               | | [Cat: Dresses | Kurtis | Tops...] |
| |   Confirmed User Photo or     | | +-------+ +-------+ +-------+     |
| |   AI Model Canvas Preview     | | |Item 1 | |Item 2*| |Item 3 |     |
| |                               | | |₹2,499 | |₹3,199 | |₹1,899 |     |
| +-------------------------------+ | +-------+ +-------+ +-------+     |
| [Replace] [Crop] [Switch Mode]    | [Selected Outfit + Colours + Size]|
+-----------------------------------+-----------------------------------+
| BOTTOM ACTION BAR: [Approx. Disclaimer]     [Primary: Generate Try-On]|
+-----------------------------------------------------------------------+
```
- **Hierarchy:** 1° Left Canvas + Right Selected Outfit + `Generate Try-On` CTA → 2° Category tabs & gallery → 3° Size info & disclaimer.
- **Navigation:** Top Studio bar; Mobile (`390px`) stacks Left Canvas above horizontal swipeable outfit cards.
- **Primary Action:** `Generate Try-On` (→ WF-47). **Secondary:** Switch colour, inspect size guide, replace model/photo.
- **Next Journey:** Selected Outfit Preview (WF-46) → AI Processing (WF-47).

### WF-46 · Selected Outfit Preview & Size/Fit Panel
- **Purpose:** Confirm selected garment details, colour variant, and brand size guide (explicitly distinguishing visual preview from physical sizing).
- **Layout:** Selected Garment Card (`Thumb`, `Brand`, `Title`, `Seller ₹ Price`) + `[Colour Swatches]` + `[Size Guide Table: XS–XXL measurements + Fit: Regular/Relaxed]` + `[Notice: "Visual preview ≠ exact body fit measurement"]`.
- **Hierarchy:** 1° Selected garment & colour → 2° Size guide & approximation notice.
- **Navigation:** Bottom of Studio Right Panel (WF-45).
- **Primary Action:** `Generate Try-On` (→ WF-47). **Secondary:** `View Full Product Page` (→ WF-18).
- **Next Journey:** AI Processing Screen (WF-47).

### WF-47 · AI Processing Screen (Async Progress States)
- **Purpose:** Provide reassuring, transparent step-by-step progress during AI try-on synthesis.
- **Layout:** Dimmed Studio Canvas with centered Skeleton/Pulse Overlay → `[Step Indicator: 1. Uploading image ✓ -> 2. Preparing model ✓ -> 3. Processing garment • -> 4. Generating preview]` → `[Estimated time note]` → `[Cancel Generation]`.
- **Hierarchy:** 1° Live multi-step progress → 2° Cancel action.
- **Navigation:** Automatic transition to WF-48 (Success) or WF-52 (Error).
- **Primary Action:** Wait for completion. **Secondary:** `Cancel`.
- **Next Journey:** Virtual Try-On Result (WF-48) or Error State (WF-52).

### WF-48 · Virtual Try-On Result
- **Purpose:** Display generated try-on image alongside controls to compare, save, download, or iterate on outfits.
- **Layout:** Left/Center Large Result Canvas (`Zoom +/-`, `Full-Screen`, `Side-by-Side / Slider toggle`) + Right Action & Info Panel (`Selected Product + ₹ Price`, `[Primary: Save Look]`, `[Try Another Outfit]`, `[Change Colour]`, `[Regenerate]`, `[Download]`, `[Add to Wishlist]`, `[View Product Details]`) + Bottom Approximation Disclaimer.
- **Hierarchy:** 1° Try-On Result Image + `Save Look` / `Try Another Outfit` → 2° Product Info & Wishlist/Download → 3° Disclaimer.
- **Navigation:** Back to Studio gallery; jump to `My Virtual Looks` (WF-50/56).
- **Primary Action:** `Save Look` (→ WF-50/56) or `Try Another Outfit` (→ WF-49). **Secondary:** `Download`, `Add to Wishlist`, `Regenerate`.
- **Next Journey:** Before/After Comparison (WF-49) or Saved Looks (WF-50).

### WF-49 · Before and After Comparison (Interactive Slider)
- **Purpose:** Enable precise visual comparison between the original photo/model and the AI-dressed result.
- **Layout:** Interactive Split Image Container with draggable vertical `[ < | > ]` divider (`Original` label left, `AI Try-On` label right) + `[Toggle: Slider | Side-by-Side]`.
- **Hierarchy:** 1° Interactive slider handle → 2° Mode toggle (Slider vs. Side-by-Side).
- **Navigation:** Embedded inside WF-48 and WF-51.
- **Primary Action:** Drag slider or tap toggle. **Secondary:** Enter Full-Screen (→ WF-51).
- **Next Journey:** Try Another Outfit (WF-50/45) or Save Look.

### WF-50 · Try Another Outfit (Multi-Outfit Tray)
- **Purpose:** Let users rapidly compare 3+ garments or colourways on the same confirmed model/photo without restarting.
- **Layout:** Bottom Horizontal Look Strip inside Studio (`[Look 1: Floral Dress] [Look 2: Burgundy Kurti (Active)] [+ Try 3rd Outfit]`) + quick colour swatch switcher.
- **Hierarchy:** 1° Session outfit strip → 2° Add/switch garment.
- **Navigation:** Bottom strip in WF-45 / WF-48.
- **Primary Action:** Click another outfit/colour to generate (`WF-47`). **Secondary:** Save favourite look.
- **Next Journey:** Saved Looks Gallery (WF-51 / WF-56).

### WF-51 · Full-Screen Try-On Preview
- **Purpose:** Distraction-free inspection of fabric pattern, colour, and overall silhouette at high resolution with zoom/pan.
- **Layout:** Full viewport overlay (`#1A1A1A`) → Centered high-res image / Before-After slider → Floating bottom pill (`[Zoom 100%/200%] [Before/After] [Save Look] [Download] [Close X]`).
- **Hierarchy:** 1° Full-screen image → 2° Floating controls.
- **Navigation:** `Esc` or `Close (X)` returns to WF-48.
- **Primary Action:** Inspect details / Save Look. **Secondary:** Close.
- **Next Journey:** Return to Result View (WF-48).

### WF-52 · Try-On Error State (Upload / AI Generation Failed)
- **Purpose:** Recover cleanly when photo upload fails or AI try-on generation encounters an error/timeout.
- **Layout:** Centered Error Card inside Studio Canvas: `[Warning Icon]` → `[H3: Could not generate try-on preview]` → `[Likely Cause: Obstructed pose, unsupported file, or AI service timeout]` → `[Primary: Retry Generation]` + `[Secondary: Upload Different Photo | Switch to AI Model | Contact/Setup Info if Demo Mode]`.
- **Hierarchy:** 1° Clear non-technical explanation & Retry CTA → 2° Alternative path (`AI Model` or `New Photo`).
- **Navigation:** Stays inside `/virtual-try-on` preserving selected outfit.
- **Primary Action:** `Retry` or `Upload Different Photo` (→ WF-38). **Secondary:** `Use AI Model` (→ WF-41).
- **Next Journey:** Recovered Studio Flow.

---

## Section I: User Dashboard (Screens 53–60)

### WF-53 · Dashboard Overview (`/dashboard`)
- **Purpose:** Unified personal hub summarizing shopping activity, saved comparisons, active price alerts, and recent virtual looks.
- **Layout:** Left Sidebar (`Overview`, `Wishlist`, `Saved Comparisons`, `My Virtual Looks`, `Price Alerts`, `Notifications`, `Profile`, `Settings`) + Main Area: `[4 KPI Cards: Wishlist Items, Active Alerts, Saved Comparisons, Saved Looks]` + `[Recent Price Drops]` + `[Recent Virtual Looks Strip]`.
- **Hierarchy:** 1° KPI Summary & Recent Drops/Looks → 2° Sidebar nav.
- **Navigation:** Sidebar (desktop) / Horizontal tab bar (mobile).
- **Primary Action:** Jump into any module (`Alerts`, `Looks`, `Wishlist`). **Secondary:** Edit preferences.
- **Next Journey:** Any Dashboard subpage (WF-54 to WF-60).

### WF-54 · Wishlist (`/wishlist` & `/dashboard/wishlist`)
- **Purpose:** Organize saved tech & fashion items across custom lists, monitor budget total (`₹`), and launch Compare or Try-On directly.
- **Layout:** Header (`My Wishlist (8 items)` + `[Create List]` + `[Filter: All | Tech | Fashion]`) → Multi-select action bar (`[Compare Selected (2–4)] [Total Est: ₹64,498]`) → Grid of Wishlist Cards (`Image`, `Price`, `Drop Badge`, `[Move List]`, `[Price Alert Toggle]`, `[Try It On (if fashion)]`, `[Remove]`).
- **Hierarchy:** 1° Saved product cards & Compare/Try-On actions → 2° List tabs & running INR total.
- **Navigation:** Main nav `Wishlist` + Dashboard sidebar.
- **Primary Action:** `Compare Selected` (→ WF-29) or `Try It On` (→ WF-45). **Secondary:** Toggle alert, Remove.
- **Next Journey:** Comparison Dashboard or Virtual Try-On Studio.

### WF-55 · Saved Comparisons (`/dashboard/comparisons`)
- **Purpose:** Reopen and share previously built 2–4 item comparison matrices.
- **Layout:** List of Saved Comparison Cards (`Title e.g. "College Laptops <₹60k"`, `Date Saved`, `3 Product Thumbnails`, `AI Verdict Snippet`, `[Open Comparison ->]`, `[Copy Share Link]`, `[Delete]`).
- **Hierarchy:** 1° Comparison title, thumbs & `Open` CTA → 2° Verdict snippet & date.
- **Navigation:** Dashboard sidebar `Saved Comparisons`.
- **Primary Action:** `Open Comparison` (→ WF-29). **Secondary:** `Share`, `Delete`.
- **Next Journey:** Comparison Dashboard (WF-29).

### WF-56 · My Virtual Looks (`/dashboard/looks`)
- **Purpose:** Private gallery of saved AI try-on results with full user control to inspect, re-style, download, or permanently delete original/generated images.
- **Layout:** Privacy Banner (`Your photos and looks are private — delete anytime`) → Filter (`All Looks | Personal Photo | AI Model`) → 3-Col Look Cards (`Before/After mini thumb`, `Garment Title & ₹ Price`, `Date`, `[View Full Result]`, `[Try Another Outfit]`, `[Download]`, `[Delete Look & Photo]`).
- **Hierarchy:** 1° Saved look visuals & `View` / `Delete` controls → 2° Garment info & date.
- **Navigation:** Dashboard sidebar `My Virtual Looks` or link from Try-On Result (WF-48).
- **Primary Action:** `View Result` (→ WF-48/51) or `Try Another Outfit` (→ WF-45). **Secondary:** `Download`, `Delete Look & Source Photo` (with confirmation dialog).
- **Next Journey:** Try-On Studio or Product Details.

### WF-57 · Price Alerts (`/dashboard/alerts`)
- **Purpose:** Track all active target-price watches across sellers with pause, edit target, or delete actions.
- **Layout:** Tabs (`Active Alerts | Triggered Drops`) → Alert Rows (`Product Thumb`, `Current Best ₹ @ Seller`, `Target ₹ Input/Badge`, `Status: "₹3,000 away" or "Target Met!"`, `[Edit]`, `[Pause Toggle]`, `[Delete]`).
- **Hierarchy:** 1° Target vs. Current Price & Triggered badge → 2° Edit/Delete controls.
- **Navigation:** Dashboard sidebar `Price Alerts`.
- **Primary Action:** `View Triggered Deal` (→ WF-18/34) or `Edit Target`. **Secondary:** `Pause`, `Delete`.
- **Next Journey:** Seller Price Comparison (WF-34).

### WF-58 · Notifications (`/dashboard/notifications`)
- **Purpose:** Centralized feed for price-drop alerts, try-on job completion, and comparison updates.
- **Layout:** Header (`Notifications` + `[Mark all as read]`) → Chronological Feed (`Unread dot`, `Icon`, `Message e.g. "Price dropped to ₹54,490 on Amazon"`, `Timestamp`, `[Open ->]`).
- **Hierarchy:** 1° Unread alerts & timestamp → 2° Action link.
- **Navigation:** Header bell dropdown & Dashboard sidebar.
- **Primary Action:** Click notification (→ linked PDP/Alert/Look). **Secondary:** `Mark all read`.
- **Next Journey:** Price Insights or My Virtual Looks.

### WF-59 · User Profile (`/dashboard/profile`)
- **Purpose:** Manage user identity, default budget ceiling, and shopping/try-on preferences.
- **Layout:** Profile Header (`Avatar`, `Name`, `Email`, `Edit`) + Editable Preference Cards (`Preferred Budget Band`, `Priority Weights`, `Preferred Categories`, `Saved AI Model Preferences`).
- **Hierarchy:** 1° Editable shopping & model preferences → 2° Account info.
- **Navigation:** Dashboard sidebar `Profile`.
- **Primary Action:** `Save Preferences`. **Secondary:** `Reset AI Model Defaults`.
- **Next Journey:** Personalized Homepage/Recommendations.

### WF-60 · Settings (`/dashboard/settings`)
- **Purpose:** Control privacy retention policies, bulk photo deletion, notification channels, and language readiness.
- **Layout:** Grouped Settings Cards:
  - `Photo Privacy & Data Control` (`Auto-delete temporary uploads after 24h toggle`, `[Delete All Uploaded Photos Now]`)
  - `Notifications` (`In-App`, `Email Price Drops`, `Try-On Ready`)
  - `Language & Region` (`Currency: INR ₹ (Fixed)`, `Language: English (Hindi coming soon)`)
  - `Account Actions` (`Sign Out`, `Delete Account`)
- **Hierarchy:** 1° Photo Privacy & Deletion Controls → 2° Notifications & Language → 3° Account Actions.
- **Navigation:** Dashboard sidebar `Settings`.
- **Primary Action:** Toggle setting or `Delete All Uploaded Photos`. **Secondary:** `Sign Out`.
- **Next Journey:** Privacy confirmation modal (WF-64).

---

## Section J: System States (Screens 61–67)

### WF-61 · Global Loading State
- **Purpose:** Prevent jarring blank screens during page transitions or API fetches.
- **Layout:** Matching wireframe skeleton placeholders (header static, cards pulsed grayscale bars) + subtle screen-reader `aria-live` text (`"Loading ShopSmart AI..."`).
- **Hierarchy:** 1° Layout-matched skeletons → 2° Status label.
- **Navigation:** Header remains responsive.
- **Primary/Secondary:** Cancel/navigate away anytime.

### WF-62 · Generic Empty State
- **Purpose:** Turn zero-item views (`Empty Wishlist`, `No Saved Comparisons`, `No Virtual Looks Yet`) into clear onboarding nudges.
- **Layout:** Centered `420px` block: `[Minimal Grayscale Illustration]` → `[H3: No saved looks yet]` → `[1-line helper]` → `[Primary CTA: Try Virtual Studio]` + `[Secondary: Explore Fashion]`.
- **Hierarchy:** 1° Clear message & Primary CTA → 2° Visual icon.
- **Navigation:** Direct forward CTA.

### WF-63 · Generic Error State
- **Purpose:** Recover cleanly from unexpected server/API failures without dead ends.
- **Layout:** Centered Card: `[Alert Icon]` → `[H3: Something went wrong loading this view]` → `[Calm explanation]` → `[Primary: Try Again]` + `[Secondary: Go to Homepage]`.
- **Hierarchy:** 1° Retry CTA → 2° Clear message & Home escape.
- **Navigation:** `Try Again` or `Homepage`.

### WF-64 · Offline / No Internet Connection
- **Purpose:** Inform the user when connectivity drops and prevent silent form/upload loss.
- **Layout:** Sticky top warning strip (`"You appear to be offline — cached pages remain viewable, live seller prices paused. [Retry]"`) + disabled live-submit buttons with clear tooltip.
- **Hierarchy:** 1° Persistent offline banner + Retry → 2° Preserved local input state.
- **Navigation:** Reconnect auto-dismisses banner.

### WF-65 · Success Confirmation (Toast & Modal)
- **Purpose:** Confirm high-value actions (`Product Saved`, `Price Alert Set`, `Look Saved to My Virtual Looks`, `Photos Deleted`).
- **Layout:** Bottom-right Toast (`[Checkmark] "Price alert set for ₹54,999"` + `[View in Alerts ->]` + `[X]`) or centered confirmation modal for destructive/privacy actions.
- **Hierarchy:** 1° Action confirmation → 2° Deep-link shortcut.

### WF-66 · Comparison Limit Reached (4/4) & Upload Failed
- **Purpose:** Handle two critical guardrails cleanly: (a) attempting to add a 5th product to Compare, and (b) failed photo upload.
- **Layout:**
  - *Compare Limit Modal:* `"Comparison limit reached (4/4)"` → lists current 4 items with `[Replace]` buttons + `[Open Comparison Now]`.
  - *Upload Failed State:* `"Upload failed — check file format (JPG/PNG/WebP ≤ 10MB) or connection"` → `[Choose Another File]` + `[Switch to AI Model]`.
- **Hierarchy:** 1° Clear limit/reason → 2° 1-click replacement or retry.

### WF-67 · AI Generation Failed State
- **Purpose:** Recover gracefully when Virtual Try-On or AI Assistant synthesis fails or times out without pretending a result was created.
- **Layout:** Inside Studio / Chat: `[Error Banner: "AI preview couldn't be generated right now."]` → `[If Demo/Unconfigured: "Demo Mode active — external AI provider not connected"]` → `[Primary: Retry]` + `[Secondary: Adjust Photo | Try Different Outfit | View Product Details]`.
- **Hierarchy:** 1° Honest status + Retry → 2° Safe fallback actions.
