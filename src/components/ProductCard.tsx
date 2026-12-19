import React from 'react';
import { GitCompare, Heart, Sparkles, Star } from 'lucide-react';
import type { Product } from '../data/products';
import { formatINR } from '../utils/formatters';
import { ProductArtwork } from './Visuals';

interface ProductCardProps {
  product: Product;
  inCompare: boolean;
  inWishlist: boolean;
  budgetCap?: number;
  onOpenProduct: (id: string) => void;
  onToggleCompare: (id: string) => void;
  onToggleWishlist: (id: string) => void;
  onTryOn?: (id: string) => void;
  onExplainMatch?: (product: Product) => void;
}

export function ProductCard({
  product,
  inCompare,
  inWishlist,
  budgetCap,
  onOpenProduct,
  onToggleCompare,
  onToggleWishlist,
  onTryOn,
  onExplainMatch,
}: ProductCardProps) {
  const bestOffer = [...product.sellers].sort((a, b) => a.price - b.price)[0];
  const overBudget = budgetCap ? bestOffer.price - budgetCap : 0;

  return (
    <article className="product-card">
      {/* Studio Image Stage (Myntra/Amazon Clean Proportions) */}
      <div
        className="product-card-media"
        onClick={() => onOpenProduct(product.id)}
        role="button"
        tabIndex={0}
        onKeyDown={(e) => e.key === 'Enter' && onOpenProduct(product.id)}
      >
        <ProductArtwork product={product} />

        {/* Top-left Match Badge */}
        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            onExplainMatch?.(product);
          }}
          className="badge badge-brand"
          style={{
            position: 'absolute',
            top: 10,
            left: 10,
            border: 'none',
            cursor: onExplainMatch ? 'pointer' : 'default',
          }}
          title="Inspect AI Match Score breakdown"
        >
          <Sparkles size={11} /> {product.matchScoreBase}% Match
        </button>

        {/* Top-right Wishlist Heart */}
        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            onToggleWishlist(product.id);
          }}
          aria-label={inWishlist ? `Remove ${product.name} from wishlist` : `Save ${product.name} to wishlist`}
          style={{
            position: 'absolute',
            top: 10,
            right: 10,
            width: 34,
            height: 34,
            borderRadius: '50%',
            border: '1px solid var(--border-subtle)',
            background: inWishlist ? 'var(--brand-burgundy)' : 'rgba(243, 236, 226, 0.92)',
            color: inWishlist ? 'var(--brand-ivory)' : 'var(--brand-burgundy)',
            display: 'grid',
            placeItems: 'center',
            cursor: 'pointer',
          }}
        >
          <Heart size={15} fill={inWishlist ? 'currentColor' : 'none'} />
        </button>

        {/* Myntra-style Rating Pill (Bottom Left when not hovered) */}
        <div
          style={{
            position: 'absolute',
            bottom: 10,
            left: 10,
            background: 'rgba(243, 236, 226, 0.94)',
            border: '1px solid var(--border-subtle)',
            borderRadius: 6,
            padding: '3px 8px',
            fontSize: 11.5,
            fontWeight: 700,
            color: 'var(--text-primary)',
            display: 'inline-flex',
            alignItems: 'center',
            gap: 4,
          }}
        >
          <span>{product.rating}</span>
          <Star size={11} fill="#531B24" color="#531B24" />
          <span style={{ opacity: 0.45 }}>|</span>
          <span>{product.reviewCount >= 1000 ? `${(product.reviewCount / 1000).toFixed(1)}k` : product.reviewCount}</span>
        </div>

        {/* Hover Quick Actions (Try On + Compare) */}
        <div className="product-card-overlay-actions">
          {product.tryOnEligible && onTryOn && (
            <button
              type="button"
              className="btn btn-primary btn-sm"
              style={{ flex: 1, minHeight: 34, fontSize: 12 }}
              onClick={(e) => {
                e.stopPropagation();
                onTryOn(product.id);
              }}
            >
              <Sparkles size={13} /> Try It On
            </button>
          )}
          <button
            type="button"
            className={`btn btn-sm ${inCompare ? 'btn-primary' : 'btn-secondary'}`}
            style={{ flex: product.tryOnEligible ? undefined : 1, minHeight: 34, fontSize: 12 }}
            onClick={(e) => {
              e.stopPropagation();
              onToggleCompare(product.id);
            }}
          >
            <GitCompare size={13} /> {inCompare ? 'Added' : 'Compare'}
          </button>
        </div>
      </div>

      {/* Crisp 3-Line Shopping Info Hierarchy */}
      <div
        onClick={() => onOpenProduct(product.id)}
        style={{ padding: '12px 14px 14px', display: 'flex', flexDirection: 'column', gap: 4, cursor: 'pointer', flex: 1 }}
      >
        <div style={{ fontSize: 12, fontWeight: 700, color: 'var(--text-primary)', textTransform: 'uppercase', letterSpacing: '0.04em' }}>
          {product.brand}
        </div>
        <h3
          style={{
            fontSize: 14,
            fontWeight: 500,
            lineHeight: 1.35,
            color: 'var(--text-body)',
            display: '-webkit-box',
            WebkitLineClamp: 2,
            WebkitBoxOrient: 'vertical',
            overflow: 'hidden',
          }}
        >
          {product.name}
        </h3>

        <div style={{ marginTop: 'auto', paddingTop: 6, display: 'flex', alignItems: 'baseline', justifyContent: 'space-between', gap: 6, flexWrap: 'wrap' }}>
          <div style={{ display: 'flex', alignItems: 'baseline', gap: 6 }}>
            <span className="tabular" style={{ fontSize: 17, fontWeight: 700, color: 'var(--text-primary)' }}>
              {formatINR(bestOffer.price)}
            </span>
            <span style={{ fontSize: 11.5, color: 'var(--text-body)' }}>
              on {bestOffer.seller}
            </span>
          </div>

          {budgetCap ? (
            <span style={{ fontSize: 11, fontWeight: 700, color: overBudget <= 0 ? 'var(--semantic-success)' : 'var(--semantic-warning)' }}>
              {overBudget <= 0 ? 'In Budget' : `+${formatINR(overBudget)}`}
            </span>
          ) : product.tryOnEligible ? (
            <span style={{ fontSize: 11, fontWeight: 600, color: 'var(--brand-burgundy)' }}>AI Try-On</span>
          ) : null}
        </div>
      </div>
    </article>
  );
}
