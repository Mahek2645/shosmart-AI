import React, { useState } from 'react';
import { Bell, Download, GitCompare, Heart, Settings, Shield, Sparkles, Trash2, User } from 'lucide-react';
import { PRODUCTS } from '../data/products';
import { formatINR } from '../utils/formatters';
import { ProductArtwork } from '../components/Visuals';
import type { SavedLookItem } from './VirtualTryOnView';

export interface SavedComparison {
  id: string;
  title: string;
  productIds: string[];
  verdict: string;
  createdAt: string;
}

export interface PriceAlertItem {
  id: string;
  productId: string;
  targetPrice: number;
  active: boolean;
  createdAt: string;
}

interface DashboardViewProps {
  initialSection?: 'overview' | 'wishlist' | 'comparisons' | 'looks' | 'alerts' | 'notifications' | 'profile' | 'settings';
  wishlistIds: string[];
  savedComparisons: SavedComparison[];
  savedLooks: SavedLookItem[];
  priceAlerts: PriceAlertItem[];
  budgetCap: number;
  onUpdateBudget: (b: number) => void;
  onOpenProduct: (id: string) => void;
  onRemoveWishlist: (id: string) => void;
  onCompareIds: (ids: string[]) => void;
  onTryOnProduct: (id: string) => void;
  onDeleteLook: (lookId: string, sessionId: string) => void;
  onDeleteAllPhotos: () => void;
  onToggleAlert: (id: string) => void;
  onDeleteAlert: (id: string) => void;
}

