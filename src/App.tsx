import React, { useEffect, useMemo, useState } from 'react';
import {
  AlertTriangle,
  Bell,
  GitCompare,
  Heart,
  Home,
  LayoutGrid,
  MessageSquare,
  Search,
  Sparkles,
  User,
  WifiOff,
  X,
} from 'lucide-react';
import { PRODUCTS, type Product } from './data/products';
import { formatINR } from './utils/formatters';
import { HomeView } from './views/HomeView';
import { ExploreAndSearchView } from './views/ExploreAndSearchView';
import { ProductDetailView } from './views/ProductDetailView';
import { CompareView } from './views/CompareView';
import { AssistantView } from './views/AssistantView';
import { VirtualTryOnView, type SavedLookItem } from './views/VirtualTryOnView';
import { DashboardView, type PriceAlertItem, type SavedComparison } from './views/DashboardView';
import { PortfolioSystemView } from './views/PortfolioSystemView';
import { OnboardingAuthModal, type UserProfileData } from './components/OnboardingAuthModal';

type RouteKey =
  | 'home'
  | 'explore'
  | 'assistant'
  | 'virtual-try-on'
  | 'compare'
  | 'price-insights'
  | 'wishlist'
  | 'dashboard'
  | 'product'
  | 'design-system';

interface NotificationItem {
  id: string;
  title: string;
  message: string;
  read: boolean;
  createdAt: string;
  targetRoute?: string;
}

interface WishlistList {
  id: string;
  name: string;
  productIds: string[];
}

