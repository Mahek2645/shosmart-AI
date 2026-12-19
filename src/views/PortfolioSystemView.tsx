import React, { useState } from 'react';
import { Check, Layers, LayoutGrid, Palette, TestTube2 } from 'lucide-react';

export function PortfolioSystemView() {
  const [tab, setTab] = useState<'tokens' | 'wireframes' | 'testing' | 'case-study'>('tokens');
  const [btnStateDemo, setBtnStateDemo] = useState<'default' | 'loading' | 'success' | 'error'>('default');

  const palette = [
    { name: 'Primary Burgundy', hex: '#531B24', role: 'Primary CTAs, H1–H3 Headings, Active Nav, Focus Ring', ratio: '11.55:1 vs Warm Ivory (AAA)' },
    { name: 'Deep Wine', hex: '#6A2931', role: 'Body Text, Hover/Active States, Secondary Labels', ratio: '9.07:1 vs Warm Ivory (AAA)' },
    { name: 'Warm Taupe', hex: '#C6B7A2', role: 'Card Hairlines, Table Dividers (Decorative Only)', ratio: '6.90:1 vs Burgundy' },
    { name: 'Soft Beige', hex: '#E7D8C3', role: 'Secondary Section Bands, Input Surfaces, Highlight Cells', ratio: '9.68:1 w/ Burgundy text' },
    { name: 'Warm Ivory', hex: '#F3ECE2', role: 'Main App Canvas, Card Surfaces, Text on Dark', ratio: 'Base Light Surface' },
  ];

  return (
    <div className="container" style={{ padding: '32px 24px 72px' }}>
      <div style={{ marginBottom: 24 }}>
        <span className="badge badge-brand" style={{ marginBottom: 8 }}>Portfolio Documentation &amp; Design System</span>
        <h1 style={{ fontSize: 30, marginBottom: 6 }}>ShopSmart AI — Brand System, Wireframes &amp; Case Study</h1>
        <p style={{ fontSize: 14.5 }}>
          Interactive inspection of our Official Five-Colour Brand System, 8-state component variants, grayscale wireframes, and 9-task usability protocol.
        </p>
      </div>

      <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', marginBottom: 24 }}>
        {[
          { id: 'tokens', label: 'Design System & States', icon: Palette },
          { id: 'wireframes', label: 'Grayscale Wireframes', icon: LayoutGrid },
          { id: 'testing', label: 'Usability Testing (9 Tasks)', icon: TestTube2 },
          { id: 'case-study', label: 'Case Study Summary', icon: Layers },
        ].map((t) => {
          const Icon = t.icon;
          return (
            <button
              key={t.id}
              type="button"
              className={`chip ${tab === t.id ? 'active' : ''}`}
              onClick={() => setTab(t.id as typeof tab)}
            >
              <Icon size={14} /> {t.label}
            </button>
          );
        })}
      </div>

      {tab === 'tokens' && (
        <div style={{ display: 'grid', gap: 24 }}>
          <div className="card" style={{ padding: 24 }}>
            <h2 style={{ fontSize: 20, marginBottom: 14 }}>Official Five-Colour Brand Palette (WCAG 2.2 AA Verified)</h2>
            <div className="grid-3">
              {palette.map((c) => (
                <div key={c.hex} className="card-beige" style={{ padding: 14, display: 'grid', gap: 8 }}>
                  <div style={{ height: 56, borderRadius: 10, background: c.hex, border: '1px solid rgba(83,27,36,0.2)' }} />
                  <div style={{ display: 'flex', justifyContent: 'space-between', fontWeight: 700, color: 'var(--text-primary)' }}>
                    <span>{c.name}</span>
                    <code>{c.hex}</code>
                  </div>
                  <div style={{ fontSize: 12.5 }}>{c.role}</div>
                  <span className="badge badge-success" style={{ width: 'fit-content' }}>{c.ratio}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="card" style={{ padding: 24 }}>
            <h2 style={{ fontSize: 20, marginBottom: 14 }}>Interactive Component Variants (All 8 States)</h2>
            <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap', alignItems: 'center', marginBottom: 16 }}>
              <button type="button" className="btn btn-primary" onClick={() => setBtnStateDemo('default')}>Default</button>
              <button type="button" className="btn btn-primary" style={{ background: '#6A2931' }}>Hover / Active</button>
              <button type="button" className="btn btn-outline" style={{ outline: '2px solid #531B24', outlineOffset: 2 }}>Focus Ring</button>
              <button type="button" className="btn btn-primary" disabled>Disabled</button>
              <button type="button" className="btn btn-secondary" onClick={() => setBtnStateDemo('loading')}>
                {btnStateDemo === 'loading' ? 'Loading...' : 'Trigger Loading'}
              </button>
              <span className="badge badge-success"><Check size={12} /> Success State</span>
              <span className="badge badge-error">Error Validation State</span>
            </div>
            <div className="grid-2">
              <div>
                <label style={{ fontSize: 13, fontWeight: 600, display: 'block', marginBottom: 6 }}>Input Default / Focus</label>
                <input className="input" defaultValue="Best laptop under ₹60,000" />
              </div>
              <div>
                <label style={{ fontSize: 13, fontWeight: 600, display: 'block', marginBottom: 6, color: 'var(--semantic-error)' }}>Input Error State</label>
                <input className="input" style={{ borderColor: '#9E1C28' }} defaultValue="invalid_file.exe" />
              </div>
            </div>
          </div>
        </div>
      )}

      {tab === 'wireframes' && (
        <div className="card" style={{ padding: 24 }}>
          <h2 style={{ fontSize: 20, marginBottom: 10 }}>Low-Fidelity Grayscale Wireframe Architecture (67 Screens)</h2>
          <p style={{ fontSize: 14, marginBottom: 18 }}>
            All 67 screens (Sections A–J) were wireframed in strict grayscale prior to applying the brand palette. Representative structural blueprints:
          </p>
          <div className="grid-2">
            <div className="wireframe-frame">
              <strong style={{ fontSize: 13 }}>WF-07 · Desktop Homepage (Grayscale)</strong>
              <div className="wireframe-box" style={{ padding: 10, marginTop: 8, fontSize: 12 }}>[Top Nav: Logo | Explore | AI | Try-On | Compare]</div>
              <div className="wireframe-box" style={{ padding: 18, marginTop: 8, textAlign: 'center', fontSize: 12 }}>[Hero H1 + Wide AI Search Input + Prompt Chips]</div>
              <div className="wireframe-box" style={{ padding: 14, marginTop: 8, fontSize: 12 }}>[Try-On Banner: Copy Left | Before/After Slider Right]</div>
              <div className="wireframe-box" style={{ padding: 12, marginTop: 8, fontSize: 12 }}>[4-Column Personalized &amp; Trending Cards]</div>
            </div>
            <div className="wireframe-frame">
              <strong style={{ fontSize: 13 }}>WF-45 · Virtual Try-On Studio (Grayscale)</strong>
              <div className="wireframe-box" style={{ padding: 10, marginTop: 8, fontSize: 12 }}>[Studio Header + Demo Mode Status + Exit]</div>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 8, marginTop: 8 }}>
                <div className="wireframe-box" style={{ padding: 24, fontSize: 12 }}>[Left: Photo / AI Model Canvas + Crop/Rotate]</div>
                <div className="wireframe-box" style={{ padding: 24, fontSize: 12 }}>[Right: Categories + Outfit Grid + Swatches]</div>
              </div>
              <div className="wireframe-box" style={{ padding: 10, marginTop: 8, fontSize: 12 }}>[Bottom Bar: Fit Disclaimer + Generate Try-On]</div>
            </div>
          </div>
        </div>
      )}

      {tab === 'testing' && (
        <div className="card" style={{ padding: 24 }}>
          <h2 style={{ fontSize: 20, marginBottom: 8 }}>Usability Testing Plan (5 Participants · 9 Tasks)</h2>
          <p style={{ fontSize: 13.5, marginBottom: 16 }}>
            Protocol designed to measure completion rate, time on task, navigation errors, confidence, and satisfaction—no fabricated results recorded.
          </p>
          <ol style={{ paddingLeft: 20, display: 'grid', gap: 8, fontSize: 14 }}>
            <li>Find a laptop under ₹60,000 for coding and light gaming.</li>
            <li>Compare three laptops side by side.</li>
            <li>Identify which laptop is best for coding using the AI Comparison Verdict.</li>
            <li>Read the AI review analysis (positive praise, complaints, and uncertainty disclaimer).</li>
            <li>Upload a personal photograph with privacy consent in Virtual Try-On Studio.</li>
            <li>Generate a customized inclusive AI model.</li>
            <li>Select a dress or kurti and generate a virtual try-on preview.</li>
            <li>Save a virtual look and set a price-drop alert.</li>
            <li>Locate the saved look inside Dashboard → My Virtual Looks and test image deletion.</li>
          </ol>
        </div>
      )}

      {tab === 'case-study' && (
        <div className="card" style={{ padding: 24, display: 'grid', gap: 14 }}>
          <h2 style={{ fontSize: 22 }}>ShopSmart AI — End-to-End Portfolio Case Study</h2>
          <p style={{ fontSize: 14.5 }}>
            <strong>Problem:</strong> Indian online shoppers juggle fragmented tabs across Amazon, Flipkart, Myntra, Ajio, and Croma to decode specs, verify review trustworthiness, validate MRP discounts, and guess how apparel will look on them.
          </p>
          <p style={{ fontSize: 14.5 }}>
            <strong>Solution:</strong> ShopSmart AI unifies explainable natural-language discovery, normalized 4-product comparisons, honest review &amp; price intelligence, and a dual-mode AI Virtual Try-On Studio under an accessible, editorial Warm Ivory &amp; Primary Burgundy design system.
          </p>
          <p style={{ fontSize: 14.5 }}>
            <strong>Artifacts Completed in Workspace:</strong> Phase 1 UX Research, 4 Proto-Personas, 6-Competitor Matrix, Problem &amp; HMW Framework, Phase 2 Sitemap, 7 Flowcharts, 67 Grayscale Wireframes, Phase 3 Design System Tokens, Phase 4 Live Responsive App &amp; Try-On API, and Phase 5 Testing Plan.
          </p>
        </div>
      )}
    </div>
  );
}
