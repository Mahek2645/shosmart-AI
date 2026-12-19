# ShopSmart AI — Low-Fidelity Grayscale Wireframes (Part 1: Screens 1–35)

> **Grayscale Wireframe Standard (Pre-Visual Design):** Uses neutral grayscale tokens only (`#FFFFFF` canvas, `#F2F2F2` secondary surfaces, `#D4D4D4` placeholders/borders, `#666666` secondary labels, `#1A1A1A` primary text/CTAs). **Zero brand colours applied at this stage.**

---

## Section A: Onboarding (Screens 1–6)

### WF-01 · Welcome Screen
- **Purpose:** Introduce ShopSmart AI's value proposition (AI smart discovery, transparent comparisons, review/price intelligence, and Virtual Try-On) without forcing immediate sign-up.
- **Layout:**
```text
+-----------------------------------------------------------------------+
| [Logo: ShopSmart AI]                                  [Skip / Browse] |
+-----------------------------------------------------------------------+
|                                                                       |
|  [ H1: Shop Smarter. Compare Better. Buy Confidently. ]               |
|  [ Subtitle: AI discovery, honest reviews & virtual try-on for India ]|
|                                                                       |
|  +-------------------+  +-------------------+  +-------------------+  |
|  | [Icon Placeholder]|  | [Icon Placeholder]|  | [Icon Placeholder]|  |
|  | AI Smart Search   |  | Compare & Reviews |  | Virtual Try-On    |  |
|  +-------------------+  +-------------------+  +-------------------+  |
|                                                                       |
|           [ Primary CTA: Get Started ]   [ Log In ]                   |
+-----------------------------------------------------------------------+
```
- **Hierarchy:** 1° Headline & Value Props → 2° Get Started CTA → 3° Skip/Login.
- **Navigation:** Top-right `Skip to Home`; bottom auth links.
- **Primary Action:** `Get Started` (→ WF-02). **Secondary:** `Log In` (→ WF-03), `Skip / Browse` (→ WF-07).
- **Next Journey:** Onboarding account/preferences or direct guest discovery.

### WF-02 · Sign-Up Screen
- **Purpose:** Create a ShopSmart AI account to unlock saved wishlists, price alerts, and private `My Virtual Looks`.
- **Layout:** Centered `440px` grayscale card: `[Logo]` → `[H2: Create Account]` → `[Full Name Input]` → `[Email Input]` → `[Password Input + Show/Hide]` → `[Consent Checkbox]` → `[Primary: Create Account]` → `[Divider: or]` → `[Continue with Google]` → `[Link: Already have an account? Log In]`.
- **Hierarchy:** 1° Form fields & Create CTA → 2° Social auth → 3° Login link.
- **Navigation:** Back arrow to WF-01; link to WF-03.
- **Primary Action:** `Create Account` (→ WF-04). **Secondary:** `Continue with Google`, `Log In`.
- **Next Journey:** Shopping Preferences (WF-04).

### WF-03 · Login Screen
- **Purpose:** Authenticate returning users and sync Wishlist, Alerts, and Saved Looks.
- **Layout:** Centered `440px` card: `[H2: Welcome Back]` → `[Email Input]` → `[Password Input]` → `[Forgot Password? link]` → `[Primary: Log In]` → `[Continue with Google]` → `[Link: New here? Sign Up]`.
- **Hierarchy:** 1° Credentials & Log In → 2° Recovery link → 3° Sign Up redirect.
- **Navigation:** Back arrow to WF-01; switch to WF-02.
- **Primary Action:** `Log In` (→ WF-07 or WF-53). **Secondary:** `Forgot Password`, `Sign Up`.
- **Next Journey:** Main Homepage or Dashboard Overview.

### WF-04 · Shopping Preferences
- **Purpose:** Capture primary shopping priorities (`Best Value`, `Lowest Price`, `Top Durability`, `Fast Recommendations`, `Virtual Try-On Styling`) for transparent AI weighting.
- **Layout:** Top progress bar (`Step 1 of 3`) → `[H2: How do you prefer to shop?]` → `[2x3 Selectable Priority Tiles with Checkbox]` → `[Footer Bar: Back | Skip | Next: Budget ->]`.
- **Hierarchy:** 1° Priority tiles → 2° Progress bar → 3° Skip option.
- **Navigation:** Step indicator (`1/3`), `Back`, `Skip for now`.
- **Primary Action:** `Next` (→ WF-05). **Secondary:** `Skip` (→ WF-07).
- **Next Journey:** Budget Selection (WF-05).

