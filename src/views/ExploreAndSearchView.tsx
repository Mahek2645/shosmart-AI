import React, { useEffect, useMemo, useState } from 'react';
import { Camera, Filter, LayoutGrid, List, Mic, RotateCcw, Search, SlidersHorizontal, Sparkles } from 'lucide-react';
import { ALL_PLATFORMS, PRODUCTS, UNIVERSAL_CATEGORIES, type PlatformName, type Product, type ProductDomain } from '../data/products';
import { ProductCard } from '../components/ProductCard';
import { ProductArtwork } from '../components/Visuals';
import { formatINR } from '../utils/formatters';

interface ExploreAndSearchViewProps {
  initialQuery: string;
  initialFilter?: string;
  compareIds: string[];
  wishlistIds: string[];
  onOpenProduct: (id: string) => void;
  onToggleCompare: (id: string) => void;
  onToggleWishlist: (id: string) => void;
  onTryOnProduct: (id: string) => void;
  onOpenExplainModal: (product: Product) => void;
  onOpenAssistant: (q: string) => void;
}

const SPELL_FIXES: Record<string, string> = {
  iphon: 'iphone',
  refrigrator: 'refrigerator',
  fridg: 'refrigerator',
  hedphone: 'headphones',
  headfone: 'headphones',
  laptp: 'laptop',
  skncare: 'skincare',
};

