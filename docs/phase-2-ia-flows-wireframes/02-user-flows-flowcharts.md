# ShopSmart AI — Detailed User Flows & Flowcharts (Phase 2)

> **Notation Legend:** Rounded nodes `([ ... ])` = Start / Terminal State · Rectangles `[ ... ]` = User Action / System Process · Diamonds `{ ... }` = Decision / Validation Branch · Parallelograms `[/ ... /]` = Input / Output Data.

---

## Flow 1: AI Product Discovery

- **Entry Point:** Homepage AI Search bar (Desktop header or Mobile hero).
- **Primary User Action:** Enters natural-language query (`"Best laptop under ₹60,000 for coding, college and light gaming"`).
- **System Response:** Parses intent into editable chips (`Category: Laptops`, `Budget: ≤ ₹60,000`, `Use Case: Coding + Light Gaming`), computes transparent Match Scores, and displays shortlist with reasons & pros/cons.
- **Decision Points:** Are exact matches found? Does user inspect Match methodology, filter further, compare, or save?
- **Error States:** Empty query nudge; no exact matches (`0 results`) → offers relaxable constraint chips; network/offline banner with retry.
- **Success State:** User opens Product Details and saves to Wishlist or adds to Comparison tray.

```mermaid
flowchart TD
    Start(["Start: Homepage"]) --> Input[/"User enters natural-language query"/]
    Input --> ValidQuery{"Valid non-empty query?"}
    ValidQuery -- No --> EmptyHint["Show query prompt chips"] --> Input
    ValidQuery -- Yes --> Loading["Show skeleton loading + parsing intent"]
    Loading --> NetCheck{"Network & API available?"}
    NetCheck -- No --> OfflineErr["Show error / offline recovery banner + Retry"] --> Loading
    NetCheck -- Yes --> MatchCheck{"Matching products >= 1?"}
    MatchCheck -- No --> NoRes["Show 'No exact matches' + Relax Budget/Spec chips"] --> Loading
    MatchCheck -- Yes --> Results["Display AI Match Results + Editable Chips + Methodology"]
    Results --> NextAction{"User next choice?"}
    NextAction -- "Adjust chips / filter" --> Results
    NextAction -- "Open Product" --> PDP["Product Details Page"]
    PDP --> EndAction{"Save or Compare?"}
    EndAction -- "Save" --> Saved(["Success: Added to Wishlist"])
    EndAction -- "Compare" --> CmpTray(["Success: Added to Compare Tray"])
```

---

## Flow 2: Product Comparison

- **Entry Point:** Search Results or Explore listing page (`Add to Compare` checkbox/button).
- **User Actions:** Selects 3 laptops → opens Comparison Dashboard → toggles `"Highlight Differences Only"` → reads AI Comparison Verdict → clicks preferred product.
- **System Response:** Updates floating Compare Tray (`1/4` → `3/4`), normalizes 11 specification rows, highlights divergent attributes, generates plain-English verdict.
- **Decision Points:** Fewer than 2 items? Exceeds 4-item limit? Save comparison or visit seller?
- **Error States:** Attempting to add 5th product triggers `Comparison Limit Reached (4/4)` modal with replace option; < 2 items disables `Compare Now` with helper hint.
- **Success State:** User identifies best-fit laptop, saves comparison or opens preferred product/seller link.

```mermaid
flowchart TD
    Start(["Start: Search Results (Laptops)"]) --> Select["User clicks 'Add to Compare' on Laptop 1, 2, 3"]
    Select --> LimitCheck{"Selected count <= 4?"}
    LimitCheck -- "No (5th item)" --> LimitModal["Show 'Comparison Limit Reached (4/4)' — Replace or Cancel"] --> Select
    LimitCheck -- Yes --> Tray["Update Compare Tray (3/4) + Enable 'Compare Now'"]
    Tray --> OpenDash["User clicks 'Compare Now'"]
    OpenDash --> MinCheck{"At least 2 items?"}
    MinCheck -- No --> MinHint["Prompt user to select 1 more product"] --> Select
    MinCheck -- Yes --> Matrix["Render Normalized Spec Matrix + Highlight Differences"]
    Matrix --> ToggleDiff{"Toggle 'Highlight Differences Only'?"}
    ToggleDiff -- Yes --> FilteredRows["Collapse identical rows; emphasize winners"] --> Verdict
    ToggleDiff -- No --> Verdict["Display AI Comparison Summary & Best-For Tags"]
    Verdict --> Pick{"User action?"}
    Pick -- "Save Comparison" --> SavedCmp(["Success: Saved to Dashboard"])
    Pick -- "Select Preferred Laptop" --> PDP(["Success: Open Preferred Product Details / Seller"])
```