### WF-05 · Budget Selection
- **Purpose:** Establish typical INR (`₹`) spending comfort bands for personalized recommendations.
- **Layout:** Progress (`Step 2 of 3`) → `[H2: Typical Budget Comfort (INR)]` → `[Quick Pills: Under ₹3,000 | ₹3k–₹15k | ₹15k–₹50k | ₹50k+]` → `[Min ₹ / Max ₹ Range Slider]` → `[Back | Next: Categories ->]`.
- **Hierarchy:** 1° Quick INR preset pills & slider → 2° Step indicator → 3° Back/Skip.
- **Navigation:** Step indicator (`2/3`), `Back` (→ WF-04).
- **Primary Action:** `Next` (→ WF-06). **Secondary:** `Set Later`.
- **Next Journey:** Category Preferences (WF-06).

### WF-06 · Category Preferences
- **Purpose:** Select electronics & fashion categories to tailor Homepage recommendations.
- **Layout:** Progress (`Step 3 of 3`) → `[H2: What do you shop for most?]` → `[Group 1: Tech — Laptops, Audio, Mobiles, Accessories]` + `[Group 2: Fashion — Women's, Men's, Ethnic, Western]` → `[Primary: Finish & Personalize Feed]`.
- **Hierarchy:** 1° Multi-select category chips → 2° Finish CTA → 3° Back.
- **Navigation:** Step indicator (`3/3`), `Back` (→ WF-05).
- **Primary Action:** `Finish & Personalize Feed` (→ WF-07). **Secondary:** `Select All / Clear`.
- **Next Journey:** Desktop/Mobile Homepage (WF-07 / WF-08).

---

## Section B: Homepage (Screens 7–12)

### WF-07 · Desktop Homepage (`1440 × 1024`)
- **Purpose:** Calm editorial entry uniting AI Smart Search, Category Discovery, Recommendations, and the Virtual Try-On Studio.
- **Layout:**
```text
+-----------------------------------------------------------------------+
| [Logo]  Home | Explore | AI Assistant | Try-On | Compare | Price | [U]|
+-----------------------------------------------------------------------+
| HERO (Centered Editorial Band)                                        |
|   [H1: Shop Smarter. Compare Better. Buy Confidently.]                |
|   [ Wide AI Search Bar: "Best laptop under ₹60,000 for coding..."   ] |
|   [Prompt Chips: Laptop <₹60k] [Travel ANC <₹3k] [Festive Kurti <₹2k] |
+-----------------------------------------------------------------------+
| POPULAR CATEGORIES (8 Tiles: Tech + Fashion Grid)                     |
+-----------------------------------------------------------------------+
| VIRTUAL TRY-ON PROMO BANNER (2-Col Grayscale Split)                   |
|   Left: "Your Style. Your Choice. Try Before You Buy."                |
|         [Try It On Now]  [Explore Fashion]                            |
|   Right: [Before Photo Placeholder] <--> [After Try-On Placeholder]   |
+-----------------------------------------------------------------------+
| PERSONALIZED FOR YOU (4 Product Cards w/ Match % + "Why" Pill)        |
+-----------------------------------------------------------------------+
| TRENDING PRODUCTS (4-Col Grid) + AI ASSISTANT CTA STRIP               |
+-----------------------------------------------------------------------+
| FOOTER (Links · Transparency Policy · Language Selector: EN / HI soon)|
+-----------------------------------------------------------------------+
```
- **Hierarchy:** 1° Hero + AI Search Bar → 2° Categories & Virtual Try-On Banner → 3° Personalized Picks & Trending → 4° Footer.
- **Navigation:** Sticky top nav (`Home`, `Explore`, `AI Assistant`, `Virtual Try-On`, `Compare`, `Price Insights`, `Wishlist`, `Profile`).
- **Primary Action:** Submit AI Search (→ WF-13) or `Try It On Now` (→ WF-35). **Secondary:** Open AI Assistant (→ WF-24), Explore Category (→ WF-11).
- **Next Journey:** Search Results, AI Assistant, Virtual Try-On, or Product Details.

