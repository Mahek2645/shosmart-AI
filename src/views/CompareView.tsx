import React, { useMemo, useState } from 'react';
import { Bookmark, ExternalLink, Plus, Sparkles, Trash2 } from 'lucide-react';
import { PRODUCTS, type Product } from '../data/products';
import { formatINR } from '../utils/formatters';
import { ProductArtwork } from '../components/Visuals';

interface CompareViewProps {
  compareIds: string[];
  onToggleCompare: (id: string) => void;
  onOpenProduct: (id: string) => void;
  onSaveComparison: (title: string, ids: string[], verdict: string) => void;
}

export function CompareView({
  compareIds,
  onToggleCompare,
  onOpenProduct,
  onSaveComparison,
}: CompareViewProps) {
  const [diffOnly, setDiffOnly] = useState(false);

  const selectedProducts = useMemo(
    () => compareIds.map((id) => PRODUCTS.find((p) => p.id === id)).filter(Boolean) as Product[],
    [compareIds]
  );

  const addableProducts = PRODUCTS.filter((p) => !compareIds.includes(p.id));
  const primaryDomain = selectedProducts[0]?.domain || 'electronics';

  const aiVerdict = useMemo(() => {
    if (selectedProducts.length < 2) return '';
    if (selectedProducts.every((p) => p.category === 'Laptops')) {
      return 'ASUS Vivobook 16X leads balanced coding & expandable RAM value, Lenovo IdeaPad Slim 5 prioritizes ~8-hour battery life, and HP Victus 15 adds RTX 2050 graphics for light gaming.';
    }
    const topRated = [...selectedProducts].sort((a, b) => b.rating - a.rating)[0];
    const cheapest = [...selectedProducts].sort(
      (a, b) => Math.min(...a.sellers.map((s) => s.price)) - Math.min(...b.sellers.map((s) => s.price))
    )[0];
    return `${topRated.name} leads buyer ratings (${topRated.rating}★), while ${cheapest.name} offers the lowest verified price (${formatINR(Math.min(...cheapest.sellers.map((s) => s.price)))}).`;
  }, [selectedProducts]);

  // Dynamic category-appropriate rows (no irrelevant CPU rows on dresses or fabric rows on fridges!)
  const rows: { label: string; getVal: (p: Product) => string }[] = useMemo(() => {
    const base: { label: string; getVal: (p: Product) => string }[] = [
      { label: 'Lowest Verified Price', getVal: (p) => formatINR(Math.min(...p.sellers.map((s) => s.price))) },
      { label: 'Brand & Category', getVal: (p) => `${p.brand} (${p.category})` },
      { label: 'Rating & Reviews', getVal: (p) => `${p.rating}★ (${p.reviewCount.toLocaleString('en-IN')})` },
      { label: 'Platforms Compared', getVal: (p) => p.sellers.map((s) => s.seller).join(', ') },
    ];

    if (primaryDomain === 'fashion') {
      base.push(
        { label: 'Material / Fabric', getVal: (p) => p.specs.material || '—' },
        { label: 'Fit & Silhouette', getVal: (p) => p.specs.fit || '—' },
        { label: 'Size Options', getVal: (p) => p.specs.sizes?.join(', ') || '—' },
        { label: 'Colour Variants', getVal: (p) => p.colors.map((c) => c.name).join(', ') },
        { label: 'Care & Returns', getVal: (p) => `${p.specs.care || ''} · ${p.specs.warranty}` }
      );
    } else if (primaryDomain === 'home') {
      base.push(
        { label: 'Capacity', getVal: (p) => p.specs.capacity || '—' },
        { label: 'Power / Energy Rating', getVal: (p) => p.specs.powerConsumption || '—' },
        { label: 'Dimensions', getVal: (p) => p.specs.dimensions || '—' },
        { label: 'Warranty', getVal: (p) => p.specs.warranty }
      );
    } else if (primaryDomain === 'beauty') {
      base.push(
        { label: 'Skin Type', getVal: (p) => p.specs.skinType || '—' },
        { label: 'Key Actives', getVal: (p) => p.specs.keyActives || '—' },
        { label: 'Volume', getVal: (p) => p.specs.volume || '—' }
      );
    } else {
      base.push(
        { label: 'Processor / Chipset', getVal: (p) => p.specs.processor || '—' },
        { label: 'RAM', getVal: (p) => p.specs.ram || '—' },
        { label: 'Storage', getVal: (p) => p.specs.storage || '—' },
        { label: 'Battery', getVal: (p) => p.specs.battery || '—' },
        { label: 'Display / Drivers', getVal: (p) => p.specs.display || '—' },
        { label: 'Camera', getVal: (p) => p.specs.camera || '—' },
        { label: 'Warranty', getVal: (p) => p.specs.warranty }
      );
    }

    base.push({ label: 'Strength vs. Trade-off', getVal: (p) => `+ ${p.pros[0]}  |  − ${p.cons[0]}` });
    return base;
  }, [primaryDomain]);

  const visibleRows = diffOnly
    ? rows.filter((r) => new Set(selectedProducts.map((p) => r.getVal(p))).size > 1)
    : rows;

  return (
    <div className="container" style={{ padding: '32px 24px 64px' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 12, marginBottom: 20 }}>
        <div>
          <h1 style={{ fontSize: 28 }}>Category-Smart Comparison ({selectedProducts.length}/4)</h1>
          <p style={{ fontSize: 14 }}>Specifications automatically adapt to the selected product category</p>
        </div>

        <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap', alignItems: 'center' }}>
          <label className="chip" style={{ cursor: 'pointer' }}>
            <input type="checkbox" checked={diffOnly} onChange={(e) => setDiffOnly(e.target.checked)} style={{ accentColor: '#531B24' }} />
            Highlight Differences Only
          </label>
          {selectedProducts.length >= 2 && (
            <button
              type="button"
              className="btn btn-primary btn-sm"
              onClick={() =>
                onSaveComparison(
                  selectedProducts.map((p) => p.brand).join(' vs ') + ` (${selectedProducts[0].category})`,
                  compareIds,
                  aiVerdict
                )
              }
            >
              <Bookmark size={14} /> Save Comparison
            </button>
          )}
        </div>
      </div>

      {selectedProducts.length < 4 && (
        <div className="card-beige" style={{ padding: 14, marginBottom: 20, display: 'flex', gap: 8, flexWrap: 'wrap', alignItems: 'center' }}>
          <span style={{ fontSize: 13, fontWeight: 600, color: 'var(--text-primary)', display: 'inline-flex', alignItems: 'center', gap: 5 }}>
            <Plus size={14} /> Add product ({4 - selectedProducts.length} slot{4 - selectedProducts.length > 1 ? 's' : ''} left):
          </span>
          {addableProducts.slice(0, 6).map((p) => (
            <button key={p.id} type="button" className="chip" onClick={() => onToggleCompare(p.id)}>
              + {p.brand} ({p.category})
            </button>
          ))}
        </div>
      )}

      {selectedProducts.length >= 2 && (
        <>
          <div className="card-beige" style={{ padding: 20, marginBottom: 24, borderColor: 'var(--brand-wine)' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 8 }}>
              <span className="badge badge-brand"><Sparkles size={12} /> AI Comparison Verdict</span>
            </div>
            <p style={{ fontSize: 15, color: 'var(--text-primary)', fontWeight: 500 }}>{aiVerdict}</p>
          </div>

          <div className="card" style={{ overflowX: 'auto' }}>
            <table style={{ width: '100%', borderCollapse: 'collapse', minWidth: 680 }}>
              <thead>
                <tr style={{ borderBottom: '1px solid var(--border-subtle)', background: 'var(--bg-secondary)' }}>
                  <th style={{ padding: 16, textAlign: 'left', width: 190, color: 'var(--text-primary)' }}>Comparison Field</th>
                  {selectedProducts.map((p) => {
                    const best = [...p.sellers].sort((a, b) => a.price - b.price)[0];
                    return (
                      <th key={p.id} style={{ padding: 16, textAlign: 'left', verticalAlign: 'top', minWidth: 200 }}>
                        <div style={{ height: 96, marginBottom: 10 }}>
                          <ProductArtwork product={p} />
                        </div>
                        <div style={{ fontSize: 14.5, color: 'var(--text-primary)', marginBottom: 4 }}>{p.name}</div>
                        <div className="tabular" style={{ fontSize: 18, fontWeight: 700, color: 'var(--text-primary)', marginBottom: 8 }}>
                          {formatINR(best.price)}
                        </div>
                        <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap' }}>
                          <button type="button" className="btn btn-primary btn-sm" onClick={() => onOpenProduct(p.id)}>Details</button>
                          <a href={best.url} target="_blank" rel="noopener noreferrer" className="btn btn-outline btn-sm">
                            {best.seller} <ExternalLink size={12} />
                          </a>
                          <button type="button" className="btn btn-outline btn-sm" onClick={() => onToggleCompare(p.id)} aria-label={`Remove ${p.name}`}>
                            <Trash2 size={13} />
                          </button>
                        </div>
                      </th>
                    );
                  })}
                </tr>
              </thead>
              <tbody>
                {visibleRows.map((row) => {
                  const vals = selectedProducts.map((p) => row.getVal(p));
                  const hasDiff = new Set(vals).size > 1;
                  return (
                    <tr key={row.label} style={{ borderBottom: '1px solid var(--border-subtle)', background: hasDiff ? 'rgba(231, 216, 195, 0.36)' : 'transparent' }}>
                      <td style={{ padding: '12px 16px', fontWeight: 600, fontSize: 13.5, color: 'var(--text-primary)' }}>
                        {row.label}
                      </td>
                      {selectedProducts.map((p) => (
                        <td key={p.id} style={{ padding: '12px 16px', fontSize: 13.5 }}>
                          {row.getVal(p)}
                        </td>
                      ))}
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </>
      )}
    </div>
  );
}
