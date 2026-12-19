import React, { useMemo, useState } from 'react';
import {
  ArrowRight,
  BookOpen,
  CheckCircle2,
  Laptop,
  ShieldCheck,
  Shirt,
  Sofa,
  Sparkles,
  TrendingDown,
} from 'lucide-react';
import { PRODUCTS, type Product } from '../data/products';
import { ProductCard } from '../components/ProductCard';
import { BeforeAfterSlider, DEFAULT_AI_MODEL_PREFS, ProductArtwork, renderAiModelCanvas } from '../components/Visuals';
import { formatINR } from '../utils/formatters';

interface HomeViewProps {
  compareIds: string[];
  wishlistIds: string[];
  recentlyViewedIds: string[];
  budgetCap: number;
  onSearchSubmit: (q: string) => void;
  onNavigate: (route: string) => void;
  onOpenProduct: (id: string) => void;
  onToggleCompare: (id: string) => void;
  onToggleWishlist: (id: string) => void;
  onTryOnProduct: (id: string) => void;
  onOpenExplainModal: (product: Product) => void;
  onOpenPreferences: () => void;
}

const DOMAIN_TILES = [
  { label: 'Electronics', sub: 'iPhones, Laptops, ANC Audio', route: 'explore:electronics', icon: Laptop },
  { label: 'Fashion', sub: 'Dresses, Kurtis, Blazers, Shoes', route: 'explore:fashion', icon: Shirt },
  { label: 'Home & Furniture', sub: 'Fridges, Tables & Appliances', route: 'explore:home', icon: Sofa },
  { label: 'Beauty & Care', sub: 'Skincare, Serums & More', route: 'explore:beauty', icon: Sparkles },
  { label: 'Books & More', sub: 'Books, Fitness & Daily Gear', route: 'explore:other', icon: BookOpen },
];

