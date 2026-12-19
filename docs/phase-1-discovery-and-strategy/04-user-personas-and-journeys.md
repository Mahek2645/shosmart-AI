# ShopSmart AI — User Personas & Six User Journey Maps

> **Research Integrity Note:** The four personas and six journey maps below are **proto-personas and design hypotheses** grounded in the product problem space. They have **not** been fabricated as completed interview outcomes; see [06-ux-research-plan-and-instruments.md](06-ux-research-plan-and-instruments.md) for the planned primary research protocol.

---

## Part 1: Four Target User Personas

### Persona 1: Aarav Mehta — College Student (Age 20 · Range 18–24)
- **Profile:** 2nd-year B.Tech student in Pune; tight monthly allowance; buys laptops, headphones, and casual campus outfits (`₹800–₹2,500` fashion, `₹45,000–₹60,000` tech).
- **Goals:** Maximize specs-per-rupee under strict budget caps; compare tech + streetwear easily; justify major purchases to parents.
- **Motivations:** Value for money, peer validation, avoiding 4-year buyer's remorse.
- **Behaviours:** Opens 10+ tabs across Amazon, Flipkart, Ajio, and YouTube; checks 1-star reviews first; waits for target price drops.
- **Frustrations:** Confusing CPU/GPU naming, fake discount slashes, hidden durability defects, wasted time switching sites.
- **Pain Points:** Cannot filter by real college coding needs; unsure if `₹58k` laptop price is fair; loses shortlisted items across apps.
- **Needs:** Natural-language budget search, clear 3–4 product comparison with AI verdict, honest price-drop alerts, and quick budget fashion styling.

### Persona 2: Priya Nair — Working Professional (Age 29 · Range 23–35)
- **Profile:** Product Manager in Bengaluru; time-constrained weekdays; buys ultrabooks, ANC headphones, workwear, and travel outfits.
- **Goals:** Make fast, reliable, zero-regret purchases in under 15 minutes; find office/travel outfits that suit her proportions without mall trips.
- **Motivations:** Time efficiency, build quality, dependable warranty/return experience, calm uncluttered UI.
- **Behaviours:** Uses conversational AI prompts during commute; skims synthesized review themes; values trusted sellers (`Croma`, `Myntra`, `Amazon`).
- **Frustrations:** Ad-cluttered marketplaces, opaque recommendations, ordering workwear dresses/blazers that look completely different off the catalog model.
- **Pain Points:** No quick way to validate mic/comfort complaints across 1,500 reviews; high return friction on ill-suited clothing silhouettes.
- **Needs:** Concise AI Assistant recommendations with clear reasoning, trustworthy aspect review summaries, and quick **AI Model** or **Photo Try-On** previews.

### Persona 3: Rajesh Kulkarni — Smart Online Shopper (Age 35 · Range 20–40)
- **Profile:** Chartered Accountant in Mumbai; household decision-maker for electronics, appliances, and family festive shopping.
- **Goals:** Verify true historical price fairness across sellers; uncover long-term durability risks before spending; organize family shortlists.
- **Motivations:** Factual proof, financial prudence, avoiding premature product failures or artificial MRP tricks.
- **Behaviours:** Methodically compares 3–4 models on desktop; inspects recent negative review patterns; tracks prices over 2–3 weeks before buying.
- **Frustrations:** Coupon/MRP manipulation, unverified review bursts, fragmented wishlists across 5 retail accounts.
- **Pain Points:** No unified seller + price history view; unclear whether bad reviews reflect old batches or permanent defects.
- **Needs:** Transparent cross-seller comparison, verified price history with timestamps, review volume/recency indicators, and saved comparisons dashboard.

### Persona 4: Ananya Verma — Fashion-Conscious Shopper (Age 24 · Range 18–35)
- **Profile:** UX/Brand Designer in Delhi NCR; shops online 3–4×/month for dresses, kurtis, co-ord sets, jackets, and festive sarees (`₹1,500–₹8,000`).
- **Goals:** Visualize how outfits, colours, and silhouettes will look on her before ordering; build and save curated outfit looks for events.
- **Motivations:** Self-expression, confidence before checkout, reducing tedious return-and-refund cycles.
- **Behaviours:** Browses Myntra and Ajio late evenings on mobile; saves dozens of screenshots; hesitates at checkout because catalog models don't match her height/skin tone.
- **Frustrations:** Catalog photos on uniform 5'10" studio models fail to show how a kurti or midi dress looks on a 5'3" warm-undertone frame; fear of uploading personal photos to shady apps without privacy guarantees.
- **Pain Points:** High visual uncertainty before buying; awkward comparison between 2–3 colourways/outfits; lost outfit ideas.
- **Needs:** Dedicated **AI Virtual Try-On Studio** offering both **Upload Your Photo** (with transparent privacy/deletion controls) and **Generate AI Model** (custom skin tone, hair, proportions, height), plus before/after slider and a `My Virtual Looks` vault.

---

## Part 2: Six End-to-End User Journey Maps

### Journey 1: AI Product Discovery
`Homepage → AI Search → Enter Requirements → Recommendations → Product Details → Wishlist or Compare`
- **Actions:** User types `"Best laptop under ₹60,000 for coding, college and light gaming"`, inspects parsed chips, opens top match, saves or adds to Compare.
- **Touchpoints:** Homepage AI Search bar, Intent Chip bar, AI Match Results grid, Product Details page.
- **System Response:** Extracts `Laptop`, `≤₹60,000`, `Coding + Light Gaming`; renders Match Score breakdown (`92%`), pros/cons, and budget tag.
- **Emotions:** Overwhelmed initially → Relieved by clear shortlist → Confident exploring top contender.
- **Pain Points:** Skepticism toward black-box "AI Pick" labels; fear of missing hidden specs.
- **Opportunities:** Transparent Match Score weights drawer + editable requirement chips.
- **Success State:** Relevant product saved to Wishlist or queued in Comparison tray in < 3 minutes.