export function ExploreAndSearchView({
  initialQuery,
  initialFilter,
  compareIds,
  wishlistIds,
  onOpenProduct,
  onToggleCompare,
  onToggleWishlist,
  onTryOnProduct,
  onOpenExplainModal,
  onOpenAssistant,
}: ExploreAndSearchViewProps) {
  const [query, setQuery] = useState(initialQuery);
  const [domainTab, setDomainTab] = useState<'all' | ProductDomain>('all');
  const [subCategory, setSubCategory] = useState<string>('All');
  const [selectedPlatforms, setSelectedPlatforms] = useState<PlatformName[]>([]);
  const [maxPrice, setMaxPrice] = useState<number>(85000);
  const [minRating, setMinRating] = useState<number>(4.0);
  const [minDiscount, setMinDiscount] = useState<number>(0);
  const [onlyTryOn, setOnlyTryOn] = useState<boolean>(false);
  const [sortBy, setSortBy] = useState<'match' | 'price-asc' | 'price-desc' | 'rating' | 'discount'>('match');
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');
  const [showMobileFilters, setShowMobileFilters] = useState(false);
  const [voiceNotice, setVoiceNotice] = useState('');
  const [imageModalOpen, setImageModalOpen] = useState(false);

  useEffect(() => {
    setQuery(initialQuery);
    if (initialQuery) {
      const q = initialQuery.toLowerCase();
      if (q.includes('2,000') || q.includes('2000')) setMaxPrice(2500);
      else if (q.includes('3,000') || q.includes('3000')) setMaxPrice(3500);
      else if (q.includes('5,000') || q.includes('5000')) setMaxPrice(5500);
      else if (q.includes('30,000') || q.includes('30000')) setMaxPrice(30000);
      else if (q.includes('60,000') || q.includes('60000')) setMaxPrice(60000);
      else setMaxPrice(85000);
    }
  }, [initialQuery]);

  useEffect(() => {
    if (!initialFilter) return;
    if (initialFilter === 'fashion' || initialFilter === 'fashion-women' || initialFilter === 'fashion-men') {
      setDomainTab('fashion');
      setSubCategory('All');
    } else if (initialFilter === 'electronics' || initialFilter === 'Laptops' || initialFilter === 'Audio') {
      setDomainTab('electronics');
      setSubCategory(initialFilter === 'Laptops' ? 'Laptops' : initialFilter === 'Audio' ? 'Headphones' : 'All');
    } else if (initialFilter === 'home') {
      setDomainTab('home');
      setSubCategory('All');
    } else if (initialFilter === 'beauty') {
      setDomainTab('beauty');
      setSubCategory('All');
    } else if (initialFilter === 'other') {
      setDomainTab('other');
      setSubCategory('All');
    }
  }, [initialFilter]);

  // Spelling correction detection
  const correctedQuery = useMemo(() => {
    let out = query;
    Object.entries(SPELL_FIXES).forEach(([bad, good]) => {
      if (out.toLowerCase().includes(bad)) {
        out = out.replace(new RegExp(bad, 'ig'), good);
      }
    });
    return out !== query ? out : null;
  }, [query]);

  const effectiveQuery = correctedQuery || query;

  const filtered = useMemo(() => {
    const q = effectiveQuery.trim().toLowerCase();
    let list = PRODUCTS.filter((p) => {
      const lowest = Math.min(...p.sellers.map((s) => s.price));
      const maxDisc = Math.max(...p.sellers.map((s) => s.discountPct || 0));
      if (lowest > maxPrice) return false;
      if (p.rating < minRating) return false;
      if (maxDisc < minDiscount) return false;
      if (onlyTryOn && !p.tryOnEligible) return false;
      if (domainTab !== 'all' && p.domain !== domainTab) return false;
      if (subCategory !== 'All' && p.category.toLowerCase() !== subCategory.toLowerCase()) return false;
      if (selectedPlatforms.length > 0 && !p.sellers.some((s) => selectedPlatforms.includes(s.seller))) return false;

      if (q) {
        const keywords = q
          .replace(/under|best|find|me|the|for|and|with|products|128gb|₹|,|\d+/g, ' ')
          .split(/\s+/)
          .filter((w) => w.length > 2);
        if (keywords.length > 0) {
          const hay = `${p.name} ${p.brand} ${p.category} ${p.domain} ${p.tagline} ${p.whyRecommended} ${p.specs.keyActives || ''} ${p.specs.skinType || ''} ${p.specs.performance || ''}`.toLowerCase();
          const anyHit = keywords.some((kw) => hay.includes(kw));
          if (!anyHit) return false;
        }
      }
      return true;
    });

    list = [...list].sort((a, b) => {
      const pa = Math.min(...a.sellers.map((s) => s.price));
      const pb = Math.min(...b.sellers.map((s) => s.price));
      const da = Math.max(...a.sellers.map((s) => s.discountPct || 0));
      const db = Math.max(...b.sellers.map((s) => s.discountPct || 0));
      if (sortBy === 'price-asc') return pa - pb;
      if (sortBy === 'price-desc') return pb - pa;
      if (sortBy === 'rating') return b.rating - a.rating;
      if (sortBy === 'discount') return db - da;
      return b.matchScoreBase - a.matchScoreBase;
    });

    return list;
  }, [effectiveQuery, domainTab, subCategory, selectedPlatforms, maxPrice, minRating, minDiscount, onlyTryOn, sortBy]);

  const activeSubcategories = useMemo(() => {
    if (domainTab === 'all') return ['All', 'Laptops', 'Smartphones', 'Headphones', 'Smartwatches', 'Kurtis', 'Dresses', 'Shoes', 'Kitchen Appliances', 'Skincare', 'Books'];
    return ['All', ...UNIVERSAL_CATEGORIES[domainTab].subcategories];
  }, [domainTab]);

  const triggerVoiceSearch = () => {
    const SpeechRec = (window as unknown as { SpeechRecognition?: new () => unknown; webkitSpeechRecognition?: new () => unknown }).SpeechRecognition
      || (window as unknown as { webkitSpeechRecognition?: new () => unknown }).webkitSpeechRecognition;
    if (!SpeechRec) {
      setVoiceNotice('Voice input preview: Try typing or click a sample prompt (browser SpeechRecognition unavailable here).');
      setTimeout(() => setVoiceNotice(''), 3500);
      return;
    }
    try {
      const rec = new SpeechRec() as { lang: string; onresult: (e: { results: ArrayLike<ArrayLike<{ transcript: string }>> }) => void; start: () => void };
      rec.lang = 'en-IN';
      rec.onresult = (e) => {
        const transcript = e.results[0]?.[0]?.transcript || '';
        if (transcript) setQuery(transcript);
      };
      rec.start();
      setVoiceNotice('Listening for voice query...');
    } catch {
      setVoiceNotice('Could not start microphone.');
    }
  };

  const resetAll = () => {
    setQuery('');
    setDomainTab('all');
    setSubCategory('All');
    setSelectedPlatforms([]);
    setMaxPrice(85000);
    setMinRating(4.0);
    setMinDiscount(0);
    setOnlyTryOn(false);
  };

  return (
    <div className="container" style={{ padding: '24px 24px 64px' }}>
      {/* Universal Search Bar with Voice & Image Search UI */}
      <div className="card" style={{ padding: 18, marginBottom: 20 }}>
        <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', alignItems: 'center' }}>
          <div style={{ flex: 1, minWidth: 240, position: 'relative' }}>
            <Search size={16} style={{ position: 'absolute', left: 14, top: 14, color: 'var(--text-primary)' }} />
            <input
              className="input"
              style={{ paddingLeft: 40, paddingRight: 86 }}
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search ANY product: iPhone 16, Black party dress, Refrigerator <₹30k, Oily skincare..."
              aria-label="Universal product search"
            />
            <div style={{ position: 'absolute', right: 8, top: 6, display: 'flex', gap: 4 }}>
              <button type="button" className="btn btn-outline btn-sm" style={{ minHeight: 32, padding: '0 8px' }} onClick={triggerVoiceSearch} title="Voice Search">
                <Mic size={14} />
              </button>
              <button type="button" className="btn btn-outline btn-sm" style={{ minHeight: 32, padding: '0 8px' }} onClick={() => setImageModalOpen(true)} title="Image-based Search">
                <Camera size={14} />
              </button>
            </div>
          </div>

          <button type="button" className="btn btn-primary btn-sm" onClick={() => onOpenAssistant(effectiveQuery || 'Help me compare products')}>
            <Sparkles size={14} /> Ask AI Assistant
          </button>
        </div>

        {voiceNotice && <div style={{ fontSize: 12.5, marginTop: 8, color: 'var(--brand-burgundy)', fontWeight: 600 }}>{voiceNotice}</div>}

        {correctedQuery && (
          <div style={{ fontSize: 12.5, marginTop: 8 }}>
            Showing results for <strong>“{correctedQuery}”</strong> (auto-corrected from “{query}”).
          </div>
        )}

        {/* Quick Universal Prompts */}
        <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap', marginTop: 12 }}>
          {[
            'Black party wear dress under ₹2,000',
            'iPhone 16 128GB',
            'Best laptop for coding under ₹60,000',
            'Best refrigerator under ₹30,000',
            'Skincare products for oily skin',
            'Sony wireless headphones',
          ].map((ex) => (
            <button key={ex} type="button" className="chip" style={{ minHeight: 30, fontSize: 12 }} onClick={() => setQuery(ex)}>
              {ex}
            </button>
          ))}
        </div>
      </div>

      {/* Universal 5-Domain Tabs */}
      <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', marginBottom: 12 }}>
        {[
          { key: 'all', label: 'All Categories' },
          { key: 'electronics', label: 'Electronics' },
          { key: 'fashion', label: 'Fashion' },
          { key: 'home', label: 'Home & Furniture' },
          { key: 'beauty', label: 'Beauty & Care' },
          { key: 'other', label: 'Books & More' },
        ].map((t) => (
          <button
            key={t.key}
            type="button"
            className={`chip ${domainTab === t.key ? 'active' : ''}`}
            onClick={() => {
              setDomainTab(t.key as typeof domainTab);
              setSubCategory('All');
            }}
          >
            {t.label}
          </button>
        ))}
      </div>

      {/* Subcategory Pills */}
      <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap', marginBottom: 20 }}>
        {activeSubcategories.map((sub) => (
          <button
            key={sub}
            type="button"
            className={`chip ${subCategory === sub ? 'active' : ''}`}
            style={{ minHeight: 30, padding: '4px 12px', fontSize: 12 }}
            onClick={() => setSubCategory(sub)}
          >
            {sub}
          </button>
        ))}
      </div>

      {/* Filter Sidebar + Results */}
      <div style={{ display: 'grid', gridTemplateColumns: 'minmax(240px, 270px) 1fr', gap: 24, alignItems: 'start' }} className="explore-layout">
        <style>{`
          @media (max-width: 900px) {
            .explore-layout { grid-template-columns: 1fr !important; }
            .desktop-filter-rail { display: ${showMobileFilters ? 'block' : 'none'}; }
          }
        `}</style>

        <aside className="card desktop-filter-rail" style={{ padding: 18, display: 'grid', gap: 16 }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <h3 style={{ fontSize: 15.5, display: 'flex', alignItems: 'center', gap: 6 }}><Filter size={15} /> Filters</h3>
            <button type="button" className="btn btn-outline btn-sm" onClick={resetAll}><RotateCcw size={12} /> Reset</button>
          </div>

          {/* Platform Filter */}
          <div>
            <div style={{ fontSize: 12.5, fontWeight: 700, marginBottom: 8, color: 'var(--text-primary)' }}>Shopping Platforms</div>
            <div style={{ display: 'grid', gap: 6 }}>
              {ALL_PLATFORMS.map((pl) => (
                <label key={pl} style={{ display: 'flex', alignItems: 'center', gap: 8, fontSize: 13, cursor: 'pointer' }}>
                  <input
                    type="checkbox"
                    checked={selectedPlatforms.includes(pl)}
                    onChange={() =>
                      setSelectedPlatforms((prev) => (prev.includes(pl) ? prev.filter((x) => x !== pl) : [...prev, pl]))
                    }
                    style={{ accentColor: '#531B24' }}
                  />
                  {pl}
                </label>
              ))}
            </div>
          </div>

          <div>
            <label htmlFor="price-range" style={{ display: 'block', fontSize: 12.5, fontWeight: 700, marginBottom: 6 }}>
              Max Price: {formatINR(maxPrice)}
            </label>
            <input
              id="price-range"
              type="range"
              min={500}
              max={85000}
              step={500}
              value={maxPrice}
              onChange={(e) => setMaxPrice(Number(e.target.value))}
              style={{ width: '100%', accentColor: '#531B24' }}
            />
          </div>

          <div>
            <label htmlFor="discount-sel" style={{ display: 'block', fontSize: 12.5, fontWeight: 700, marginBottom: 6 }}>Minimum Discount</label>
            <select id="discount-sel" className="select" value={minDiscount} onChange={(e) => setMinDiscount(Number(e.target.value))}>
              <option value={0}>Any discount</option>
              <option value={15}>15% off or more</option>
              <option value={25}>25% off or more</option>
              <option value={40}>40% off or more</option>
            </select>
          </div>

          <label style={{ display: 'flex', alignItems: 'center', gap: 8, fontSize: 13, fontWeight: 600, cursor: 'pointer' }}>
            <input type="checkbox" checked={onlyTryOn} onChange={(e) => setOnlyTryOn(e.target.checked)} style={{ accentColor: '#531B24' }} />
            Clothing with AI Try-On Only
          </label>
        </aside>

        <div>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 16, flexWrap: 'wrap', gap: 10 }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
              <button type="button" className="btn btn-secondary btn-sm" onClick={() => setShowMobileFilters((v) => !v)}>
                <SlidersHorizontal size={14} /> Filters
              </button>
              <span style={{ fontSize: 14, fontWeight: 600, color: 'var(--text-primary)' }}>
                {filtered.length} product{filtered.length === 1 ? '' : 's'} across platforms
              </span>
            </div>

            <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
              <button type="button" className={`btn btn-sm ${viewMode === 'grid' ? 'btn-primary' : 'btn-outline'}`} onClick={() => setViewMode('grid')} aria-label="Grid view">
                <LayoutGrid size={14} />
              </button>
              <button type="button" className={`btn btn-sm ${viewMode === 'list' ? 'btn-primary' : 'btn-outline'}`} onClick={() => setViewMode('list')} aria-label="List view">
                <List size={14} />
              </button>
              <select className="select" style={{ width: 'auto', minWidth: 175 }} value={sortBy} onChange={(e) => setSortBy(e.target.value as typeof sortBy)}>
                <option value="match">AI Relevance</option>
                <option value="price-asc">Price: Low to High</option>
                <option value="price-desc">Price: High to Low</option>
                <option value="rating">Highest Rated</option>
                <option value="discount">Highest Discount</option>
              </select>
            </div>
          </div>

          {filtered.length === 0 ? (
            <div className="card" style={{ padding: 36, textAlign: 'center' }}>
              <h3 style={{ fontSize: 19, marginBottom: 8 }}>No matches for those exact filters</h3>
              <p style={{ fontSize: 13.5, marginBottom: 16 }}>Try increasing your budget cap or clearing platform filters.</p>
              <button type="button" className="btn btn-primary btn-sm" onClick={resetAll}>Reset All Filters</button>
            </div>
          ) : viewMode === 'grid' ? (
            <div className="grid-3">
              {filtered.map((product) => (
                <ProductCard
                  key={product.id}
                  product={product}
                  inCompare={compareIds.includes(product.id)}
                  inWishlist={wishlistIds.includes(product.id)}
                  budgetCap={maxPrice < 85000 ? maxPrice : undefined}
                  onOpenProduct={onOpenProduct}
                  onToggleCompare={onToggleCompare}
                  onToggleWishlist={onToggleWishlist}
                  onTryOn={onTryOnProduct}
                  onExplainMatch={onOpenExplainModal}
                />
              ))}
            </div>
          ) : (
            <div style={{ display: 'grid', gap: 14 }}>
              {filtered.map((product) => {
                const best = [...product.sellers].sort((a, b) => a.price - b.price)[0];
                return (
                  <div key={product.id} className="card" style={{ padding: 16, display: 'flex', gap: 16, alignItems: 'center', flexWrap: 'wrap' }}>
                    <div style={{ width: 120, height: 100, borderRadius: 10, overflow: 'hidden', flexShrink: 0, cursor: 'pointer' }} onClick={() => onOpenProduct(product.id)}>
                      <ProductArtwork product={product} />
                    </div>
                    <div style={{ flex: 1, minWidth: 220 }}>
                      <span className="badge badge-beige" style={{ marginBottom: 4 }}>{product.brand} · {product.category}</span>
                      <h3 style={{ fontSize: 16, cursor: 'pointer' }} onClick={() => onOpenProduct(product.id)}>{product.name}</h3>
                      <p style={{ fontSize: 13 }}>{product.tagline}</p>
                      <div style={{ fontSize: 12, marginTop: 4 }}>
                        Compared on {product.sellers.map((s) => s.seller).join(', ')}
                      </div>
                    </div>
                    <div style={{ textAlign: 'right' }}>
                      <div className="tabular" style={{ fontSize: 22, fontWeight: 700, color: 'var(--text-primary)' }}>{formatINR(best.price)}</div>
                      <div style={{ fontSize: 12 }}>Lowest on {best.seller}</div>
                      <div style={{ display: 'flex', gap: 6, marginTop: 8, justifyContent: 'flex-end' }}>
                        <button type="button" className="btn btn-primary btn-sm" onClick={() => onOpenProduct(product.id)}>Compare Prices</button>
                        {product.tryOnEligible && (
                          <button type="button" className="btn btn-secondary btn-sm" onClick={() => onTryOnProduct(product.id)}>Try On AI</button>
                        )}
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </div>

      {/* Image Search Modal */}
      {imageModalOpen && (
        <div role="dialog" aria-modal="true" style={{ position: 'fixed', inset: 0, zIndex: 90, background: 'rgba(30, 12, 16, 0.72)', display: 'grid', placeItems: 'center', padding: 20 }}>
          <div className="card" style={{ width: '100%', maxWidth: 440, padding: 24 }}>
            <h3 style={{ fontSize: 18, marginBottom: 8 }}>Visual / Image-Based Search</h3>
            <p style={{ fontSize: 13.5, marginBottom: 14 }}>Upload a product photo or choose a sample visual query to match across Indian stores:</p>
            <div style={{ display: 'grid', gap: 8, marginBottom: 14 }}>
              {[
                { label: 'Match Wine Chanderi Kurti Photo', q: 'kurti' },
                { label: 'Match Smartphone / iPhone 16 Photo', q: 'iPhone 16' },
                { label: 'Match Running Shoe Photo', q: 'Nike running shoes' },
              ].map((s) => (
                <button
                  key={s.q}
                  type="button"
                  className="btn btn-secondary btn-sm"
                  onClick={() => {
                    setQuery(s.q);
                    setImageModalOpen(false);
                  }}
                >
                  {s.label}
                </button>
              ))}
            </div>
            <button type="button" className="btn btn-outline btn-sm" onClick={() => setImageModalOpen(false)}>Close</button>
          </div>
        </div>
      )}
    </div>
  );
}