export function HomeView({
  compareIds,
  wishlistIds,
  recentlyViewedIds,
  onSearchSubmit,
  onNavigate,
  onOpenProduct,
  onToggleCompare,
  onToggleWishlist,
  onTryOnProduct,
  onOpenExplainModal,
}: HomeViewProps) {
  const [heroPrompt, setHeroPrompt] = useState('');

  const demoTryOnImages = useMemo(() => {
    if (typeof document === 'undefined') return { before: '', after: '' };
    const kurti = PRODUCTS.find((p) => p.id === 'fash-burgundy-silk-kurti');
    return {
      before: renderAiModelCanvas(DEFAULT_AI_MODEL_PREFS),
      after: renderAiModelCanvas(DEFAULT_AI_MODEL_PREFS, kurti?.garmentOverlay, '#531B24'),
    };
  }, []);

  const partyDress = PRODUCTS.find((p) => p.id === 'fash-black-party-dress')!;
  const iphone = PRODUCTS.find((p) => p.id === 'elec-iphone-16')!;
  const deals = PRODUCTS.filter((p) => p.isDeal).slice(0, 4);
  const fashionClothing = PRODUCTS.filter((p) => p.domain === 'fashion' && p.tryOnEligible).slice(0, 4);
  const recentlyViewed = recentlyViewedIds
    .map((id) => PRODUCTS.find((p) => p.id === id))
    .filter(Boolean) as Product[];

  return (
    <div>
      {/* UNIVERSAL HERO SECTION */}
      <section className="section-beige" style={{ padding: '40px 0' }}>
        <div className="container">
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: 32, alignItems: 'center' }}>
            <div>
              <span className="badge badge-brand" style={{ marginBottom: 12 }}>
                <Sparkles size={12} /> Universal Shopping Discovery &amp; Price Comparison
              </span>
              <h1 style={{ fontSize: 'clamp(28px, 4vw, 44px)', lineHeight: 1.12, marginBottom: 12 }}>
                Shop Smarter. Compare Better. Buy Confidently.
              </h1>
              <p style={{ fontSize: 15, maxWidth: 540, marginBottom: 20 }}>
                Search ANY product across Amazon India, Flipkart, Myntra, Meesho, Ajio, Nykaa, Croma, Reliance Digital &amp; Tata CLiQ. Compare specs, read AI review summaries, track prices—and virtually try clothing before you buy.
              </p>

              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  onSearchSubmit(heroPrompt || 'Best laptop for coding under ₹60,000');
                }}
                style={{ display: 'flex', gap: 8, maxWidth: 540, marginBottom: 14, flexWrap: 'wrap' }}
              >
                <input
                  type="text"
                  className="input"
                  style={{ flex: 1, minWidth: 220, background: 'var(--bg-main)' }}
                  value={heroPrompt}
                  onChange={(e) => setHeroPrompt(e.target.value)}
                  placeholder="Try: iPhone 16 128GB, Black party dress, Fridge <₹30k..."
                />
                <button type="submit" className="btn btn-primary">Search All Stores</button>
              </form>

              <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
                {['iPhone 16 128GB', 'Black party wear dress under ₹2,000', 'Best refrigerator under ₹30,000', 'Skincare products for oily skin'].map((q) => (
                  <button key={q} type="button" className="chip" style={{ minHeight: 30, fontSize: 12 }} onClick={() => onSearchSubmit(q)}>
                    {q}
                  </button>
                ))}
              </div>
            </div>

            {/* Live Cross-Platform Comparison Spotlight (Universal Proof) */}
            <div className="card" style={{ padding: 20, display: 'grid', gap: 14 }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <strong style={{ fontSize: 14.5 }}>Cross-Platform Price Comparison Preview</strong>
                <span className="badge badge-beige">Illustrative Prices</span>
              </div>

              <div className="card-beige" style={{ padding: 12 }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', fontWeight: 700, fontSize: 13.5, marginBottom: 8 }}>
                  <span>{partyDress.name}</span>
                  <button type="button" style={{ border: 'none', background: 'none', color: '#531B24', fontWeight: 700, cursor: 'pointer' }} onClick={() => onOpenProduct(partyDress.id)}>
                    Compare 5 Stores →
                  </button>
                </div>
                <div style={{ display: 'grid', gap: 4, fontSize: 12.5 }}>
                  {partyDress.sellers.slice(0, 4).map((s, idx) => (
                    <div key={s.seller} style={{ display: 'flex', justifyContent: 'space-between' }}>
                      <span>{s.seller} · {s.sellerProductTitle || partyDress.category}</span>
                      <strong className="tabular" style={{ color: idx === 0 ? 'var(--semantic-success)' : 'var(--text-primary)' }}>
                        {formatINR(s.price)}
                      </strong>
                    </div>
                  ))}
                </div>
              </div>

              <div className="card-beige" style={{ padding: 12 }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', fontWeight: 700, fontSize: 13.5, marginBottom: 8 }}>
                  <span>{iphone.name}</span>
                  <button type="button" style={{ border: 'none', background: 'none', color: '#531B24', fontWeight: 700, cursor: 'pointer' }} onClick={() => onOpenProduct(iphone.id)}>
                    Compare 5 Stores →
                  </button>
                </div>
                <div style={{ display: 'grid', gap: 4, fontSize: 12.5 }}>
                  {iphone.sellers.slice(0, 3).map((s, idx) => (
                    <div key={s.seller} style={{ display: 'flex', justifyContent: 'space-between' }}>
                      <span>{s.seller} · {s.deliveryNote}</span>
                      <strong className="tabular" style={{ color: idx === 0 ? 'var(--semantic-success)' : 'var(--text-primary)' }}>
                        {formatINR(s.price)}
                      </strong>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* UNIVERSAL 5-CATEGORY BAR */}
      <section style={{ padding: '28px 0 16px' }}>
        <div className="container">
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))', gap: 14 }}>
            {DOMAIN_TILES.map((cat) => {
              const Icon = cat.icon;
              return (
                <button
                  key={cat.label}
                  type="button"
                  onClick={() => onNavigate(cat.route)}
                  className="card card-interactive"
                  style={{ padding: '16px 14px', display: 'flex', alignItems: 'center', gap: 12, textAlign: 'left', cursor: 'pointer' }}
                >
                  <div style={{ width: 42, height: 42, borderRadius: 12, background: 'var(--bg-secondary)', color: 'var(--brand-burgundy)', display: 'grid', placeItems: 'center', flexShrink: 0 }}>
                    <Icon size={20} />
                  </div>
                  <div>
                    <div style={{ fontSize: 14, fontWeight: 700, color: 'var(--text-primary)' }}>{cat.label}</div>
                    <div style={{ fontSize: 12 }}>{cat.sub}</div>
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* TODAY'S BEST DEALS & PRICE DROPS (ALL CATEGORIES) */}
      <section style={{ padding: '24px 0 40px' }}>
        <div className="container">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', marginBottom: 18, flexWrap: 'wrap', gap: 10 }}>
            <div>
              <h2 style={{ fontSize: 22, display: 'flex', alignItems: 'center', gap: 8 }}>
                <TrendingDown size={20} /> Today’s Top Cross-Store Deals &amp; Price Drops
              </h2>
              <p style={{ fontSize: 13.5 }}>Electronics, Home Appliances &amp; Fashion tracked across Indian retailers</p>
            </div>
            <button type="button" className="btn btn-outline btn-sm" onClick={() => onNavigate('explore')}>
              Explore All Categories <ArrowRight size={14} />
            </button>
          </div>

          <div className="grid-4">
            {deals.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                inCompare={compareIds.includes(product.id)}
                inWishlist={wishlistIds.includes(product.id)}
                onOpenProduct={onOpenProduct}
                onToggleCompare={onToggleCompare}
                onToggleWishlist={onToggleWishlist}
                onTryOn={onTryOnProduct}
                onExplainMatch={onOpenExplainModal}
              />
            ))}
          </div>
        </div>
      </section>

      {/* CLOTHING ONLY: VIRTUAL TRY-ON STUDIO SPOTLIGHT */}
      <section className="section-beige" style={{ padding: '44px 0' }}>
        <div className="container">
          <div
            className="card"
            style={{
              padding: 'clamp(22px, 4vw, 38px)',
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
              gap: 32,
              alignItems: 'center',
            }}
          >
            <div>
              <span className="badge badge-brand" style={{ marginBottom: 12 }}>AI Virtual Try-On · Clothing Only</span>
              <h2 style={{ fontSize: 'clamp(24px, 3vw, 34px)', lineHeight: 1.15, marginBottom: 12 }}>
                Your Style. Your Choice. Try Before You Buy.
              </h2>
              <p style={{ fontSize: 14.5, marginBottom: 18 }}>
                For supported clothing (Kurtis, Dresses, Co-ord Sets, Blazers, Shirts), upload your photo or customize an AI model to preview the exact garment before clicking out to buy.
              </p>
              <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap', marginBottom: 14 }}>
                <button type="button" className="btn btn-primary" onClick={() => onNavigate('virtual-try-on')}>
                  Try It On Now <ArrowRight size={15} />
                </button>
                <button type="button" className="btn btn-outline" onClick={() => onNavigate('explore:fashion')}>
                  Browse Clothing
                </button>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: 8, fontSize: 12.5 }}>
                <ShieldCheck size={15} color="#531B24" />
                <span>Explicit consent · Instant photo deletion · Visual style approximation only</span>
              </div>
            </div>

            {demoTryOnImages.before && demoTryOnImages.after && (
              <BeforeAfterSlider
                beforeSrc={demoTryOnImages.before}
                afterSrc={demoTryOnImages.after}
                beforeLabel="Model"
                afterLabel="Wine Kurti"
              />
            )}
          </div>
        </div>
      </section>

      {/* CLOTHING TRY-ON PICKS */}
      <section style={{ padding: '40px 0' }}>
        <div className="container">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', marginBottom: 18, flexWrap: 'wrap', gap: 10 }}>
            <div>
              <h2 style={{ fontSize: 22 }}>Fashion Picks with AI Virtual Try-On</h2>
              <p style={{ fontSize: 13.5 }}>Click “Try It On” to preview the exact garment on your photo or custom model</p>
            </div>
            <button type="button" className="btn btn-outline btn-sm" onClick={() => onNavigate('explore:fashion')}>
              View All Fashion <ArrowRight size={14} />
            </button>
          </div>
          <div className="grid-4">
            {fashionClothing.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                inCompare={compareIds.includes(product.id)}
                inWishlist={wishlistIds.includes(product.id)}
                onOpenProduct={onOpenProduct}
                onToggleCompare={onToggleCompare}
                onToggleWishlist={onToggleWishlist}
                onTryOn={onTryOnProduct}
                onExplainMatch={onOpenExplainModal}
              />
            ))}
          </div>
        </div>
      </section>

      {/* RECENTLY VIEWED */}
      {recentlyViewed.length > 0 && (
        <section className="section-beige" style={{ padding: '32px 0' }}>
          <div className="container">
            <h2 style={{ fontSize: 20, marginBottom: 14 }}>Recently Viewed Products</h2>
            <div className="grid-4">
              {recentlyViewed.slice(0, 4).map((p) => (
                <button
                  key={p.id}
                  type="button"
                  onClick={() => onOpenProduct(p.id)}
                  className="card card-interactive"
                  style={{ padding: 12, display: 'flex', gap: 12, alignItems: 'center', textAlign: 'left', cursor: 'pointer' }}
                >
                  <div style={{ width: 64, height: 64, borderRadius: 8, overflow: 'hidden', flexShrink: 0 }}>
                    <ProductArtwork product={p} />
                  </div>
                  <div>
                    <div style={{ fontSize: 11, fontWeight: 700 }}>{p.brand}</div>
                    <div style={{ fontSize: 13, fontWeight: 600, color: 'var(--text-primary)' }}>{p.name}</div>
                    <div className="tabular" style={{ fontSize: 13.5, fontWeight: 700 }}>
                      {formatINR(Math.min(...p.sellers.map((s) => s.price)))}
                    </div>
                  </div>
                </button>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* TRUST STRIP */}
      <section style={{ padding: '28px 0' }}>
        <div className="container">
          <div className="grid-3">
            {[
              { title: 'Universal Price Transparency', desc: 'Compare Amazon, Flipkart, Myntra, Meesho, Ajio, Nykaa, Croma, Reliance Digital & Tata CLiQ.' },
              { title: 'Category-Smart Comparisons', desc: 'Electronics show CPU/RAM/Battery; Fashion shows Material/Fit/Sizes; Appliances show Capacity/Power.' },
              { title: 'Clothing-Only Try-On Guardrail', desc: 'AI Virtual Try-On appears strictly on eligible garments—never forced onto phones, laptops, or skincare.' },
            ].map((item) => (
              <div key={item.title} style={{ display: 'flex', gap: 10, alignItems: 'flex-start' }}>
                <CheckCircle2 size={18} color="#531B24" style={{ flexShrink: 0, marginTop: 2 }} />
                <div>
                  <div style={{ fontWeight: 700, fontSize: 14, color: 'var(--text-primary)' }}>{item.title}</div>
                  <div style={{ fontSize: 12.5 }}>{item.desc}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