export function DashboardView({
  initialSection = 'overview',
  wishlistIds,
  savedComparisons,
  savedLooks,
  priceAlerts,
  budgetCap,
  onUpdateBudget,
  onOpenProduct,
  onRemoveWishlist,
  onCompareIds,
  onTryOnProduct,
  onDeleteLook,
  onDeleteAllPhotos,
  onToggleAlert,
  onDeleteAlert,
}: DashboardViewProps) {
  const [section, setSection] = useState(initialSection);
  const [autoDelete24h, setAutoDelete24h] = useState(true);
  const [selectedWishlistForCompare, setSelectedWishlistForCompare] = useState<string[]>([]);

  const wishlistProducts = PRODUCTS.filter((p) => wishlistIds.includes(p.id));
  const wishlistTotal = wishlistProducts.reduce(
    (sum, p) => sum + Math.min(...p.sellers.map((s) => s.price)),
    0
  );

  const navItems: { id: typeof section; label: string; count?: number }[] = [
    { id: 'overview', label: 'Overview' },
    { id: 'wishlist', label: 'Wishlist', count: wishlistProducts.length },
    { id: 'comparisons', label: 'Saved Comparisons', count: savedComparisons.length },
    { id: 'looks', label: 'My Virtual Looks', count: savedLooks.length },
    { id: 'alerts', label: 'Price Alerts', count: priceAlerts.length },
    { id: 'notifications', label: 'Notifications', count: 2 },
    { id: 'profile', label: 'Profile & Preferences' },
    { id: 'settings', label: 'Settings & Privacy' },
  ];

  return (
    <div className="container" style={{ padding: '28px 24px 64px' }}>
      <div style={{ display: 'grid', gridTemplateColumns: '240px 1fr', gap: 24, alignItems: 'start' }} className="dash-grid">
        <style>{`
          @media (max-width: 860px) {
            .dash-grid { grid-template-columns: 1fr !important; }
          }
        `}</style>

        {/* Sidebar */}
        <aside className="card" style={{ padding: 14, display: 'grid', gap: 4 }}>
          <div style={{ padding: '8px 10px 12px', borderBottom: '1px solid var(--border-subtle)', marginBottom: 6 }}>
            <div style={{ fontWeight: 700, fontSize: 15, color: 'var(--text-primary)' }}>My ShopSmart Hub</div>
            <div style={{ fontSize: 12 }}>India (INR ₹) · English</div>
          </div>
          {navItems.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setSection(item.id)}
              style={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                padding: '10px 12px',
                borderRadius: 10,
                border: 'none',
                cursor: 'pointer',
                textAlign: 'left',
                fontWeight: 600,
                fontSize: 13.5,
                background: section === item.id ? 'var(--brand-burgundy)' : 'transparent',
                color: section === item.id ? 'var(--brand-ivory)' : 'var(--text-primary)',
              }}
            >
              <span>{item.label}</span>
              {typeof item.count === 'number' && (
                <span className={`badge ${section === item.id ? 'badge-beige' : 'badge-beige'}`} style={{ fontSize: 11 }}>
                  {item.count}
                </span>
              )}
            </button>
          ))}
        </aside>

        {/* Main Content */}
        <div style={{ display: 'grid', gap: 20 }}>
          {section === 'overview' && (
            <>
              <div className="grid-4">
                {[
                  { label: 'Wishlist Items', val: wishlistProducts.length, target: 'wishlist' as const },
                  { label: 'Saved Comparisons', val: savedComparisons.length, target: 'comparisons' as const },
                  { label: 'My Virtual Looks', val: savedLooks.length, target: 'looks' as const },
                  { label: 'Active Price Alerts', val: priceAlerts.filter((a) => a.active).length, target: 'alerts' as const },
                ].map((stat) => (
                  <button
                    key={stat.label}
                    type="button"
                    className="card card-interactive"
                    onClick={() => setSection(stat.target)}
                    style={{ padding: 18, textAlign: 'left', cursor: 'pointer' }}
                  >
                    <div style={{ fontSize: 12.5, fontWeight: 600 }}>{stat.label}</div>
                    <div className="tabular" style={{ fontSize: 28, fontWeight: 700, color: 'var(--text-primary)', marginTop: 4 }}>
                      {stat.val}
                    </div>
                  </button>
                ))}
              </div>

              <div className="card" style={{ padding: 24 }}>
                <h2 style={{ fontSize: 20, marginBottom: 8 }}>Recent Virtual Looks</h2>
                {savedLooks.length === 0 ? (
                  <p style={{ fontSize: 14 }}>No saved looks yet. Try any fashion product in the Virtual Try-On Studio and click Save Look.</p>
                ) : (
                  <div className="grid-3">
                    {savedLooks.slice(0, 3).map((look) => (
                      <div key={look.id} className="card-beige" style={{ padding: 12 }}>
                        <img src={look.generated_image_path} alt={look.product_name} style={{ width: '100%', borderRadius: 10, marginBottom: 8 }} />
                        <div style={{ fontWeight: 600, fontSize: 13.5, color: 'var(--text-primary)' }}>{look.product_name}</div>
                        <div className="tabular" style={{ fontSize: 12.5 }}>{formatINR(look.product_price)}</div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </>
          )}

          {section === 'wishlist' && (
            <div className="card" style={{ padding: 24, display: 'grid', gap: 16 }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 12 }}>
                <div>
                  <h2 style={{ fontSize: 22 }}>Smart Wishlist ({wishlistProducts.length})</h2>
                  <p style={{ fontSize: 13.5 }}>Estimated shortlist total: <strong className="tabular">{formatINR(wishlistTotal)}</strong></p>
                </div>
                {selectedWishlistForCompare.length >= 2 && (
                  <button
                    type="button"
                    className="btn btn-primary btn-sm"
                    onClick={() => onCompareIds(selectedWishlistForCompare)}
                  >
                    <GitCompare size={14} /> Compare Selected ({selectedWishlistForCompare.length})
                  </button>
                )}
              </div>

              {wishlistProducts.length === 0 ? (
                <div className="card-beige" style={{ padding: 32, textAlign: 'center' }}>
                  <Heart size={28} style={{ marginBottom: 8 }} />
                  <p>Your wishlist is empty. Save laptops, audio gear, or fashion outfits to track prices and compare side by side.</p>
                </div>
              ) : (
                <div className="grid-2">
                  {wishlistProducts.map((p) => {
                    const checked = selectedWishlistForCompare.includes(p.id);
                    const best = Math.min(...p.sellers.map((s) => s.price));
                    return (
                      <div key={p.id} className="card-beige" style={{ padding: 14, display: 'grid', gap: 10 }}>
                        <div style={{ display: 'flex', gap: 12, alignItems: 'center' }}>
                          <div style={{ width: 92, height: 68, flexShrink: 0 }}><ProductArtwork product={p} /></div>
                          <div style={{ flex: 1 }}>
                            <div style={{ fontWeight: 600, fontSize: 14, color: 'var(--text-primary)' }}>{p.name}</div>
                            <div className="tabular" style={{ fontWeight: 700, fontSize: 16 }}>{formatINR(best)}</div>
                          </div>
                        </div>
                        <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', alignItems: 'center' }}>
                          <label className="chip" style={{ minHeight: 32, fontSize: 12 }}>
                            <input
                              type="checkbox"
                              checked={checked}
                              onChange={() =>
                                setSelectedWishlistForCompare((prev) =>
                                  prev.includes(p.id) ? prev.filter((x) => x !== p.id) : [...prev.slice(-3), p.id]
                                )
                              }
                            />
                            Compare
                          </label>
                          <button type="button" className="btn btn-primary btn-sm" onClick={() => onOpenProduct(p.id)}>
                            Open
                          </button>
                          {p.tryOnEligible && (
                            <button type="button" className="btn btn-secondary btn-sm" onClick={() => onTryOnProduct(p.id)}>
                              <Sparkles size={13} /> Try On
                            </button>
                          )}
                          <button type="button" className="btn btn-outline btn-sm" onClick={() => onRemoveWishlist(p.id)}>
                            Remove
                          </button>
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}
            </div>
          )}

          {section === 'comparisons' && (
            <div className="card" style={{ padding: 24, display: 'grid', gap: 14 }}>
              <h2 style={{ fontSize: 22 }}>Saved Comparisons</h2>
              {savedComparisons.map((cmp) => (
                <div key={cmp.id} className="card-beige" style={{ padding: 16, display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 12 }}>
                  <div>
                    <div style={{ fontWeight: 700, color: 'var(--text-primary)' }}>{cmp.title}</div>
                    <p style={{ fontSize: 13 }}>{cmp.verdict}</p>
                  </div>
                  <button type="button" className="btn btn-primary btn-sm" onClick={() => onCompareIds(cmp.productIds)}>
                    Open Comparison
                  </button>
                </div>
              ))}
            </div>
          )}

          {section === 'looks' && (
            <div className="card" style={{ padding: 24, display: 'grid', gap: 16 }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 10 }}>
                <div>
                  <h2 style={{ fontSize: 22 }}>My Virtual Looks</h2>
                  <p style={{ fontSize: 13.5 }}>Private saved try-on previews with full user deletion control</p>
                </div>
                {savedLooks.length > 0 && (
                  <button type="button" className="btn btn-outline btn-sm" onClick={onDeleteAllPhotos}>
                    <Trash2 size={14} /> Delete All Uploaded Photos &amp; Looks
                  </button>
                )}
              </div>

              {savedLooks.length === 0 ? (
                <div className="card-beige" style={{ padding: 32, textAlign: 'center' }}>
                  <p style={{ marginBottom: 12 }}>You haven't saved any virtual looks yet.</p>
                  <button type="button" className="btn btn-primary btn-sm" onClick={() => onTryOnProduct('fash-burgundy-silk-kurti')}>
                    Open Virtual Try-On Studio
                  </button>
                </div>
              ) : (
                <div className="grid-3">
                  {savedLooks.map((look) => (
                    <div key={look.id} className="card-beige" style={{ padding: 14, display: 'grid', gap: 10 }}>
                      <img src={look.generated_image_path} alt={look.product_name} style={{ width: '100%', borderRadius: 12, border: '1px solid var(--border-subtle)' }} />
                      <div>
                        <div style={{ fontWeight: 700, fontSize: 14, color: 'var(--text-primary)' }}>{look.product_name}</div>
                        <div style={{ fontSize: 12 }}>
                          {look.color_variant} · {look.model_type === 'uploaded_photo' ? 'Personal Photo' : 'AI Model'} · {new Date(look.created_at).toLocaleDateString('en-IN')}
                        </div>
                      </div>
                      <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap' }}>
                        <button type="button" className="btn btn-primary btn-sm" onClick={() => onTryOnProduct(look.product_id)}>
                          Try Again
                        </button>
                        <a
                          href={look.generated_image_path}
                          download={`look-${look.id}.png`}
                          className="btn btn-outline btn-sm"
                        >
                          <Download size={13} />
                        </a>
                        <button
                          type="button"
                          className="btn btn-outline btn-sm"
                          onClick={() => onDeleteLook(look.id, look.session_id)}
                          aria-label="Delete look"
                        >
                          <Trash2 size={13} />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}

          {section === 'alerts' && (
            <div className="card" style={{ padding: 24, display: 'grid', gap: 14 }}>
              <h2 style={{ fontSize: 22 }}>Price Alerts</h2>
              {priceAlerts.map((alert) => {
                const prod = PRODUCTS.find((p) => p.id === alert.productId);
                if (!prod) return null;
                const current = Math.min(...prod.sellers.map((s) => s.price));
                const met = current <= alert.targetPrice;
                return (
                  <div key={alert.id} className="card-beige" style={{ padding: 16, display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 12 }}>
                    <div>
                      <div style={{ fontWeight: 700, color: 'var(--text-primary)' }}>{prod.name}</div>
                      <div style={{ fontSize: 13 }}>
                        Target: <strong className="tabular">{formatINR(alert.targetPrice)}</strong> · Current Lowest: <strong className="tabular">{formatINR(current)}</strong>
                      </div>
                    </div>
                    <div style={{ display: 'flex', gap: 8, alignItems: 'center' }}>
                      <span className={`badge ${met ? 'badge-success' : alert.active ? 'badge-beige' : 'badge-warning'}`}>
                        {met ? 'Target Met!' : alert.active ? 'Tracking Active' : 'Paused'}
                      </span>
                      <button type="button" className="btn btn-outline btn-sm" onClick={() => onToggleAlert(alert.id)}>
                        {alert.active ? 'Pause' : 'Resume'}
                      </button>
                      <button type="button" className="btn btn-outline btn-sm" onClick={() => onDeleteAlert(alert.id)}>
                        <Trash2 size={13} />
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          )}

          {section === 'notifications' && (
            <div className="card" style={{ padding: 24, display: 'grid', gap: 12 }}>
              <h2 style={{ fontSize: 22, display: 'flex', alignItems: 'center', gap: 8 }}><Bell size={20} /> Notifications</h2>
              <div className="card-beige" style={{ padding: 14 }}>
                <strong>Price Verification Update:</strong> ASUS Vivobook 16X is currently listed at ₹56,990 on Amazon India (₹1,000 below Flipkart).
              </div>
              <div className="card-beige" style={{ padding: 14 }}>
                <strong>Virtual Try-On Privacy:</strong> Automatic 24-hour temporary session cleanup is enabled in your Privacy Settings.
              </div>
            </div>
          )}

          {section === 'profile' && (
            <div className="card" style={{ padding: 24, display: 'grid', gap: 16 }}>
              <h2 style={{ fontSize: 22, display: 'flex', alignItems: 'center', gap: 8 }}><User size={20} /> Shopping Preferences &amp; Budget</h2>
              <div>
                <label htmlFor="pref-budget" style={{ display: 'block', fontSize: 13.5, fontWeight: 600, marginBottom: 6 }}>
                  Default Tech Budget Ceiling: {formatINR(budgetCap)}
                </label>
                <input
                  id="pref-budget"
                  type="range"
                  min={15000}
                  max={100000}
                  step={5000}
                  value={budgetCap}
                  onChange={(e) => onUpdateBudget(Number(e.target.value))}
                  style={{ width: '100%', maxWidth: 420, accentColor: '#531B24' }}
                />
              </div>
            </div>
          )}

          {section === 'settings' && (
            <div className="card" style={{ padding: 24, display: 'grid', gap: 16 }}>
              <h2 style={{ fontSize: 22, display: 'flex', alignItems: 'center', gap: 8 }}><Settings size={20} /> Settings &amp; Photo Privacy</h2>
              <div className="card-beige" style={{ padding: 16, display: 'grid', gap: 10 }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 8, fontWeight: 700, color: 'var(--text-primary)' }}>
                  <Shield size={16} /> Personal Photograph Retention Controls
                </div>
                <label style={{ display: 'flex', alignItems: 'center', gap: 10, fontSize: 14, cursor: 'pointer' }}>
                  <input
                    type="checkbox"
                    checked={autoDelete24h}
                    onChange={(e) => setAutoDelete24h(e.target.checked)}
                    style={{ width: 18, height: 18, accentColor: '#531B24' }}
                  />
                  Automatically delete temporary uploaded photos after 24 hours
                </label>
                <div>
                  <button type="button" className="btn btn-outline btn-sm" onClick={onDeleteAllPhotos}>
                    <Trash2 size={14} /> Delete All Uploaded Photos Immediately
                  </button>
                </div>
              </div>
              <div className="card-beige" style={{ padding: 16, fontSize: 13.5 }}>
                <strong>Language &amp; Locale Architecture:</strong> Active: English (`en-IN`, INR ₹). Externalized token structure ready for Hindi (`hi-IN`) and regional Indian languages.
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