### WF-08 · Mobile Homepage (`390 × 844`)
- **Purpose:** Mobile-first entry restructured around thumb-friendly search, swipeable carousels, and a 5-tab bottom bar.
- **Layout:**
```text
+-------------------------------+
| [ShopSmart AI]     [Bell] [U] |
+-------------------------------+
| [Search Bar: Ask AI or search]|
| [Chip: <₹60k Laptop] [Kurtis] |
+-------------------------------+
| [TRY-ON CARD: Try Before Buy] |
| [Before|After] [Try It On ->] |
+-------------------------------+
| Categories (Horizontal Scroll)|
| [Tech][Women][Men][Acc] ->    |
+-------------------------------+
| Recommended For You (Carousel)|
| +------------+ +------------+ |
| | [Img]      | | [Img]      | |
| | Title ₹XX  | | Title ₹XX  | |
| | [Why pill] | |            | |
| +------------+ +------------+ |
+-------------------------------+
| [Home][Explore][AI][Try][Hub] |
+-------------------------------+
```
- **Hierarchy:** 1° Sticky Search & Try-On Card → 2° Swipeable Categories → 3° Product Carousels → 4° 5-Tab Bottom Bar.
- **Navigation:** Top compact header + 5-item bottom navigation (`Home`, `Explore`, `AI Chat`, `Try-On`, `Hub`).
- **Primary Action:** Tap Search (→ WF-09) or `Try It On` (→ WF-35). **Secondary:** Swipe categories/products.
- **Next Journey:** Mobile Search, Explore, AI Chat, or Mobile Try-On.

### WF-09 · Search Interaction (Focused State)
- **Purpose:** Guide natural-language or keyword entry with zero clutter once user focuses the search input.
- **Layout:** Dimmed backdrop → Expanded top search bar with active outline (`2px #1A1A1A`) + Clear (`X`) + Voice/Prompt helper → `Recent Searches` list + `Natural Language Examples` pills.
- **Hierarchy:** 1° Active input & cursor → 2° Example AI prompts → 3° Recent history.
- **Navigation:** `Cancel` / `Esc` closes overlay back to WF-07/08.
- **Primary Action:** Submit query (`Enter` → WF-13). **Secondary:** Tap example prompt (→ WF-10 / WF-13).
- **Next Journey:** Search Suggestions (WF-10) or Search Results (WF-13).

### WF-10 · Search Suggestions (Live Typeahead)
- **Purpose:** Reduce typing effort by showing live intent completions, category jumps, and matching top products.
- **Layout:** Dropdown anchored under search bar (`max-width: 720px`): Left column (`AI Intent Suggestions`, `Categories`) + Right column (`Instant Product Matches` with thumbnail + ₹ price).
- **Hierarchy:** 1° AI Intent Completions → 2° Instant Product Previews → 3° Category shortcuts.
- **Navigation:** Keyboard Arrow Up/Down + `Enter`; click outside to dismiss.
- **Primary Action:** Click suggestion (→ WF-13) or direct product (→ WF-18). **Secondary:** Switch to `Ask AI Assistant instead` (→ WF-25).
- **Next Journey:** Search Results or Product Details.

### WF-11 · Category Browsing (`/explore`)
- **Purpose:** Structured browsing across Tech (`Laptops`, `Audio`, `Mobiles`) and Fashion (`Women's`, `Men's`, `Accessories` subcategories).
- **Layout:** Breadcrumb (`Home / Explore`) → `[Top Segmented Tabs: All | Electronics | Women's Fashion | Men's Fashion | Accessories]` → `[Subcategory Cards Grid]` → `[Featured Category Product Grid]`.
- **Hierarchy:** 1° Department tabs & Subcategory grid → 2° Filtered product cards → 3° Try-On quick entry (for Fashion).
- **Navigation:** Global header + department tabs + subcategory pills.
- **Primary Action:** Select subcategory (→ WF-13). **Secondary:** Open product (→ WF-18) or `Try On Category` (→ WF-43).
- **Next Journey:** Filtered Listing, Product Details, or Virtual Try-On.

### WF-12 · Trending & Personalized Recommendations Section
- **Purpose:** Surface profile-matched items with transparent `"Why recommended"` explanations and tuning controls.
- **Layout:** Section header (`[H2: Personalized For You]` + `[Button: Tune Preferences]`) → 4-column card grid where each card shows `[Image]`, `[Title]`, `[₹ Best Price @ Seller]`, `[Match % Badge]`, `[Why Pill: "Fits ₹60k coding cap"]`, `[Actions: Compare | Save | Try On (if fashion)]`.
- **Hierarchy:** 1° Product & Price → 2° Match % + Why Pill → 3° Quick actions.
- **Navigation:** `Tune Preferences` opens modal/WF-04; card opens WF-18.
- **Primary Action:** Open Product Details (→ WF-18). **Secondary:** Add to Compare / Wishlist / Dismiss.
- **Next Journey:** Product Details or Comparison Dashboard.

---

