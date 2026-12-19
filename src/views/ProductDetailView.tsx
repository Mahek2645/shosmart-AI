import React, { useMemo, useState } from 'react';
import {
  ArrowLeft,
  Bell,
  Check,
  ExternalLink,
  GitCompare,
  Heart,
  Info,
  Maximize2,
  Sparkles,
  Star,
  TrendingDown,
  X,
} from 'lucide-react';
import type { Product } from '../data/products';
import { formatINR, formatRelativeTime } from '../utils/formatters';
import { ProductArtwork } from '../components/Visuals';

interface ProductDetailViewProps {
  product: Product;
  inCompare: boolean;
  inWishlist: boolean;
  onBack: () => void;
  onToggleCompare: (id: string) => void;
  onToggleWishlist: (id: string) => void;
  onTryOn: (id: string, colorName?: string, colorHex?: string) => void;
  onSavePriceAlert: (productId: string, targetPrice: number) => void;
  onOpenExplainModal: (product: Product) => void;
}

export function ProductDetailView({
  product,
  inCompare,
  inWishlist,
  onBack,
  onToggleCompare,
  onToggleWishlist,
  onTryOn,
  onSavePriceAlert,
  onOpenExplainModal,
}: ProductDetailViewProps) {
  const [activeTab, setActiveTab] = useState<'specs' | 'reviews' | 'price'>('reviews');
  const [selectedColorIdx, setSelectedColorIdx] = useState(0);
  const [selectedSize, setSelectedSize] = useState<string>(product.specs.sizes?.[1] || '');
  const [selectedSellerIdx, setSelectedSellerIdx] = useState(0);
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [alertModalOpen, setAlertModalOpen] = useState(false);
  const [reviewFilter, setReviewFilter] = useState<'all' | 'positive' | 'negative'>('all');

  const sortedSellers = useMemo(() => [...product.sellers].sort((a, b) => a.price - b.price), [product.sellers]);
  const activeOffer = sortedSellers[selectedSellerIdx] || sortedSellers[0];
  const bestOffer = sortedSellers[0];
  const [targetPrice, setTargetPrice] = useState<string>(String(Math.round(bestOffer.price * 0.92)));
  const selectedColor = product.colors[selectedColorIdx] || product.colors[0];

  const chartGeometry = useMemo(() => {
    if (!product.priceHistoryVerified || product.priceHistory.length < 2) return null;
    const prices = product.priceHistory.map((p) => p.price);
    const min = Math.min(...prices) - 500;
    const max = Math.max(...prices) + 500;
    const w = 520;
    const h = 160;
    const padX = 28;
    const padY = 20;
    const pts = product.priceHistory.map((pt, i) => {
      const x = padX + (i / (product.priceHistory.length - 1)) * (w - padX * 2);
      const y = h - padY - ((pt.price - min) / (max - min || 1)) * (h - padY * 2);
      return { ...pt, x, y };
    });
    const pathD = pts.map((p, i) => `${i === 0 ? 'M' : 'L'} ${p.x.toFixed(1)} ${p.y.toFixed(1)}`).join(' ');
    return {
      pts,
      pathD,
      low: Math.min(...prices),
      avg: Math.round(prices.reduce((a, b) => a + b, 0) / prices.length),
    };
  }, [product]);

  const specRows: [string, string | undefined, string?][] = [
    ['Brand', product.brand],
    ['Processor / Tech', product.specs.processor, 'CPU generation and core count govern sustained compile and multitasking speed.'],
    ['RAM', product.specs.ram, '16GB is recommended for modern IDEs, Docker, and smooth browser multitasking.'],
    ['Storage', product.specs.storage],
    ['Battery', product.specs.battery],
    ['Display', product.specs.display],
    ['Camera', product.specs.camera],
    ['Performance', product.specs.performance],
    ['Material / Fabric', product.specs.material],
    ['Fit & Silhouette', product.specs.fit],
    ['Care Instructions', product.specs.care],
    ['Capacity', product.specs.capacity],
    ['Power / Energy Rating', product.specs.powerConsumption],
    ['Dimensions', product.specs.dimensions],
    ['Skin Type', product.specs.skinType],
    ['Key Actives', product.specs.keyActives],
    ['Volume', product.specs.volume],
    ['Warranty / Returns', product.specs.warranty],
  ];

  return (
    <div className="container" style={{ padding: '20px 24px 72px' }}>
      {/* Breadcrumb Bar (Myntra/Amazon Familiarity) */}
      <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 18, fontSize: 13 }}>
        <button type="button" className="btn btn-outline btn-sm" onClick={onBack}>
          <ArrowLeft size={14} /> Back
        </button>
        <span style={{ opacity: 0.75 }}>
          Home / {product.domain === 'electronics' ? 'Electronics' : product.domain === 'fashion' ? 'Fashion' : product.domain === 'home' ? 'Home & Furniture' : product.domain === 'beauty' ? 'Beauty & Care' : 'Other'} / {product.category} / <strong style={{ color: 'var(--text-primary)' }}>{product.brand}</strong>
        </span>
      </div>

      {/* MYNTRA / AMAZON 2-COLUMN BUY BOX */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(310px, 1fr))', gap: 32, alignItems: 'start', marginBottom: 32 }}>
        {/* Left: Vertical Thumbnails + Main Stage */}
        <div style={{ display: 'flex', gap: 12 }}>
          <div className="desktop-only" style={{ display: 'grid', gap: 10, width: 72, alignContent: 'start' }}>
            {product.colors.map((c, idx) => (
              <button
                key={c.name}
                type="button"
                onClick={() => setSelectedColorIdx(idx)}
                style={{
                  width: 72,
                  height: 78,
                  padding: 4,
                  borderRadius: 10,
                  border: selectedColorIdx === idx ? '2px solid #531B24' : '1px solid var(--border-subtle)',
                  background: '#FAF6F0',
                  cursor: 'pointer',
                }}
              >
                <ProductArtwork product={product} selectedColorHex={c.hex} />
              </button>
            ))}
          </div>

          <div style={{ flex: 1 }}>
            <div
              style={{
                position: 'relative',
                aspectRatio: '4 / 4.1',
                borderRadius: 16,
                background: '#EAE0D2',
                border: '1px solid var(--border-subtle)',
                overflow: 'hidden',
              }}
            >
              <ProductArtwork product={product} selectedColorHex={selectedColor?.hex} />
              <button
                type="button"
                className="btn btn-secondary btn-sm"
                onClick={() => setLightboxOpen(true)}
                style={{ position: 'absolute', bottom: 14, right: 14 }}
              >
                <Maximize2 size={14} /> Zoom
              </button>
            </div>
          </div>
        </div>

        {/* Right: Clean Scannable Buy Box */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
          <div>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 8, marginBottom: 4 }}>
              <span style={{ fontSize: 13, fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.06em', color: 'var(--text-primary)' }}>
                {product.brand}
              </span>
              <button
                type="button"
                className="badge badge-brand"
                style={{ border: 'none', cursor: 'pointer' }}
                onClick={() => onOpenExplainModal(product)}
              >
                <Sparkles size={11} /> {product.matchScoreBase}% AI Match · Why?
              </button>
            </div>
            <h1 style={{ fontSize: 'clamp(22px, 2.8vw, 28px)', lineHeight: 1.2 }}>{product.name}</h1>
            <p style={{ fontSize: 14.5, marginTop: 4 }}>{product.tagline}</p>
          </div>

          {/* Rating Pill */}
          <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
            <span
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: 5,
                padding: '4px 10px',
                borderRadius: 8,
                border: '1px solid var(--border-subtle)',
                background: 'var(--bg-secondary)',
                fontWeight: 700,
                fontSize: 13,
                color: 'var(--text-primary)',
              }}
            >
              {product.rating} <Star size={13} fill="#531B24" /> | {product.reviewCount.toLocaleString('en-IN')} Verified Reviews
            </span>
          </div>

          <hr style={{ border: 'none', borderTop: '1px solid var(--border-subtle)', margin: '2px 0' }} />

          {/* Price & Clickable Cross-Platform Offers */}
          <div>
            <div style={{ display: 'flex', alignItems: 'baseline', gap: 10, flexWrap: 'wrap' }}>
              <span className="tabular" style={{ fontSize: 30, fontWeight: 700, color: 'var(--text-primary)' }}>
                {formatINR(activeOffer.price)}
              </span>
              {activeOffer.originalPrice && (
                <span className="tabular" style={{ fontSize: 15, textDecoration: 'line-through', opacity: 0.7 }}>
                  {formatINR(activeOffer.originalPrice)}
                </span>
              )}
              {activeOffer.discountPct && (
                <span className="badge badge-warning">{activeOffer.discountPct}% OFF</span>
              )}
              <span className="badge badge-success">
                {activeOffer.seller === bestOffer.seller ? `Lowest on ${activeOffer.seller}` : `Listed on ${activeOffer.seller}`}
              </span>
            </div>
            <div style={{ fontSize: 12, marginTop: 4 }}>
              {activeOffer.deliveryNote} · Shipping: {activeOffer.shippingCharge || 'Free'} · Updated {formatRelativeTime(activeOffer.lastUpdatedMins)}
            </div>

            <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', marginTop: 12 }}>
              {sortedSellers.map((offer, idx) => (
                <button
                  key={offer.seller}
                  type="button"
                  onClick={() => setSelectedSellerIdx(idx)}
                  style={{
                    padding: '8px 12px',
                    borderRadius: 10,
                    border: selectedSellerIdx === idx ? '2px solid #531B24' : '1px solid var(--border-subtle)',
                    background: selectedSellerIdx === idx ? 'var(--bg-secondary)' : '#FAF6F0',
                    cursor: 'pointer',
                    textAlign: 'left',
                  }}
                >
                  <div style={{ fontSize: 11.5, fontWeight: 700, color: 'var(--text-primary)' }}>{offer.seller}</div>
                  <div className="tabular" style={{ fontSize: 13.5, fontWeight: 700 }}>{formatINR(offer.price)}</div>
                  {offer.discountPct && <div style={{ fontSize: 10.5 }}>{offer.discountPct}% off</div>}
                </button>
              ))}
            </div>
          </div>

          {/* Color Swatches */}
          <div>
            <div style={{ fontSize: 12.5, fontWeight: 700, textTransform: 'uppercase', marginBottom: 8 }}>
              Colour: <span style={{ color: 'var(--text-primary)' }}>{selectedColor?.name}</span>
            </div>
            <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
              {product.colors.map((c, idx) => (
                <button
                  key={c.name}
                  type="button"
                  className={`chip ${selectedColorIdx === idx ? 'active' : ''}`}
                  onClick={() => setSelectedColorIdx(idx)}
                >
                  <span style={{ width: 13, height: 13, borderRadius: '50%', background: c.hex, border: '1px solid rgba(0,0,0,0.2)' }} />
                  {c.name}
                </button>
              ))}
            </div>
          </div>

          {/* Myntra-style Size Selector Pills (Fashion) */}
          {product.specs.sizes && (
            <div>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 8 }}>
                <span style={{ fontSize: 12.5, fontWeight: 700, textTransform: 'uppercase' }}>Select Size</span>
                <span style={{ fontSize: 12 }}>Fit: {product.specs.fit}</span>
              </div>
              <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
                {product.specs.sizes.map((sz) => (
                  <button
                    key={sz}
                    type="button"
                    onClick={() => setSelectedSize(sz)}
                    style={{
                      minWidth: 52,
                      height: 42,
                      padding: '0 12px',
                      borderRadius: 10,
                      border: selectedSize === sz ? '2px solid #531B24' : '1px solid var(--border-subtle)',
                      background: selectedSize === sz ? '#531B24' : '#FAF6F0',
                      color: selectedSize === sz ? '#F3ECE2' : '#531B24',
                      fontWeight: 700,
                      fontSize: 13,
                      cursor: 'pointer',
                    }}
                  >
                    {sz}
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Primary Buy + Try-On Action Stack */}
          <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap', paddingTop: 6 }}>
            {product.tryOnEligible && (
              <button
                type="button"
                className="btn btn-primary"
                style={{ flex: 1, minWidth: 190 }}
                onClick={() => onTryOn(product.id, selectedColor?.name, selectedColor?.hex)}
              >
                <Sparkles size={16} /> Try It On with AI
              </button>
            )}
            <a
              href={activeOffer.url}
              target="_blank"
              rel="noopener noreferrer"
              className={`btn ${product.tryOnEligible ? 'btn-secondary' : 'btn-primary'}`}
              style={{ flex: 1, minWidth: 190 }}
            >
              Buy on {activeOffer.seller} <ExternalLink size={15} />
            </a>
          </div>

          <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
            <button
              type="button"
              className={`btn btn-sm ${inWishlist ? 'btn-primary' : 'btn-outline'}`}
              onClick={() => onToggleWishlist(product.id)}
            >
              <Heart size={14} fill={inWishlist ? 'currentColor' : 'none'} />
              {inWishlist ? 'Saved in Wishlist' : 'Save to Wishlist'}
            </button>
            <button
              type="button"
              className={`btn btn-sm ${inCompare ? 'btn-primary' : 'btn-outline'}`}
              onClick={() => onToggleCompare(product.id)}
            >
              {inCompare ? <Check size={14} /> : <GitCompare size={14} />}
              {inCompare ? 'In Compare' : 'Add to Compare'}
            </button>
            <button type="button" className="btn btn-outline btn-sm" onClick={() => setAlertModalOpen(true)}>
              <Bell size={14} /> Set Price Alert
            </button>
          </div>
        </div>
      </div>

      {/* PROS & CONS */}
      <div className="grid-2" style={{ marginBottom: 24 }}>
        <div className="card" style={{ padding: 18 }}>
          <h3 style={{ fontSize: 15, marginBottom: 8 }}>Key Strengths</h3>
          <ul style={{ margin: 0, paddingLeft: 18, display: 'grid', gap: 5, fontSize: 13.5 }}>
            {product.pros.map((pro) => <li key={pro}>{pro}</li>)}
          </ul>
        </div>
        <div className="card" style={{ padding: 18 }}>
          <h3 style={{ fontSize: 15, marginBottom: 8 }}>Trade-offs to Know</h3>
          <ul style={{ margin: 0, paddingLeft: 18, display: 'grid', gap: 5, fontSize: 13.5 }}>
            {product.cons.map((con) => <li key={con}>{con}</li>)}
          </ul>
        </div>
      </div>

      {/* INTELLIGENCE TABS */}
      <div style={{ display: 'flex', gap: 8, marginBottom: 16, flexWrap: 'wrap' }} role="tablist">
        {[
          { id: 'reviews', label: `AI Review Intelligence (${product.reviews.totalAnalyzed})` },
          { id: 'specs', label: 'Specifications & Fit' },
          { id: 'price', label: `Price History & Sellers (${sortedSellers.length})` },
        ].map((tab) => (
          <button
            key={tab.id}
            type="button"
            role="tab"
            aria-selected={activeTab === tab.id}
            className={`chip ${activeTab === tab.id ? 'active' : ''}`}
            onClick={() => setActiveTab(tab.id as typeof activeTab)}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {activeTab === 'specs' && (
        <div className="card" style={{ padding: 22 }}>
          <h2 style={{ fontSize: 18, marginBottom: 14 }}>Specifications &amp; Care</h2>
          <div style={{ display: 'grid', gap: 8 }}>
            {specRows
              .filter(([, val]) => Boolean(val))
              .map(([label, val, tip]) => (
                <div
                  key={label}
                  style={{
                    display: 'grid',
                    gridTemplateColumns: 'minmax(150px, 220px) 1fr',
                    gap: 12,
                    padding: '10px 12px',
                    borderRadius: 10,
                    background: 'var(--bg-secondary)',
                  }}
                >
                  <div style={{ fontWeight: 600, color: 'var(--text-primary)', fontSize: 13.5 }}>
                    {label}
                    {tip && (
                      <span title={tip} style={{ marginLeft: 6, cursor: 'help', verticalAlign: 'middle' }}>
                        <Info size={13} />
                      </span>
                    )}
                  </div>
                  <div style={{ fontSize: 13.5 }}>{val}</div>
                </div>
              ))}
          </div>
        </div>
      )}

      {activeTab === 'reviews' && (
        <div className="card" style={{ padding: 22, display: 'grid', gap: 18 }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 10 }}>
            <div>
              <h2 style={{ fontSize: 18 }}>AI Review Intelligence</h2>
              <p style={{ fontSize: 13 }}>{product.reviews.totalAnalyzed.toLocaleString('en-IN')} reviews · {product.reviews.recencyNote}</p>
            </div>
            <div style={{ display: 'flex', gap: 6 }}>
              {(['all', 'positive', 'negative'] as const).map((rf) => (
                <button key={rf} type="button" className={`chip ${reviewFilter === rf ? 'active' : ''}`} onClick={() => setReviewFilter(rf)}>
                  {rf === 'all' ? 'All' : rf === 'positive' ? 'Praise' : 'Complaints'}
                </button>
              ))}
            </div>
          </div>

          <div style={{ height: 10, borderRadius: 999, overflow: 'hidden', display: 'flex' }}>
            <div style={{ width: `${product.reviews.positivePct}%`, background: '#1E5E3A' }} />
            <div style={{ width: `${product.reviews.mixedPct}%`, background: '#C6B7A2' }} />
            <div style={{ width: `${product.reviews.negativePct}%`, background: '#9E1C28' }} />
          </div>

          <div className="grid-2">
            {reviewFilter !== 'negative' && (
              <div className="card-beige" style={{ padding: 16 }}>
                <h3 style={{ fontSize: 14.5, marginBottom: 8, color: 'var(--semantic-success)' }}>Positive Themes ({product.reviews.positivePct}%)</h3>
                <ul style={{ margin: 0, paddingLeft: 18, display: 'grid', gap: 5, fontSize: 13.5 }}>
                  {product.reviews.positiveThemes.map((t) => <li key={t}>{t}</li>)}
                </ul>
              </div>
            )}
            {reviewFilter !== 'positive' && (
              <div className="card-beige" style={{ padding: 16 }}>
                <h3 style={{ fontSize: 14.5, marginBottom: 8, color: 'var(--semantic-error)' }}>Common Complaints ({product.reviews.negativePct}%)</h3>
                <ul style={{ margin: 0, paddingLeft: 18, display: 'grid', gap: 5, fontSize: 13.5 }}>
                  {product.reviews.negativeThemes.map((t) => <li key={t}>{t}</li>)}
                </ul>
              </div>
            )}
          </div>

          <div className="grid-3">
            {product.reviews.aspects.map((asp) => (
              <div key={asp.label} style={{ padding: 12, borderRadius: 10, border: '1px solid var(--border-subtle)' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', fontWeight: 700, fontSize: 13 }}>
                  <span>{asp.label}</span>
                  <span>{asp.score.toFixed(1)}/5</span>
                </div>
                <div style={{ height: 5, background: 'var(--bg-secondary)', borderRadius: 99, margin: '6px 0' }}>
                  <div style={{ width: `${(asp.score / 5) * 100}%`, height: '100%', background: '#531B24', borderRadius: 99 }} />
                </div>
                <p style={{ fontSize: 12 }}>{asp.summary}</p>
              </div>
            ))}
          </div>

          <div className="card-beige" style={{ padding: 12, fontSize: 12 }}>
            <strong>Transparency Notice:</strong> AI review summaries synthesize available review text and may be incomplete. ShopSmart AI does not claim deterministic fake-review detection.
          </div>
        </div>
      )}

      {activeTab === 'price' && (
        <div className="card" style={{ padding: 22, display: 'grid', gap: 20 }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 10 }}>
            <h2 style={{ fontSize: 18 }}>Verified Price History &amp; Sellers</h2>
            <button type="button" className="btn btn-primary btn-sm" onClick={() => setAlertModalOpen(true)}>
              <TrendingDown size={14} /> Set Target Price Alert
            </button>
          </div>

          {chartGeometry ? (
            <div className="card-beige" style={{ padding: 16 }}>
              <div style={{ display: 'flex', gap: 16, fontSize: 13, marginBottom: 10, flexWrap: 'wrap' }}>
                <span>Observed Low: <strong className="tabular">{formatINR(chartGeometry.low)}</strong></span>
                <span>Average: <strong className="tabular">{formatINR(chartGeometry.avg)}</strong></span>
                <span>Current Best: <strong className="tabular">{formatINR(bestOffer.price)}</strong></span>
              </div>
              <svg viewBox="0 0 520 175" style={{ width: '100%', maxWidth: 620, height: 'auto', display: 'block' }}>
                <path d={chartGeometry.pathD} fill="none" stroke="#531B24" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
                {chartGeometry.pts.map((pt) => (
                  <g key={pt.date}>
                    <circle cx={pt.x} cy={pt.y} r="5" fill="#F3ECE2" stroke="#531B24" strokeWidth="2.5" />
                    <text x={pt.x} y={170} textAnchor="middle" fontSize="10" fill="#6A2931">{pt.date}</text>
                    <text x={pt.x} y={pt.y - 10} textAnchor="middle" fontSize="10" fontWeight="600" fill="#531B24">
                      {formatINR(pt.price)}
                    </text>
                  </g>
                ))}
              </svg>
            </div>
          ) : (
            <div className="card-beige" style={{ padding: 14, fontSize: 13 }}>
              Tracking started on {product.trackingStartedDate || 'today'} — verified history builds as snapshots accumulate.
            </div>
          )}
        </div>
      )}

      {lightboxOpen && (
        <div role="dialog" aria-modal="true" style={{ position: 'fixed', inset: 0, zIndex: 80, background: 'rgba(30, 12, 16, 0.82)', display: 'grid', placeItems: 'center', padding: 20 }}>
          <div className="card" style={{ width: '100%', maxWidth: 600, padding: 20 }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12 }}>
              <strong>{product.name} — {selectedColor?.name}</strong>
              <button type="button" className="btn btn-outline btn-sm" onClick={() => setLightboxOpen(false)}>
                <X size={15} /> Close
              </button>
            </div>
            <ProductArtwork product={product} selectedColorHex={selectedColor?.hex} />
          </div>
        </div>
      )}

      {alertModalOpen && (
        <div role="dialog" aria-modal="true" style={{ position: 'fixed', inset: 0, zIndex: 80, background: 'rgba(30, 12, 16, 0.72)', display: 'grid', placeItems: 'center', padding: 20 }}>
          <div className="card" style={{ width: '100%', maxWidth: 420, padding: 24 }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12 }}>
              <h3 style={{ fontSize: 18 }}>Set Price Alert</h3>
              <button type="button" className="btn btn-outline btn-sm" onClick={() => setAlertModalOpen(false)}><X size={14} /></button>
            </div>
            <p style={{ fontSize: 13, marginBottom: 12 }}>Current lowest: <strong>{formatINR(bestOffer.price)}</strong></p>
            <input type="number" className="input" value={targetPrice} onChange={(e) => setTargetPrice(e.target.value)} />
            <div style={{ display: 'flex', gap: 10, justifyContent: 'flex-end', marginTop: 18 }}>
              <button type="button" className="btn btn-outline" onClick={() => setAlertModalOpen(false)}>Cancel</button>
              <button
                type="button"
                className="btn btn-primary"
                onClick={() => {
                  const num = Number(targetPrice);
                  if (num > 0) {
                    onSavePriceAlert(product.id, num);
                    setAlertModalOpen(false);
                  }
                }}
              >
                Activate Alert
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