---

## Flow 3: AI Review Analysis

- **Entry Point:** Product Details Page → `Reviews & AI Intelligence` tab/section.
- **User Actions:** Clicks `AI Review Summary`, inspects sentiment bar & sample size, switches between `Positive Themes` and `Common Complaints`, clicks aspect tag (`Battery Life` / `Durability`).
- **System Response:** Displays structured aspect summary, review volume & recency metadata, explicit data-coverage disclaimer, and filtered theme excerpts.
- **Decision Points:** Reviews available? User wants positive themes, complaints, or raw verified excerpts?
- **Error States:** Insufficient review volume (`< 5 reviews`) → hides AI synthesis and shows raw review list + honest low-sample notice; AI summary timeout → fallback to raw sorted reviews.
- **Success State:** User weighs pros/cons with realistic expectations and makes an informed go/no-go decision.

```mermaid
flowchart TD
    Start(["Start: Product Details Page"]) --> OpenRev["User scrolls/clicks 'Customer Reviews'"]
    OpenRev --> VolCheck{"Available reviews >= 5?"}
    VolCheck -- No --> LowVol["Show 'Insufficient reviews for AI summary' + raw reviews"] --> EndDecision
    VolCheck -- Yes --> Summary["Display AI Review Summary + Volume/Recency + Disclaimer"]
    Summary --> Explore{"Which view?"}
    Explore -- "Positive Feedback" --> Pos["Expand Positive Themes & Praise Quotes"] --> Explore
    Explore -- "Common Complaints" --> Neg["Expand Common Complaints & Issue Frequency"] --> Explore
    Explore -- "Aspect Filter" --> Aspect["Filter by Build / Performance / Battery / Durability / Value"] --> Explore
    Explore -- "Ready to decide" --> EndDecision(["Success: Informed Purchase / Skip Decision"])
```

---

## Flow 4: Price Tracking & Price Alerts

- **Entry Point:** Product Details Page → `Price Insights` section (or main nav `Price Insights`).
- **User Actions:** Reviews cross-seller table (`Amazon`, `Flipkart`, `Croma`, `Myntra`, `Ajio`), inspects verified price history chart, enters target price (`₹54,999`), clicks `Set Price Alert`.
- **System Response:** Displays seller prices with `Last Updated` timestamps, renders historical chart (or honest tracking start notice if new), validates target price, persists alert, triggers confirmation toast & Dashboard sync.
- **Decision Points:** Is verified history available? Is target price valid (`> 0` and `< current lowest` or realistic)? Logged in for notifications?
- **Error States:** Target price `>= current price` warning; invalid numeric input; unauthenticated user prompted to sign in / enter email; API save failure with retry.
- **Success State:** Price alert active in `Dashboard → Price Alerts`; user receives notification when verified seller price meets target.

```mermaid
flowchart TD
    Start(["Start: Product Details → Price Insights"]) --> Sellers["Display Seller Comparison Table + Last Updated Timestamp"]
    Sellers --> HistCheck{"Verified price history exists?"}
    HistCheck -- Yes --> Chart["Render Verified Price History Chart (Low / Avg / Now)"]
    HistCheck -- No --> HonestEmpty["Display 'Tracking started today — history builds as snapshots verify'"]
    Chart --> SetAlert
    HonestEmpty --> SetAlert["User clicks 'Set Price Alert'"]
    SetAlert --> TargetInput[/"User enters Target Price (INR)"/]
    TargetInput --> ValidPrice{"Target > 0 & < Current Lowest?"}
    ValidPrice -- No --> PriceWarn["Show validation hint (e.g., Target already met or invalid)"] --> TargetInput
    ValidPrice -- Yes --> AuthCheck{"User signed in?"}
    AuthCheck -- No --> LoginModal["Prompt Sign In / Notification Email"] --> SaveCall
    AuthCheck -- Yes --> SaveCall["Save Price Alert via API"]
    SaveCall --> SaveOK{"Saved successfully?"}
    SaveOK -- No --> RetryErr["Show Save Failed + Retry"] --> SaveCall
    SaveOK -- Yes --> Confirm(["Success: Confirmation Toast + Alert Listed in Dashboard"])
```