## Section C: Search & Product Discovery (Screens 13–17)

### WF-13 · Search Results Page
- **Purpose:** Present AI-matched results with editable parsed constraints, Match Score methodology, filters, and compare checkboxes.
- **Layout:** Top Query Bar → `[Parsed Intent Chip Strip: Category: Laptops (x) | Budget <= ₹60,000 (x) | Use: Coding, Light Gaming (x) | + Add Requirement]` → Split Body: `[Left 260px Filter Rail]` + `[Right Main: Results Count + Sort Dropdown + 3-Col Product Grid + Floating Compare Tray]`.
- **Hierarchy:** 1° Parsed Intent Chips & Product Cards (Price + Match %) → 2° Pros/Cons & Why-Match snippet → 3° Filters/Sort.
- **Navigation:** Global nav + Breadcrumb + Filter/Sort controls + Floating Compare Tray.
- **Primary Action:** Open Product Details (→ WF-18) or toggle `Add to Compare` (→ WF-28/29). **Secondary:** Edit intent chips, Save to Wishlist.
- **Next Journey:** Product Details or Comparison Dashboard.

### WF-14 · Filter Panel (Desktop Rail & Mobile Bottom Sheet)
- **Purpose:** Precision refinement across price (`₹`), brand, ratings, technical specs (RAM/CPU/Battery), or fashion facets (Category, Colour, Size, Try-On Eligible).
- **Layout:** Header (`Filters` + `Reset All`) → Accordion groups (`Price Range ₹`, `Seller`, `Brand`, `Min Rating`, `Specs / Fabric & Fit`, `Virtual Try-On Available toggle`) → Sticky Footer (`Apply Filters (N results)`).
- **Hierarchy:** 1° Price & Core Category facets → 2° Technical/Garment facets → 3° Reset/Apply bar.
- **Navigation:** Collapsible accordions; Mobile opens full-height bottom sheet with `Close (X)`.
- **Primary Action:** `Apply Filters` (updates WF-13). **Secondary:** `Reset All`.
- **Next Journey:** Refined Search Results (WF-13).

### WF-15 · Sort Panel
- **Purpose:** Reorder results transparently by AI Match, Lowest Verified Price, Highest Rating, Review Volume, or Price Drop %.
- **Layout:** Dropdown menu (desktop) / Bottom radio sheet (mobile): Radio list (`AI Best Match (Default)`, `Price: Low to High`, `Price: High to Low`, `Customer Rating`, `Biggest Verified Price Drop`, `Newest`).
- **Hierarchy:** 1° Active sort option → 2° Alternative sort criteria.
- **Navigation:** Triggered from Sort button in WF-13; auto-closes on select.
- **Primary Action:** Select sort mode (re-sorts WF-13). **Secondary:** Cancel/Close.
- **Next Journey:** Reordered Search Results.

### WF-16 · No Results State
- **Purpose:** Recover gracefully from zero matches by explaining *which* constraint blocked results and offering 1-click relaxations.
- **Layout:** Centered `520px` grayscale container: `[Empty Search Icon]` → `[H2: No exact matches for all constraints]` → `[Explanation: "No laptops with dedicated RTX GPU found under ₹45,000"]` → `[Relaxation Chips: Increase budget to ₹55,000 | Allow Integrated GPU | Reset Filters]` → `[CTA: Ask AI Assistant for Alternatives]`.
- **Hierarchy:** 1° Clear reason why 0 results occurred → 2° 1-click relaxation chips → 3° AI Assistant fallback.
- **Navigation:** Back to previous search or reset filters.
- **Primary Action:** Click relaxation chip (re-queries WF-13). **Secondary:** Open AI Assistant (→ WF-25).
- **Next Journey:** Relaxed Search Results or AI Assistant.

### WF-17 · Search Loading State
- **Purpose:** Communicate active AI parsing and multi-seller fetch without layout shift.
- **Layout:** Visible query bar + `[Shimmery Grayscale Intent Chips Placeholder]` → Left skeleton filter bars → 6 grayscale product card skeletons (`Image box`, `2 title lines`, `price bar`, `2 pill skeletons`).
- **Hierarchy:** 1° Status label (`"Parsing your requirements & comparing sellers..."`) → 2° Skeleton grid matching WF-13 geometry.
- **Navigation:** Cancel/edit query remains active.
- **Primary Action:** Wait for stream or modify query. **Secondary:** Cancel.
- **Next Journey:** Search Results (WF-13) or Error State (WF-63).

---

## Section D: Product Experience (Screens 18–23)