export default function App() {
  const [route, setRoute] = useState<RouteKey>(() =>
    window.location.pathname.includes('virtual-try-on') ? 'virtual-try-on' : 'home'
  );
  const [activeProductId, setActiveProductId] = useState<string>('lap-asus-vivobook-16x');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [headerSearch, setHeaderSearch] = useState<string>('');
  const [headerSuggestOpen, setHeaderSuggestOpen] = useState<boolean>(false);
  const [exploreFilter, setExploreFilter] = useState<string | undefined>(undefined);
  const [assistantInitialPrompt, setAssistantInitialPrompt] = useState<string | undefined>(undefined);
  const [tryOnPreloadId, setTryOnPreloadId] = useState<string | null>(null);
  const [tryOnPreloadColor, setTryOnPreloadColor] = useState<string | null>(null);

  // Persisted State
  const [userProfile, setUserProfile] = useState<UserProfileData>({
    name: 'Guest Shopper',
    email: 'shopper@shopsmart.in',
    signedIn: false,
    onboarded: false,
    budgetCap: 60000,
    priorities: ['Best Value for Money'],
    preferredCategories: ['Laptops', 'Audio', 'Kurtis', 'Dresses'],
  });
  const [compareIds, setCompareIds] = useState<string[]>([
    'lap-asus-vivobook-16x',
    'lap-lenovo-ideapad-slim-5',
  ]);
  const [wishlistLists, setWishlistLists] = useState<WishlistList[]>([
    { id: 'list_default', name: 'Primary Shortlist', productIds: ['lap-asus-vivobook-16x', 'fash-burgundy-silk-kurti'] },
  ]);
  const [savedComparisons, setSavedComparisons] = useState<SavedComparison[]>([]);
  const [priceAlerts, setPriceAlerts] = useState<PriceAlertItem[]>([]);
  const [savedLooks, setSavedLooks] = useState<SavedLookItem[]>([]);
  const [notifications, setNotifications] = useState<NotificationItem[]>([]);
  const [recentlyViewedIds, setRecentlyViewedIds] = useState<string[]>(['elec-iphone-16', 'fash-black-party-dress', 'lap-asus-vivobook-16x']);

  // Overlays
  const [notifOpen, setNotifOpen] = useState(false);
  const [onboardingOpen, setOnboardingOpen] = useState(false);
  const [compareLimitCandidate, setCompareLimitCandidate] = useState<string | null>(null);
  const [explainProduct, setExplainProduct] = useState<Product | null>(null);
  const [prefModalOpen, setPrefModalOpen] = useState(false);
  const [toastMsg, setToastMsg] = useState<string>('');
  const [isOffline, setIsOffline] = useState<boolean>(!navigator.onLine);

  const wishlistIds = useMemo(
    () => Array.from(new Set(wishlistLists.flatMap((l) => l.productIds))),
    [wishlistLists]
  );

  const unreadCount = useMemo(() => notifications.filter((n) => !n.read).length, [notifications]);

  const headerSuggestions = useMemo(() => {
    const q = headerSearch.trim().toLowerCase();
    if (!q) return PRODUCTS.slice(0, 4);
    return PRODUCTS.filter(
      (p) => p.name.toLowerCase().includes(q) || p.category.toLowerCase().includes(q) || p.brand.toLowerCase().includes(q)
    ).slice(0, 4);
  }, [headerSearch]);

  const notify = (msg: string) => {
    setToastMsg(msg);
    setTimeout(() => {
      setToastMsg((curr) => (curr === msg ? '' : curr));
    }, 3400);
  };

  // Hydrate from localStorage first (instant mobile/laptop persistence on Vercel), then sync with server API
  useEffect(() => {
    try {
      const saved = localStorage.getItem('shopsmart_ai_state_v1');
      if (saved) {
        const parsed = JSON.parse(saved);
        if (parsed.wishlistLists) setWishlistLists(parsed.wishlistLists);
        if (parsed.savedComparisons) setSavedComparisons(parsed.savedComparisons);
        if (parsed.priceAlerts) setPriceAlerts(parsed.priceAlerts);
        if (parsed.savedLooks) setSavedLooks(parsed.savedLooks);
        if (parsed.userProfile) setUserProfile(parsed.userProfile);
        if (parsed.recentlyViewedIds) setRecentlyViewedIds(parsed.recentlyViewedIds);
      }
    } catch {
      // ignore storage errors
    }

    fetch('/api/state')
      .then((r) => (r.ok ? r.json() : null))
      .then((data) => {
        if (!data) return;
        const hasLocal = Boolean(localStorage.getItem('shopsmart_ai_state_v1'));
        if (!hasLocal) {
          if (data.wishlist_lists) setWishlistLists(data.wishlist_lists);
          if (data.saved_comparisons) setSavedComparisons(data.saved_comparisons);
          if (data.price_alerts) setPriceAlerts(data.price_alerts);
          if (data.saved_looks) setSavedLooks(data.saved_looks);
          if (data.user_profile) setUserProfile(data.user_profile);
        }
        if (data.notifications) setNotifications(data.notifications);
      })
      .catch(() => null);

    let es: EventSource | null = null;
    if (typeof EventSource !== 'undefined') {
      es = new EventSource('/api/events');
      es.addEventListener('notification', (ev) => {
        try {
          const payload = JSON.parse(ev.data);
          if (payload.notifications) setNotifications(payload.notifications);
        } catch {
          // ignore
        }
      });
    }

    const onOffline = () => setIsOffline(true);
    const onOnline = () => setIsOffline(false);
    window.addEventListener('offline', onOffline);
    window.addEventListener('online', onOnline);

    return () => {
      es?.close();
      window.removeEventListener('offline', onOffline);
      window.removeEventListener('online', onOnline);
    };
  }, []);

  // Persist user state automatically to localStorage (reliable across mobile/laptop on Vercel)
  useEffect(() => {
    try {
      localStorage.setItem(
        'shopsmart_ai_state_v1',
        JSON.stringify({
          wishlistLists,
          savedComparisons,
          priceAlerts,
          savedLooks,
          userProfile,
          recentlyViewedIds,
        })
      );
    } catch {
      // ignore quota errors if large uploaded photo
    }
  }, [wishlistLists, savedComparisons, priceAlerts, savedLooks, userProfile, recentlyViewedIds]);

  const navigate = (target: string) => {
    setNotifOpen(false);
    setHeaderSuggestOpen(false);
    if (target.startsWith('product:')) {
      openProduct(target.replace('product:', ''));
      return;
    }
    if (target.startsWith('explore:')) {
      setExploreFilter(target.replace('explore:', ''));
      setSearchQuery('');
      setRoute('explore');
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }
    setExploreFilter(undefined);
    const nextRoute = target as RouteKey;
    setRoute(nextRoute);
    if (nextRoute === 'virtual-try-on') {
      window.history.replaceState({}, '', '/virtual-try-on');
    } else if (nextRoute === 'home') {
      window.history.replaceState({}, '', '/');
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const openProduct = (id: string) => {
    setHeaderSuggestOpen(false);
    setActiveProductId(id);
    setRoute('product');
    setRecentlyViewedIds((prev) => [id, ...prev.filter((x) => x !== id)].slice(0, 6));
    fetch('/api/state/history', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ productId: id }),
    }).catch(() => null);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const toggleCompare = (id: string) => {
    setCompareIds((prev) => {
      if (prev.includes(id)) {
        notify('Removed from comparison.');
        return prev.filter((x) => x !== id);
      }
      if (prev.length >= 4) {
        setCompareLimitCandidate(id);
        return prev;
      }
      notify('Added to comparison.');
      return [...prev, id];
    });
  };

  const toggleWishlist = async (id: string) => {
    const alreadySaved = wishlistIds.includes(id);
    try {
      const res = await fetch('/api/state/wishlist', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ productId: id }),
      });
      const data = await res.json();
      if (data.wishlist_lists) setWishlistLists(data.wishlist_lists);
    } catch {
      setWishlistLists((prev) =>
        prev.map((l, idx) =>
          idx === 0
            ? { ...l, productIds: alreadySaved ? l.productIds.filter((x) => x !== id) : [id, ...l.productIds] }
            : l
        )
      );
    }
    notify(alreadySaved ? 'Removed from Wishlist.' : 'Saved to Wishlist.');
  };

  const launchTryOn = (productId: string, _colorName?: string, colorHex?: string) => {
    setTryOnPreloadId(productId);
    setTryOnPreloadColor(colorHex || null);
    navigate('virtual-try-on');
  };

  const saveProfileUpdates = async (updates: Partial<UserProfileData>) => {
    const res = await fetch('/api/state/profile', {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(updates),
    });
    const data = await res.json();
    if (data.user_profile) setUserProfile(data.user_profile);
    notify('Profile & preferences saved.');
  };

  const activeProduct = PRODUCTS.find((p) => p.id === activeProductId) || PRODUCTS[0];

  return (
    <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
      {isOffline && (
        <div role="status" style={{ background: '#9E1C28', color: '#F3ECE2', padding: '8px 16px', fontSize: 13, display: 'flex', justifyContent: 'center', alignItems: 'center', gap: 8 }}>
          <WifiOff size={15} /> Offline — cached browsing active.
        </div>
      )}

      {/* TOP ANNOUNCEMENT STRIP */}
      <div className="promo-strip">
        Universal Price Comparison across Amazon, Flipkart, Myntra, Meesho, Ajio, Nykaa, Croma &amp; Reliance Digital · AI Try-On for Clothing
      </div>

      {/* CLEAN MYNTRA/AMAZON-STYLE STOREFRONT HEADER */}
      <header className="topbar">
        <div className="container topbar-inner">
          <button type="button" className="brand-mark" onClick={() => navigate('home')}>
            <span className="brand-monogram">S</span>
            <span>ShopSmart AI</span>
          </button>

          <nav className="nav-links desktop-nav-links" aria-label="Store categories">
            <button
              type="button"
              className={`nav-link-text ${route === 'explore' && exploreFilter === 'electronics' ? 'active' : ''}`}
              onClick={() => navigate('explore:electronics')}
            >
              Electronics
            </button>
            <button
              type="button"
              className={`nav-link-text ${route === 'explore' && exploreFilter === 'fashion' ? 'active' : ''}`}
              onClick={() => navigate('explore:fashion')}
            >
              Fashion
            </button>
            <button
              type="button"
              className={`nav-link-text ${route === 'explore' && exploreFilter === 'home' ? 'active' : ''}`}
              onClick={() => navigate('explore:home')}
            >
              Home
            </button>
            <button
              type="button"
              className={`nav-link-text ${route === 'explore' && exploreFilter === 'beauty' ? 'active' : ''}`}
              onClick={() => navigate('explore:beauty')}
            >
              Beauty
            </button>
            <button
              type="button"
              className={`nav-link-text ${route === 'virtual-try-on' ? 'active' : ''}`}
              onClick={() => navigate('virtual-try-on')}
            >
              Try-On Studio
            </button>
            <button
              type="button"
              className={`nav-link-text ${route === 'price-insights' ? 'active' : ''}`}
              onClick={() => navigate('price-insights')}
            >
              Price Tracker
            </button>
          </nav>

          {/* Integrated Storefront Search Bar */}
          <div className="header-search-wrap desktop-only">
            <form
              className="header-search-box"
              onSubmit={(e) => {
                e.preventDefault();
                setHeaderSuggestOpen(false);
                setSearchQuery(headerSearch);
                setExploreFilter(undefined);
                setRoute('explore');
              }}
            >
              <Search size={16} color="#6A2931" />
              <input
                type="text"
                className="header-search-input"
                value={headerSearch}
                onFocus={() => setHeaderSuggestOpen(true)}
                onChange={(e) => {
                  setHeaderSearch(e.target.value);
                  setHeaderSuggestOpen(true);
                }}
                placeholder="Search kurtis, coding laptops, headphones..."
                aria-label="Search products"
              />
            </form>

            {headerSuggestOpen && (
              <div
                className="card"
                style={{
                  position: 'absolute',
                  top: 'calc(100% + 6px)',
                  left: 0,
                  right: 0,
                  padding: 10,
                  zIndex: 60,
                  boxShadow: 'var(--shadow-lg)',
                }}
              >
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 6, padding: '0 4px' }}>
                  <span style={{ fontSize: 11, fontWeight: 700, textTransform: 'uppercase' }}>Quick Results</span>
                  <button type="button" style={{ border: 'none', background: 'none', cursor: 'pointer', fontSize: 11 }} onClick={() => setHeaderSuggestOpen(false)}>Close</button>
                </div>
                {headerSuggestions.map((p) => (
                  <button
                    key={p.id}
                    type="button"
                    onClick={() => openProduct(p.id)}
                    style={{
                      width: '100%',
                      display: 'flex',
                      justifyContent: 'space-between',
                      padding: '8px 10px',
                      borderRadius: 8,
                      border: 'none',
                      background: 'transparent',
                      cursor: 'pointer',
                      textAlign: 'left',
                      color: 'var(--text-primary)',
                    }}
                  >
                    <span style={{ fontSize: 13, fontWeight: 600 }}>{p.name}</span>
                    <span className="tabular" style={{ fontSize: 12, fontWeight: 700 }}>
                      {formatINR(Math.min(...p.sellers.map((s) => s.price)))}
                    </span>
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Clean Icon + Label Actions */}
          <div className="nav-actions" style={{ position: 'relative' }}>
            <button
              type="button"
              className={`icon-action-btn ${route === 'compare' ? 'active' : ''}`}
              onClick={() => navigate('compare')}
            >
              <GitCompare size={18} />
              <span>Compare</span>
              {compareIds.length > 0 && <span className="count-pill">{compareIds.length}</span>}
            </button>

            <button
              type="button"
              className={`icon-action-btn ${route === 'wishlist' ? 'active' : ''}`}
              onClick={() => navigate('wishlist')}
            >
              <Heart size={18} />
              <span>Wishlist</span>
              {wishlistIds.length > 0 && <span className="count-pill">{wishlistIds.length}</span>}
            </button>

            <button
              type="button"
              className="icon-action-btn"
              onClick={() => setNotifOpen((v) => !v)}
              aria-label="Alerts"
            >
              <Bell size={18} />
              <span>Alerts</span>
              {unreadCount > 0 && <span className="count-pill">{unreadCount}</span>}
            </button>

            <button
              type="button"
              className={`icon-action-btn ${route === 'dashboard' ? 'active' : ''}`}
              onClick={() => (userProfile.signedIn ? navigate('dashboard') : setOnboardingOpen(true))}
            >
              <User size={18} />
              <span>{userProfile.signedIn ? userProfile.name.split(' ')[0] : 'Profile'}</span>
            </button>

            {notifOpen && (
              <div className="card" style={{ position: 'absolute', top: 'calc(100% + 10px)', right: 0, width: 330, maxWidth: '90vw', padding: 14, zIndex: 60, boxShadow: 'var(--shadow-lg)' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 10 }}>
                  <strong style={{ fontSize: 13.5 }}>Price &amp; Try-On Alerts</strong>
                  <button
                    type="button"
                    className="btn btn-outline btn-sm"
                    onClick={async () => {
                      const res = await fetch('/api/state/notifications/read', { method: 'POST' });
                      const data = await res.json();
                      if (data.notifications) setNotifications(data.notifications);
                    }}
                  >
                    Mark read
                  </button>
                </div>
                <div style={{ display: 'grid', gap: 8, maxHeight: 260, overflowY: 'auto' }}>
                  {notifications.map((n) => (
                    <button
                      key={n.id}
                      type="button"
                      onClick={() => navigate(n.targetRoute || 'dashboard')}
                      className="card-beige"
                      style={{ padding: 10, textAlign: 'left', cursor: 'pointer', borderColor: n.read ? 'var(--border-subtle)' : '#531B24' }}
                    >
                      <div style={{ fontWeight: 700, fontSize: 12.5, color: 'var(--text-primary)' }}>{n.title}</div>
                      <div style={{ fontSize: 12 }}>{n.message}</div>
                    </button>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      </header>

      {/* MAIN CONTENT */}
      <main style={{ flex: 1 }}>
        {route === 'home' && (
          <HomeView
            compareIds={compareIds}
            wishlistIds={wishlistIds}
            recentlyViewedIds={recentlyViewedIds}
            budgetCap={userProfile.budgetCap}
            onSearchSubmit={(q) => {
              setSearchQuery(q);
              setExploreFilter(undefined);
              setRoute('explore');
            }}
            onNavigate={navigate}
            onOpenProduct={openProduct}
            onToggleCompare={toggleCompare}
            onToggleWishlist={toggleWishlist}
            onTryOnProduct={(id) => launchTryOn(id)}
            onOpenExplainModal={setExplainProduct}
            onOpenPreferences={() => setPrefModalOpen(true)}
          />
        )}

        {route === 'explore' && (
          <ExploreAndSearchView
            initialQuery={searchQuery}
            initialFilter={exploreFilter}
            compareIds={compareIds}
            wishlistIds={wishlistIds}
            onOpenProduct={openProduct}
            onToggleCompare={toggleCompare}
            onToggleWishlist={toggleWishlist}
            onTryOnProduct={(id) => launchTryOn(id)}
            onOpenExplainModal={setExplainProduct}
            onOpenAssistant={(q) => {
              setAssistantInitialPrompt(q);
              navigate('assistant');
            }}
          />
        )}

        {route === 'product' && (
          <ProductDetailView
            product={activeProduct}
            inCompare={compareIds.includes(activeProduct.id)}
            inWishlist={wishlistIds.includes(activeProduct.id)}
            onBack={() => navigate('explore')}
            onToggleCompare={toggleCompare}
            onToggleWishlist={toggleWishlist}
            onTryOn={launchTryOn}
            onOpenExplainModal={setExplainProduct}
            onSavePriceAlert={async (productId, targetPrice) => {
              const res = await fetch('/api/state/alerts', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ productId, targetPrice }),
              });
              const data = await res.json();
              if (data.price_alerts) setPriceAlerts(data.price_alerts);
              if (data.notifications) setNotifications(data.notifications);
              notify(`Price alert activated for ${formatINR(targetPrice)}.`);
            }}
          />
        )}

        {route === 'compare' && (
          <CompareView
            compareIds={compareIds}
            onToggleCompare={toggleCompare}
            onOpenProduct={openProduct}
            onSaveComparison={async (title, ids, verdict) => {
              const res = await fetch('/api/state/comparisons', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ title, productIds: ids, verdict }),
              });
              const data = await res.json();
              if (data.saved_comparisons) setSavedComparisons(data.saved_comparisons);
              notify('Saved comparison to Dashboard.');
            }}
          />
        )}

        {route === 'assistant' && (
          <AssistantView
            initialPrompt={assistantInitialPrompt}
            compareIds={compareIds}
            wishlistIds={wishlistIds}
            onOpenProduct={openProduct}
            onToggleCompare={toggleCompare}
            onToggleWishlist={toggleWishlist}
            onTryOnProduct={(id) => launchTryOn(id)}
          />
        )}

        {route === 'virtual-try-on' && (
          <VirtualTryOnView
            preloadedProductId={tryOnPreloadId}
            preloadedColorHex={tryOnPreloadColor}
            wishlistIds={wishlistIds}
            onToggleWishlist={toggleWishlist}
            onOpenProduct={openProduct}
            onLookSaved={(look) => setSavedLooks((prev) => [look, ...prev])}
            onNotify={notify}
          />
        )}

        {route === 'price-insights' && (
          <div className="container" style={{ padding: '32px 24px 64px' }}>
            <h1 style={{ fontSize: 28, marginBottom: 8 }}>Price Tracker &amp; Cross-Seller Offers</h1>
            <p style={{ fontSize: 14.5, marginBottom: 24 }}>
              Compare verified prices across Amazon India, Flipkart, Myntra, Ajio, and Croma before you click out.
            </p>
            <div className="grid-2">
              {PRODUCTS.map((p) => {
                const sorted = [...p.sellers].sort((a, b) => a.price - b.price);
                return (
                  <div key={p.id} className="card" style={{ padding: 20, display: 'grid', gap: 12 }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: 10 }}>
                      <div>
                        <span className="badge badge-beige" style={{ marginBottom: 6 }}>{p.brand} · {p.category}</span>
                        <h3 style={{ fontSize: 16.5 }}>{p.name}</h3>
                      </div>
                      <div className="tabular" style={{ fontSize: 20, fontWeight: 700, color: 'var(--text-primary)' }}>
                        {formatINR(sorted[0].price)}
                      </div>
                    </div>
                    <div style={{ display: 'grid', gap: 6, fontSize: 13 }}>
                      {sorted.map((s, idx) => (
                        <div key={s.seller} style={{ display: 'flex', justifyContent: 'space-between', padding: '6px 10px', borderRadius: 8, background: idx === 0 ? 'var(--bg-secondary)' : 'transparent' }}>
                          <span>{s.seller} {idx === 0 ? '(Lowest)' : ''}</span>
                          <span className="tabular" style={{ fontWeight: 600 }}>{formatINR(s.price)}</span>
                        </div>
                      ))}
                    </div>
                    <button type="button" className="btn btn-primary btn-sm" onClick={() => openProduct(p.id)}>
                      View History &amp; Set Price Alert
                    </button>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {(route === 'wishlist' || route === 'dashboard') && (
          <DashboardView
            initialSection={route === 'wishlist' ? 'wishlist' : 'overview'}
            wishlistIds={wishlistIds}
            savedComparisons={savedComparisons}
            savedLooks={savedLooks}
            priceAlerts={priceAlerts}
            budgetCap={userProfile.budgetCap}
            onUpdateBudget={(b) => void saveProfileUpdates({ budgetCap: b })}
            onOpenProduct={openProduct}
            onRemoveWishlist={toggleWishlist}
            onCompareIds={(ids) => {
              setCompareIds(ids.slice(0, 4));
              navigate('compare');
            }}
            onTryOnProduct={(id) => launchTryOn(id)}
            onDeleteLook={async (lookId, sessionId) => {
              await fetch('/api/virtual-tryon/delete-image', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ lookId, sessionId }),
              }).catch(() => null);
              setSavedLooks((prev) => prev.filter((l) => l.id !== lookId));
              notify('Virtual look deleted.');
            }}
            onDeleteAllPhotos={async () => {
              await fetch('/api/virtual-tryon/delete-image', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ deleteAll: true }),
              }).catch(() => null);
              setSavedLooks([]);
              notify('All uploaded photos and saved looks permanently deleted.');
            }}
            onToggleAlert={async (id) => {
              const res = await fetch('/api/state/alerts', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ action: 'toggle', id }),
              });
              const data = await res.json();
              if (data.price_alerts) setPriceAlerts(data.price_alerts);
            }}
            onDeleteAlert={async (id) => {
              const res = await fetch('/api/state/alerts', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ action: 'delete', id }),
              });
              const data = await res.json();
              if (data.price_alerts) setPriceAlerts(data.price_alerts);
              notify('Price alert deleted.');
            }}
          />
        )}

        {route === 'design-system' && <PortfolioSystemView />}
      </main>

      {/* FLOATING CONCIERGE BUTTON ("Ask ShopSmart AI") */}
      {route !== 'assistant' && (
        <button
          type="button"
          onClick={() => navigate('assistant')}
          className="btn btn-primary"
          style={{
            position: 'fixed',
            bottom: 84,
            right: 20,
            zIndex: 45,
            borderRadius: 999,
            boxShadow: 'var(--shadow-lg)',
          }}
        >
          <Sparkles size={16} /> Ask ShopSmart AI
        </button>
      )}

      {/* CLEAN EDITORIAL FOOTER */}
      <footer className="section-beige" style={{ padding: '36px 0', marginTop: 'auto' }}>
        <div className="container" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 16, fontSize: 13 }}>
          <div>
            <strong style={{ color: 'var(--text-primary)' }}>ShopSmart AI</strong> — Shop Smarter. Compare Better. Buy Confidently.
            <div style={{ marginTop: 4 }}>
              India’s transparent discovery, price comparison &amp; AI Virtual Try-On platform (INR ₹).
            </div>
          </div>
          <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
            <button type="button" className="chip" onClick={() => setOnboardingOpen(true)}>
              Account &amp; Preferences
            </button>
            <button type="button" className="chip" onClick={() => navigate('dashboard')}>
              My Dashboard &amp; Looks
            </button>
            <button type="button" className="chip" onClick={() => navigate('design-system')}>
              Design Portfolio &amp; Case Study
            </button>
          </div>
        </div>
      </footer>

      {/* MOBILE 5-TAB BOTTOM NAVIGATION */}
      <nav className="mobile-bottom-nav" aria-label="Mobile navigation">
        {[
          { key: 'home', label: 'Home', icon: Home },
          { key: 'explore', label: 'Explore', icon: LayoutGrid },
          { key: 'assistant', label: 'AI Chat', icon: MessageSquare },
          { key: 'virtual-try-on', label: 'Try-On', icon: Sparkles },
          { key: 'dashboard', label: 'Profile', icon: User },
        ].map((tab) => {
          const Icon = tab.icon;
          const active = route === tab.key;
          return (
            <button
              key={tab.key}
              type="button"
              className={`mobile-tab ${active ? 'active' : ''}`}
              onClick={() => navigate(tab.key)}
            >
              <Icon size={18} />
              <span>{tab.label}</span>
            </button>
          );
        })}
      </nav>

      {onboardingOpen && (
        <OnboardingAuthModal
          profile={userProfile}
          onClose={() => setOnboardingOpen(false)}
          onSaveProfile={saveProfileUpdates}
        />
      )}

      {compareLimitCandidate && (
        <div role="dialog" aria-modal="true" style={{ position: 'fixed', inset: 0, zIndex: 90, background: 'rgba(30, 12, 16, 0.72)', display: 'grid', placeItems: 'center', padding: 20 }}>
          <div className="card" style={{ width: '100%', maxWidth: 460, padding: 24 }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 8, color: 'var(--semantic-warning)', marginBottom: 8 }}>
              <AlertTriangle size={18} />
              <h3 style={{ fontSize: 18 }}>Comparison Limit Reached (4/4)</h3>
            </div>
            <p style={{ fontSize: 13.5, marginBottom: 14 }}>Replace one product below or open your current comparison:</p>
            <div style={{ display: 'grid', gap: 8, marginBottom: 16 }}>
              {compareIds.map((id) => {
                const p = PRODUCTS.find((x) => x.id === id);
                if (!p) return null;
                return (
                  <div key={id} className="card-beige" style={{ padding: '8px 12px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 8 }}>
                    <span style={{ fontSize: 13, fontWeight: 600 }}>{p.name}</span>
                    <button
                      type="button"
                      className="btn btn-outline btn-sm"
                      onClick={() => {
                        setCompareIds((prev) => prev.map((x) => (x === id ? compareLimitCandidate : x)));
                        setCompareLimitCandidate(null);
                        notify('Replaced item in comparison.');
                      }}
                    >
                      Replace
                    </button>
                  </div>
                );
              })}
            </div>
            <div style={{ display: 'flex', gap: 8, justifyContent: 'flex-end' }}>
              <button type="button" className="btn btn-outline" onClick={() => setCompareLimitCandidate(null)}>Cancel</button>
              <button type="button" className="btn btn-primary" onClick={() => { setCompareLimitCandidate(null); navigate('compare'); }}>
                Open Comparison
              </button>
            </div>
          </div>
        </div>
      )}

      {explainProduct && (
        <div role="dialog" aria-modal="true" style={{ position: 'fixed', inset: 0, zIndex: 90, background: 'rgba(30, 12, 16, 0.72)', display: 'grid', placeItems: 'center', padding: 20 }}>
          <div className="card" style={{ width: '100%', maxWidth: 480, padding: 24 }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12 }}>
              <h3 style={{ fontSize: 18 }}>Match Score Methodology ({explainProduct.matchScoreBase}%)</h3>
              <button type="button" className="btn btn-outline btn-sm" onClick={() => setExplainProduct(null)}>
                <X size={14} />
              </button>
            </div>
            <p style={{ fontSize: 13.5, marginBottom: 16 }}>
              Affiliate rates never affect rankings. Score breakdown for <strong>{explainProduct.name}</strong>:
            </p>
            <div style={{ display: 'grid', gap: 12 }}>
              {[
                ['Budget Compatibility (max 30)', explainProduct.matchBreakdown.budgetFit, 30],
                ['Spec & Use-Case Fit (max 30)', explainProduct.matchBreakdown.specAlignment, 30],
                ['User Priority Alignment (max 20)', explainProduct.matchBreakdown.priorityWeight, 20],
                ['Review Sentiment Signal (max 20)', explainProduct.matchBreakdown.reviewSentiment, 20],
              ].map(([label, score, max]) => (
                <div key={String(label)}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 13, fontWeight: 600, marginBottom: 4 }}>
                    <span>{label}</span>
                    <span>{score} / {max}</span>
                  </div>
                  <div style={{ height: 8, background: 'var(--bg-secondary)', borderRadius: 99 }}>
                    <div style={{ width: `${(Number(score) / Number(max)) * 100}%`, height: '100%', background: '#531B24', borderRadius: 99 }} />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {prefModalOpen && (
        <div role="dialog" aria-modal="true" style={{ position: 'fixed', inset: 0, zIndex: 90, background: 'rgba(30, 12, 16, 0.72)', display: 'grid', placeItems: 'center', padding: 20 }}>
          <div className="card" style={{ width: '100%', maxWidth: 440, padding: 24 }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12 }}>
              <h3 style={{ fontSize: 18 }}>Tune Budget Baseline</h3>
              <button type="button" className="btn btn-outline btn-sm" onClick={() => setPrefModalOpen(false)}>
                <X size={14} />
              </button>
            </div>
            <label htmlFor="modal-budget" style={{ display: 'block', fontSize: 13.5, fontWeight: 600, marginBottom: 8 }}>
              Tech Budget Ceiling: {formatINR(userProfile.budgetCap)}
            </label>
            <input
              id="modal-budget"
              type="range"
              min={15000}
              max={90000}
              step={5000}
              value={userProfile.budgetCap}
              onChange={(e) => setUserProfile((p) => ({ ...p, budgetCap: Number(e.target.value) }))}
              style={{ width: '100%', accentColor: '#531B24', marginBottom: 16 }}
            />
            <button
              type="button"
              className="btn btn-primary"
              style={{ width: '100%' }}
              onClick={async () => {
                await saveProfileUpdates({ budgetCap: userProfile.budgetCap });
                setPrefModalOpen(false);
              }}
            >
              Save &amp; Update Feed
            </button>
          </div>
        </div>
      )}

      {toastMsg && (
        <div role="status" aria-live="polite" style={{ position: 'fixed', bottom: 24, left: 24, zIndex: 95, background: '#531B24', color: '#F3ECE2', padding: '12px 18px', borderRadius: 12, boxShadow: 'var(--shadow-lg)', fontSize: 13.5, fontWeight: 600, display: 'flex', alignItems: 'center', gap: 10 }}>
          <Bell size={15} />
          <span>{toastMsg}</span>
        </div>
      )}
    </div>
  );
}