### Journey 2: Product Comparison
`Search → Select Products → Compare → View Specifications → AI Summary → Final Decision`
- **Actions:** Selects 3 laptops from results, clicks `Compare (3)` tray, toggles `"Highlight Differences Only"`, reads AI summary, clicks winning seller link.
- **Touchpoints:** Product Card Compare toggle, Floating Comparison Tray, Comparison Dashboard, AI Comparison Summary banner.
- **System Response:** Normalizes 11 spec rows, highlights divergent specs in Soft Beige (`#E7D8C3`), generates plain-English trade-off verdict.
- **Emotions:** Analytical/uncertain → Clarity when differences stand out → Decisive.
- **Pain Points:** Cognitive fatigue from 30+ identical rows; losing comparison sets if tab closes.
- **Opportunities:** Difference-only toggle + `Save Comparison` to User Dashboard.
- **Success State:** User identifies best-fit product and saves or clicks through to seller.

### Journey 3: AI Review Analysis
`Product Details → Reviews → AI Summary → Positive Feedback → Negative Feedback → Purchase Decision`
- **Actions:** Opens Product Details, navigates to Reviews section, inspects AI Review Summary, filters by `Positive Themes` then `Common Complaints` (`Battery`, `Durability`).
- **Touchpoints:** PDP Review Summary card, Aspect sentiment bars, Volume/Recency metadata pill, Uncertainty disclaimer.
- **System Response:** Displays `1,840 reviews analyzed (Last 12 months)`, 5 aspect bars, positive vs. complaint themes, and clickable sample excerpts.
- **Emotions:** Suspicious of star rating → Informed seeing specific recurring issues → Confident weighing risks.
- **Pain Points:** Distrust of fake-review claims; mixing shipping complaints with hardware quality.
- **Opportunities:** Honest scope disclaimer + recency filter instead of unverifiable "fake detector" badges.
- **Success State:** User understands true product trade-offs before buying.

### Journey 4: Price Tracking
`Product Details → Price Insights → Price History → Set Target Price → Confirmation`
- **Actions:** Opens Price Insights on PDP, compares Amazon/Flipkart/Croma prices, checks 90-day verified price chart, enters target `₹54,999`, submits Price Alert.
- **Touchpoints:** Seller Comparison table, Price History chart, Target Price modal/widget, Confirmation toast, Dashboard → Price Alerts.
- **System Response:** Shows `Last Updated` timestamp per seller, renders verified history (or tracking start state), saves alert, confirms channel.
- **Emotions:** Hesitant about inflated "MRP off" → Reassured by historical context → Patient & in control.
- **Pain Points:** Fake historical curves; stale out-of-stock prices.
- **Opportunities:** Live verification timestamp + explicit "Tracking started on..." honesty when history is new.
- **Success State:** Active Price Alert saved and visible in User Dashboard.

### Journey 5: AI Virtual Try-On Using Personal Photo
`Homepage → Fashion → Select Product → Try It On with AI → Upload Photo → Preview Photo → Confirm → Generate Try-On → View Result → Save Look`
- **Actions:** Browses Dresses/Kurtis, clicks `TRY IT ON WITH AI`, reads privacy notice & checks consent, uploads front-facing photo, crops/repositions, confirms, triggers generation, slides Before/After comparison, clicks `Save Look`.
- **Touchpoints:** Fashion listing, PDP `TRY IT ON WITH AI` CTA, Consent & Upload card, Image Cropper, Studio Canvas, AI Processing state, Before/After Result view, `My Virtual Looks`.
- **System Response:** Validates format (`JPG/PNG/WebP`) & resolution, provides framing guidance, renders progress indicator, reveals visual try-on with approximation disclaimer, saves look to Dashboard.
- **Emotions:** Curious → Cautious at photo upload (privacy) → Reassured by deletion controls → Delighted seeing look → Informed by fit disclaimer.
- **Pain Points:** Upload privacy anxiety; bad lighting/group photo errors; unclear sizing vs. visual preview distinction.
- **Opportunities:** Prominent pre-upload privacy promise + instant `Delete Photo` button + clear visual-approximation badge.
- **Success State:** Look saved in `My Virtual Looks` with direct `View Product` / `Add to Wishlist` actions.

### Journey 6: AI-Generated Model Try-On
`Homepage → Virtual Try-On → Generate AI Model → Select Model Preferences → Generate Model → Choose Clothing → Generate Try-On → View Result → Save Look`
- **Actions:** Enters `Virtual Try-On` from nav, chooses `Generate AI Model`, customizes presentation, skin tone, hairstyle, hair colour, body proportions, and height range, previews & confirms model, browses `Kurtis` / `Co-ord Sets`, generates try-on, saves look.
- **Touchpoints:** Virtual Try-On Landing Page, Model Customizer panel, Generated Model Preview, Studio Clothing Gallery, Result & Save Look bar.
- **System Response:** Builds custom AI model preview matching selected attributes, persists model for session outfit-swapping, generates try-on result, saves to `My Virtual Looks`.
- **Emotions:** Privacy-protective (prefers not uploading photo) → Empowered customizing representative model → Engaged trying multiple outfits.
- **Pain Points:** Generic mannequin-looking avatars; tedious re-generation per outfit.
- **Opportunities:** Keep confirmed AI model persistent in Left Panel so user can swap 5+ outfits seamlessly.
- **Success State:** User compares multiple outfits on representative AI model and saves favourite look.