### WF-18 · Product Details Page (PDP)
- **Purpose:** Unified evaluation hub combining product media, seller prices, AI specs, AI Review Summary, and (for fashion) the `"Try It On with AI"` CTA.
- **Layout:**
```text
+-----------------------------------------------------------------------+
| Breadcrumb: Home / Fashion (or Laptops) / Brand / Product Name        |
+---------------------------------+-------------------------------------+
| LEFT (45%):                     | RIGHT (55%):                        |
| [Main Product Image Gallery]    | [Brand]  [Match Score: 92% (Why?)]  |
| [Thumb1][Thumb2][Thumb3][Thumb4]| [H1: Product Title]                 |
|                                 | [4.4★ (1,840 reviews)]              |
| [If Fashion:]                   | [Best Verified Price: ₹2,499 @Myntra|
| [ PROMINENT CTA:                |  Last updated: 12 mins ago]         |
|   TRY IT ON WITH AI ]           | [Colour Swatches] [Size Guide link] |
|                                 | [Primary: View on Seller ->]        |
|                                 | [Secondary: Compare] [Wishlist]     |
|                                 | [Set Price Alert]                   |
+---------------------------------+-------------------------------------+
| TABS: [Overview & Specs] [AI Review Intelligence] [Price & Sellers]   |
+-----------------------------------------------------------------------+
```
- **Hierarchy:** 1° Title, Best Verified Price & Seller, Gallery, `"Try It On with AI"` (fashion) / `View on Seller` → 2° Match Score & Quick Actions (`Compare`, `Wishlist`, `Price Alert`) → 3° Deep Tabs (Specs, Reviews, Price History).
- **Navigation:** Breadcrumb, section jump tabs, outbound seller link (new tab), Compare tray.
- **Primary Action:** `Try It On with AI` (→ WF-35/36 w/ `productId` preloaded) or `View on Seller` (external). **Secondary:** `Add to Compare`, `Save to Wishlist`, `Set Price Alert`.
- **Next Journey:** Virtual Try-On Studio, Comparison Dashboard, Review Intelligence, or Price Insights.

### WF-19 · Product Image Gallery (Lightbox / Zoom)
- **Purpose:** Inspect product design, ports/stitching, and garment angles in high detail.
- **Layout:** Full-screen dark-neutral overlay (`#1A1A1A` 85% backdrop) → Large centered image canvas with `[Zoom +/-]` & `[Prev/Next Arrows]` → Bottom thumbnail strip → Top-right `[Close (X)]`.
- **Hierarchy:** 1° Zoomable image → 2° Thumbnail strip → 3° Close/Nav controls.
- **Navigation:** Keyboard `Left/Right/Esc`; swipe on mobile.
- **Primary Action:** Inspect/zoom media. **Secondary:** Close back to WF-18.
- **Next Journey:** Return to Product Details (WF-18).

### WF-20 · Technical Specifications (Tech & Fashion)
- **Purpose:** Present normalized, plain-English specifications with helpful tooltips for jargon (`TDP`, `Nits`, `GSM`, `Fit Type`).
- **Layout:** Grouped accordion/card tables (`Core Performance / Fabric & Material`, `Display / Cut & Sizing`, `Battery / Care Instructions`, `Warranty / Return Policy`) + `[Tooltip (?) icons]` + `[Expand/Collapse All]`.
- **Hierarchy:** 1° Key decision specs → 2° Detailed sub-specs → 3° Jargon tooltips.
- **Navigation:** PDP Tab 1 (`Specs`).
- **Primary Action:** Inspect & compare specs (`Add to Compare`). **Secondary:** Open jargon tooltip.
- **Next Journey:** Comparison Dashboard (WF-29).

### WF-21 · Customer Reviews Section
- **Purpose:** Provide raw verified buyer reviews alongside filtering by rating, recency, and topic.
- **Layout:** Top Summary Banner (`4.4★ · 1,840 Reviews`) → `[Button: View AI Review Summary]` → `[Filter Pills: All | Positive | Critical | Most Recent | Verified Seller]` → Review Cards (`Reviewer`, `Date`, `Source Seller`, `Rating`, `Text`, `Helpful count`).
- **Hierarchy:** 1° Filter controls & AI Summary link → 2° Individual dated reviews.
- **Navigation:** PDP Tab 2 (`Reviews`).
- **Primary Action:** Filter reviews or open AI Summary (→ WF-22). **Secondary:** Load more reviews.
- **Next Journey:** AI Review Summary (WF-22).