---

## Flow 5: Wishlist & Shortlist Comparison

- **Entry Point:** Product Card heart icon or PDP `Save to Wishlist` button.
- **User Actions:** Saves product (assigns to list e.g. `"College Laptop"` or `"Festive Looks"`), opens `Wishlist`, organizes/filters by category, selects 2–4 shortlisted items, clicks `Compare Selected`.
- **System Response:** Persists item with current price & stock status, updates Wishlist badge count, enables cross-list filtering and 1-click launch into `/compare` or `/virtual-try-on`.
- **Decision Points:** First wishlist item (empty state)? Organizing into custom list or removing? Comparing incompatible categories?
- **Error States:** Empty wishlist state with `Explore Trending` CTA; selecting > 4 items triggers `Comparison Limit Reached`; selecting 1 tech + 1 dress shows category-mismatch comparison warning.
- **Success State:** Shortlisted products cleanly organized and compared side by side.

```mermaid
flowchart TD
    Start(["Start: Explore / Search / PDP"]) --> SaveClick["User clicks 'Save to Wishlist'"]
    SaveClick --> SaveState["Show saved feedback + badge count +1"]
    SaveState --> OpenWL["User opens 'Wishlist'"]
    OpenWL --> HasItems{"Saved items > 0?"}
    HasItems -- No --> EmptyWL["Show Empty Wishlist state + 'Explore Products' CTA"] --> EndExit(["Exit to Explore"])
    HasItems -- Yes --> Organize["Filter by Category / Move to Custom List / Toggle Price Alert"]
    Organize --> MultiSelect["User selects 2–4 shortlisted products"]
    MultiSelect --> CatMatch{"Same comparable category & <= 4?"}
    CatMatch -- No --> Warn["Show limit (4 max) or category mismatch guidance"] --> MultiSelect
    CatMatch -- Yes --> GoCompare(["Success: Launch Comparison Dashboard with Selected Items"])
```

---

## Flow 6 (Flow A): Virtual Try-On — Upload Personal Photo

- **Entry Point:** `/virtual-try-on` Landing Page (`Upload Your Photo`) OR Fashion PDP (`Try It On with AI` → `Upload Your Photo`).
- **User Actions:** Reads privacy notice & checks consent → drags/drops or browses (`JPG/JPEG/PNG/WebP`) → inspects preview → crops/repositions/rotates → confirms photo → selects clothing item → clicks `Generate Try-On` → inspects Before/After result → saves, downloads, regenerates, tries another outfit, or deletes photo.
- **System Response:** Validates file type, size, and quality heuristics; shows upload progress; handles AI job states (`Uploading` → `Preparing model` → `Processing garment` → `Generating preview` → `Completed`); labels Demo Mode clearly if external AI credentials are unconfigured.
- **Required Edge/Error States Included:**
  - Invalid file format / size error
  - Upload failed network error
  - Image quality warning (blurry / low-light / cropped face/body / group detected)
  - Cancel upload
  - Crop / Reposition / Rotate
  - Regenerate
  - Delete photo (`POST /api/virtual-tryon/delete-image`)