### WF-22 · AI Review Summary (Review Intelligence)
- **Purpose:** Synthesize thousands of reviews into structured aspects, sentiment split, and honest data-coverage transparency.
- **Layout:** Header (`Based on 1,840 available reviews · Last 12 months`) → `[Horizontal Sentiment Bar: Positive % | Mixed % | Negative %]` → 2-Col `[What Buyers Praise]` vs `[Common Complaints w/ % frequency]` → `[5 Aspect Bars: Build, Performance, Battery, Durability, Value]` → `[Info Banner: "AI summary reflects available review data, may be incomplete, and does not verify review authenticity."]`.
- **Hierarchy:** 1° Praise vs. Complaints + Sentiment Bar → 2° Aspect breakdown & Volume/Recency → 3° Disclaimer & sample quotes.
- **Navigation:** PDP Tab 2 sub-view or standalone modal/drawer.
- **Primary Action:** Click any aspect/complaint pill to filter underlying excerpts (WF-21). **Secondary:** Return to PDP CTA.
- **Next Journey:** Purchase decision, Comparison, or Wishlist.

### WF-23 · Seller Comparison (Inline PDP Module)
- **Purpose:** Show transparent cross-seller availability, pricing, shipping/return terms, and timestamps directly on PDP.
- **Layout:** Table/Card Stack (`Seller Logo/Name`, `Listed Price ₹`, `Stock Status`, `Delivery/Warranty Note`, `Last Updated`, `[Visit Seller ->]`). Lowest price row highlighted with subtle grayscale border + `Lowest Verified` tag.
- **Hierarchy:** 1° Seller Name & Price → 2° Stock & `Last Updated` timestamp → 3° Outbound CTA.
- **Navigation:** PDP Tab 3 (`Price & Sellers`) or jump to full Price Insights (WF-33/34).
- **Primary Action:** `Visit Seller` (external) or `Set Target Price Alert` (→ WF-35). **Secondary:** `View Full Price History` (→ WF-33).
- **Next Journey:** Price Insights or External Seller Checkout.

---

## Section E: AI Experience (Screens 24–27)

### WF-24 · AI Shopping Assistant Landing (`/assistant`)
- **Purpose:** Welcome shoppers into conversational discovery with clear capability examples and quick-start budget presets.
- **Layout:** Left Sidebar (`New Chat`, `Recent Sessions`) + Main Canvas: `[H1: ShopSmart AI Assistant]` → `[4 Starter Prompt Cards: "Laptop for coding <₹60k", "Travel ANC headphones <₹3k", "Festive kurti ideas", "Compare top 2 phones"]` → Bottom Sticky Prompt Input (`Ask anything...` + `Budget ₹ Pill`).
- **Hierarchy:** 1° Starter prompts & Chat input → 2° Budget selector → 3° Past sessions.
- **Navigation:** Main nav `AI Assistant`; sidebar session switcher.
- **Primary Action:** Send prompt or tap starter card (→ WF-25). **Secondary:** Adjust budget ceiling.
- **Next Journey:** AI Chat Interface (WF-25).

### WF-25 · AI Chat Interface
- **Purpose:** Maintain multi-turn shopping conversation with visible session memory and inline actionable product cards.
- **Layout:** Top Session Memory Bar (`Remembering: Headphones | ≤ ₹3,000 | Travelling | Priority: Battery & ANC [Edit]`) → Scrolling Thread (`User Bubble`, `AI Priority Statement + 3 Inline Product Cards w/ Compare/Save`, `Follow-up Chips: "Compare top 2", "Best mic?"`) → Sticky Input Bar + Typing Indicator state.
- **Hierarchy:** 1° AI reasoning + inline product cards → 2° Session memory chips → 3° Follow-up prompts & input.
- **Navigation:** Top memory bar edit; card links to WF-18 / WF-29.
- **Primary Action:** Ask follow-up or click `Compare Top 2` (→ WF-29). **Secondary:** Open Product Details (→ WF-18), Save.
- **Next Journey:** Recommendation Results, Product Details, or Comparison.

### WF-26 · AI Recommendation Results (Expanded View)
- **Purpose:** Display a clean shortlist generated from AI Assistant or Smart Search with side-by-side match rationale.
- **Layout:** Header (`Top 4 AI Picks for Your Requirements`) → Horizontal or 2×2 Grid of rich cards (`Rank #1 Best Overall`, `Rank #2 Best Value`, `Match %`, `2 Pros`, `1 Trade-off`, `[Why This Matches]`, `[Compare]`, `[Details]`).
- **Hierarchy:** 1° Ranked recommendation badge & price → 2° Match rationale & pros/cons → 3° Actions.
- **Navigation:** Back to Chat (WF-25) or Compare Tray.
- **Primary Action:** `View Details` (→ WF-18) or `Compare All` (→ WF-29). **Secondary:** `Explain Match Score` (→ WF-27).
- **Next Journey:** AI Explanation or Comparison Dashboard.

### WF-27 · AI Explanation Interface (Match Score Drawer/Modal)
- **Purpose:** Demystify *how* the AI scored a product so users never face a black-box recommendation.
- **Layout:** Modal/Side Drawer (`520px`): `[Product Title & 92% Overall Match]` → `[4 Weighted Progress Bars: Budget Fit 30/30, Use-Case Specs 28/30, Priority Alignment 18/20, Review Sentiment 16/20]` → `[Interactive Weight Sliders: Adjust What Matters Most]` → `[Footer: Recalculate Results]`.
- **Hierarchy:** 1° Transparent score breakdown → 2° Interactive priority sliders → 3° Recalculate CTA.
- **Navigation:** `Close (X)` returns to WF-13 / WF-26.
- **Primary Action:** `Recalculate with My Priorities`. **Secondary:** `Close`.
- **Next Journey:** Updated Match Results.

---

## Section F: Comparison Experience (Screens 28–32)

### WF-28 · Product Selection (Compare Picker & Floating Tray)
- **Purpose:** Let users pick 2–4 products smoothly from Search, Wishlist, or a dedicated `/compare` picker modal.
- **Layout:** Bottom Floating Tray (`Selected: [Thumb 1 (x)] [Thumb 2 (x)] [Thumb 3 (x)] [+ Add 4th Slot]  [Compare Now ->]`) + Searchable Picker Modal (`Search saved or catalog items` + `Recent Laptops`).
- **Hierarchy:** 1° Selected slots (up to 4) & `Compare Now` → 2° Search/add slot.
- **Navigation:** Accessible from Search, Explore, Wishlist, and `/compare`.
- **Primary Action:** `Compare Now` (→ WF-29). **Secondary:** Remove item (`x`), Clear all.
- **Next Journey:** Comparison Dashboard (WF-29).

### WF-29 · Comparison Dashboard (`/compare`)
- **Purpose:** Side-by-side decision workspace for 2–4 products with sticky headers and AI verdict at the top.
- **Layout:** Header (`Comparing 3 Products` + `[Toggle: Highlight Differences Only]` + `[Save Comparison]` + `[Share]`) → `[AI Comparison Verdict Card]` → `[Sticky Product Header Columns: Product A | B | C (Image, Price, Match %, Remove, + Add 4th)]` → `[Specification Matrix]`.
- **Hierarchy:** 1° AI Verdict & Sticky Product Headers → 2° Diff Toggle & Spec Rows → 3° Save/Share.
- **Navigation:** Global nav `Compare`; click product title → WF-18.
- **Primary Action:** Review verdict & click winning product/seller (→ WF-32 / WF-18). **Secondary:** Toggle Differences Only, Save Comparison (→ WF-55).
- **Next Journey:** Detailed Spec Comparison (WF-30) & Final Recommendation (WF-32).

### WF-30 · Specification Comparison (Normalized Matrix)
- **Purpose:** Visually emphasize winning/divergent specs across all 11 dimensions (`Price`, `Brand`, `Ratings`, `Processor`, `RAM`, `Storage`, `Battery`, `Display`, `Performance`, `Warranty`, `Pros & Cons`).
- **Layout:** Table rows with `[Dimension Label]` + `[Col A]` + `[Col B]` + `[Col C]`. Cells that win or differ show a subtle `#E0E0E0` grayscale highlight badge (`Best Value` / `Longest Battery` / `Higher RAM`). Mobile (`390px`) shows sticky 2-column selector (`Product A vs. Product B` swipeable).
- **Hierarchy:** 1° Highlighted differing cells → 2° Dimension label → 3° Identical baseline specs.
- **Navigation:** Scrollable matrix inside WF-29; anchor jump pills (`Performance`, `Display`, `Battery`, `Pros/Cons`).
- **Primary Action:** Identify trade-offs. **Secondary:** Collapse identical rows.
- **Next Journey:** AI Comparison Summary (WF-31).