```mermaid
flowchart TD
    Start(["Start: Virtual Try-On Landing or Fashion PDP"]) --> PickMode["Select 'Upload Your Photo'"]
    PickMode --> Consent{"Explicit Privacy Consent checked?"}
    Consent -- No --> ConsentReq["Highlight Privacy Notice & Consent Checkbox"] --> Consent
    Consent -- Yes --> UploadUI[/"Drag & Drop / Browse / Mobile Camera (JPG, PNG, WebP)"/]
    UploadUI --> CancelCheck{"User cancels upload?"}
    CancelCheck -- Yes --> Cancelled(["Return to Mode Selection"])
    CancelCheck -- No --> FormatCheck{"Valid JPG/JPEG/PNG/WebP & <= 10MB?"}
    FormatCheck -- No --> InvalidFile["Error: Unsupported file or size limit — Choose another"] --> UploadUI
    FormatCheck -- Yes --> Uploading["Progress: Uploading image..."]
    Uploading --> UpOK{"Upload succeeded?"}
    UpOK -- No --> UpErr["Error: Upload Failed — Retry or Cancel"] --> UploadUI
    UpOK -- Yes --> QualCheck{"Clear single front-facing lighting?"}
    QualCheck -- "Warning" --> QualWarn["Warning: Low light / crop risk — Proceed anyway or Replace"]
    QualWarn --> Adjust
    QualCheck -- "Good" --> Adjust["Preview + Crop / Reposition / Rotate / Delete Photo"]
    Adjust --> DelCheck{"User clicks Delete Photo?"}
    DelCheck -- Yes --> Deleted(["Photo deleted permanently — Return to Upload"])
    DelCheck -- No --> ConfirmPhoto["User clicks 'Confirm Photo'"]
    ConfirmPhoto --> PickOutfit["Select / Confirm Clothing & Colour in Right Panel"]
    PickOutfit --> GenStart["Click 'Generate Try-On' (Async Job)"]
    GenStart --> GenOK{"Generation succeeded?"}
    GenOK -- No --> GenErr["AI Generation Failed — Retry / Adjust Photo / Switch to AI Model"] --> Adjust
    GenOK -- Yes --> Result["Display Original vs. Result + Before/After Slider + Fit Disclaimer"]
    Result --> PostAction{"Next action?"}
    PostAction -- "Regenerate" --> GenStart
    PostAction -- "Try Another Outfit" --> PickOutfit
    PostAction -- "Download" --> Downloaded(["Downloaded Result"])
    PostAction -- "Save Look" --> SavedLook(["Success: Saved to 'My Virtual Looks'"])
```

---

## Flow 7 (Flow B): Virtual Try-On — AI-Generated Model

- **Entry Point:** `/virtual-try-on` Landing Page (`Generate AI Model`) OR Fashion PDP (`Try It On with AI` → `Generate AI Model`).
- **User Actions:** Chooses `Generate AI Model` → sets inclusive preferences (`Model Presentation`, `Skin Tone`, `Hairstyle`, `Hair Colour`, `General Appearance`, `Body Proportions`, `Height Range`) → clicks `Generate Model` → previews & confirms model → selects clothing & colour → clicks `Generate Try-On` → inspects result → saves look or swaps outfit.
- **System Response:** Generates diverse representative AI model preview without identity assumptions, keeps model active across multi-outfit swaps, renders try-on progress & result with visual-approximation disclaimer.
- **Error States:** Model generation timeout/failure with retry; incompatible category guard (e.g. cannot stack two dresses simultaneously).
- **Success State:** Representative look generated and saved in `My Virtual Looks`.

```mermaid
flowchart TD
    Start(["Start: Virtual Try-On"]) --> PickMode["Select 'Generate AI Model'"]
    PickMode --> Prefs[/"Customize: Presentation, Skin Tone, Hair, Proportions, Height"/]
    Prefs --> GenModel["Click 'Generate Model'"]
    GenModel --> ModelOK{"Model generated?"}
    ModelOK -- No --> ModelErr["Show Model Generation Error + Retry"] --> Prefs
    ModelOK -- Yes --> PreviewModel["Preview Generated AI Model"]
    PreviewModel --> ModelDecision{"Confirm Model or Edit?"}
    ModelDecision -- "Edit Preferences" --> Prefs
    ModelDecision -- "Confirm Model" --> Studio["Studio Loaded with Confirmed Model"]
    Studio --> SelectCloth["Select Fashion Category, Outfit & Colour Variant"]
    SelectCloth --> GenTryOn["Click 'Generate Try-On'"]
    GenTryOn --> TryOnOK{"Try-On succeeded?"}
    TryOnOK -- No --> TryOnErr["AI Generation Failed — Retry or Change Outfit"] --> SelectCloth
    TryOnOK -- Yes --> ResultView["View Before/After Slider, Zoom & Fit Approximation Notice"]
    ResultView --> Next{"Next action?"}
    Next -- "Try Another Outfit" --> SelectCloth
    Next -- "Save Look" --> Saved(["Success: Saved to 'My Virtual Looks'"])
```