### WF-31 · AI Comparison Summary
- **Purpose:** Translate raw spec differences into plain-English buyer trade-offs.
- **Layout:** Grayscale callout card at top of WF-29: `[Badge: AI Comparison Verdict]` → `[Plain-English Summary: "Product A leads for coding & multitasking (16GB RAM + H-series CPU), while Product B offers ~2.5 hrs longer battery life and ₹4,500 lower verified price."]` → `[Scenario Tags: Best for Coding -> A | Best for Battery & Value -> B]`.
- **Hierarchy:** 1° Scenario Winner Tags → 2° 2-sentence trade-off explanation.
- **Navigation:** Embedded inside WF-29; clicking scenario tag highlights that column.
- **Primary Action:** Focus winning column (→ WF-32). **Secondary:** Ask AI follow-up (→ WF-25).
- **Next Journey:** Final Recommendation (WF-32).

### WF-32 · Final Recommendation / Decision Card
- **Purpose:** Help user act confidently on their comparison winner without hunting for links.
- **Layout:** Bottom summary row under each column + highlighted Recommended Column border (`2px solid #1A1A1A`): `[Best Match Tag]` → `[Lowest Verified Price ₹ & Seller]` → `[Primary: View Offer on Seller ->]` → `[Secondary: Save to Wishlist | Set Price Alert]`.
- **Hierarchy:** 1° Winner badge & Verified Seller CTA → 2° Price alert fallback.
- **Navigation:** Outbound seller link or internal Wishlist/Alert flow.
- **Primary Action:** `View Offer on Seller` (external) or `Set Price Alert` (→ WF-35). **Secondary:** `Save Comparison` (→ WF-55).
- **Next Journey:** Price Alert Setup or External Purchase.

---

## Section G: Price Intelligence (Screens 33–35)

### WF-33 · Price History View (`/price-insights` & PDP Tab)
- **Purpose:** Show verified historical price fluctuations (`Lowest Observed`, `90-Day Average`, `Current Price`)—with an honest empty/start-date state if newly tracked.
- **Layout:** Product Mini-Header → `[KPI Strip: Current ₹57,990 | Observed Low ₹53,490 | 90-Day Avg ₹58,900]` → `[Timeframe Pills: 30D | 90D | 6M | All]` → `[Line Chart Area (Grayscale line + dot markers + hover tooltip)]` OR `[Honest Notice if unverified: "Tracking started today — chart populates as snapshots verify"]`.
- **Hierarchy:** 1° Current vs. Lowest KPI & Chart → 2° Timeframe toggles → 3° Last updated timestamp.
- **Navigation:** Main nav `Price Insights` or PDP Tab 3.
- **Primary Action:** Inspect price fairness & click `Set Target Price Alert` (→ WF-35). **Secondary:** Switch timeframe.
- **Next Journey:** Seller Price Comparison (WF-34) or Price Alert Setup (WF-35).

### WF-34 · Seller Price Comparison
- **Purpose:** Compare real-time offers across verified Indian sellers (`Amazon`, `Flipkart`, `Myntra`, `Ajio`, `Croma`, Brand Store) transparently.
- **Layout:** `[Sort: Lowest Price | In Stock First]` → Rows: `[Seller Name] | [Listed Price ₹] | [Delta vs Lowest: +₹1,500] | [Stock Status] | [Last Updated: 14m ago] | [Visit Seller ->]`.
- **Hierarchy:** 1° Seller Name, Price, Stock → 2° Price difference & Timestamp → 3° External link.
- **Navigation:** Inside `/price-insights` and PDP Seller section.
- **Primary Action:** `Visit Seller` (external link). **Secondary:** `Set Alert if any seller drops below ₹X` (→ WF-35).
- **Next Journey:** Price Alert Setup (WF-35) or External Seller.

### WF-35 · Price Alert Setup (Modal / Inline Card)
- **Purpose:** Let shoppers set an exact INR target price and notification preference with instant confirmation.
- **Layout:** Modal (`440px`): `[Product Thumbnail + Current Lowest: ₹57,990]` → `[Target Price Input: ₹ 54,999]` → `[Quick Suggest Chips: -5% (₹55,090) | -10% (₹52,190) | Match Historical Low (₹53,490)]` → `[Notify via: In-App + Email checkboxes]` → `[Primary: Activate Price Alert]`.
- **Hierarchy:** 1° Target INR input & Quick chips → 2° Notification channels → 3° Activate CTA.
- **Navigation:** Opened from PDP, Price Insights, Comparison, or Wishlist; `Cancel (X)` closes.
- **Primary Action:** `Activate Price Alert` (→ Confirmation State WF-65 + syncs to WF-57). **Secondary:** `Cancel`.
- **Next Journey:** Dashboard → Price Alerts (WF-57).
