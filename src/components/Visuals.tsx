import React, { useState } from 'react';
import type { GarmentSvgOverlay, Product } from '../data/products';

export interface AiModelPrefs {
  presentation: string;
  skinTone: string;
  skinHex: string;
  hairstyle: string;
  hairHex: string;
  appearance: string;
  proportions: string;
  heightRange: string;
  fashionPreference: string;
}

export const DEFAULT_AI_MODEL_PREFS: AiModelPrefs = {
  presentation: 'Feminine Editorial',
  skinTone: 'Warm Wheatish',
  skinHex: '#C68E68',
  hairstyle: 'Soft Waves',
  hairHex: '#231A17',
  appearance: 'Editorial Studio',
  proportions: 'Balanced',
  heightRange: "5'3\" – 5'6\"",
  fashionPreference: 'Indo-Western & Tailored',
};

export function ProductArtwork({ product, selectedColorHex }: { product: Product; selectedColorHex?: string }) {
  const accent = selectedColorHex || product.visualAccentHex || '#531B24';

  // Use real photorealistic garment photography whenever available!
  if (product.imageUrl) {
    return (
      <div style={{ width: '100%', height: '100%', position: 'relative', background: '#F6F2EC' }}>
        <img
          src={product.imageUrl}
          alt={product.name}
          style={{ width: '100%', height: '100%', objectFit: 'contain', display: 'block' }}
        />
      </div>
    );
  }

  if (product.category === 'Laptops') {
    return (
      <svg viewBox="0 0 320 260" style={{ width: '100%', height: '100%', display: 'block' }} aria-hidden="true">
        <defs>
          <radialGradient id={`bg-${product.id}`} cx="50%" cy="42%" r="65%">
            <stop offset="0%" stopColor="#F8F3EB" />
            <stop offset="100%" stopColor="#E1D0B8" />
          </radialGradient>
          <linearGradient id={`scr-${product.id}`} x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor={accent} />
            <stop offset="100%" stopColor="#2A1216" />
          </linearGradient>
        </defs>
        <rect width="320" height="260" fill={`url(#bg-${product.id})`} />
        <ellipse cx="160" cy="212" rx="108" ry="11" fill="rgba(83,27,36,0.14)" />
        <rect x="50" y="42" width="220" height="142" rx="11" fill="#1E181A" stroke="#531B24" strokeWidth="1.5" />
        <rect x="58" y="50" width="204" height="124" rx="5" fill={`url(#scr-${product.id})`} />
        <circle cx="215" cy="95" r="46" fill="#E7D8C3" opacity="0.14" />
        <rect x="74" y="70" width="96" height="8" rx="4" fill="#F3ECE2" opacity="0.9" />
        <rect x="74" y="86" width="138" height="6" rx="3" fill="#E7D8C3" opacity="0.55" />
        <rect x="74" y="122" width="64" height="24" rx="6" fill="#F3ECE2" opacity="0.92" />
        <path d="M28 187 H292 L276 205 H44 Z" fill="#C9BCA9" stroke="#6A2931" strokeWidth="1.2" />
        <rect x="132" y="189" width="56" height="5" rx="2.5" fill="#6A2931" opacity="0.5" />
      </svg>
    );
  }

  if (product.category === 'Smartphones') {
    return (
      <svg viewBox="0 0 320 260" style={{ width: '100%', height: '100%', display: 'block' }} aria-hidden="true">
        <rect width="320" height="260" fill="#EAE0D2" />
        <ellipse cx="160" cy="224" rx="54" ry="8" fill="rgba(83,27,36,0.14)" />
        <rect x="108" y="30" width="104" height="186" rx="18" fill="#1E181A" stroke="#531B24" strokeWidth="2" />
        <rect x="114" y="36" width="92" height="174" rx="14" fill={accent} />
        <rect x="142" y="42" width="36" height="9" rx="4.5" fill="#1E181A" />
        <circle cx="160" cy="118" r="34" fill="#E7D8C3" opacity="0.18" />
        <rect x="128" y="164" width="64" height="20" rx="6" fill="#F3ECE2" opacity="0.88" />
      </svg>
    );
  }

  if (product.category === 'Headphones') {
    return (
      <svg viewBox="0 0 320 260" style={{ width: '100%', height: '100%', display: 'block' }} aria-hidden="true">
        <rect width="320" height="260" fill="#EAE0D2" />
        <ellipse cx="160" cy="214" rx="76" ry="10" fill="rgba(83,27,36,0.14)" />
        <path d="M90 132 C90 66, 230 66, 230 132" fill="none" stroke={accent} strokeWidth="16" strokeLinecap="round" />
        <rect x="70" y="120" width="34" height="72" rx="17" fill="#2A1D20" stroke={accent} strokeWidth="2" />
        <rect x="216" y="120" width="34" height="72" rx="17" fill="#2A1D20" stroke={accent} strokeWidth="2" />
      </svg>
    );
  }

  if (product.category === 'Smartwatches') {
    return (
      <svg viewBox="0 0 320 260" style={{ width: '100%', height: '100%', display: 'block' }} aria-hidden="true">
        <rect width="320" height="260" fill="#EAE0D2" />
        <rect x="138" y="28" width="44" height="56" rx="8" fill={accent} />
        <rect x="138" y="166" width="44" height="56" rx="8" fill={accent} />
        <rect x="112" y="76" width="96" height="100" rx="22" fill="#21181B" stroke="#531B24" strokeWidth="3" />
        <text x="160" y="132" textAnchor="middle" fontSize="18" fontWeight="700" fill="#F3ECE2">10:08</text>
      </svg>
    );
  }

  if (product.category === 'Tablets') {
    return (
      <svg viewBox="0 0 320 260" style={{ width: '100%', height: '100%', display: 'block' }} aria-hidden="true">
        <rect width="320" height="260" fill="#EAE0D2" />
        <rect x="64" y="34" width="192" height="192" rx="16" fill="#1E181A" stroke="#531B24" strokeWidth="2" />
        <rect x="74" y="44" width="172" height="172" rx="10" fill={accent} />
        <rect x="92" y="64" width="84" height="10" rx="5" fill="#F3ECE2" opacity="0.9" />
        <rect x="92" y="84" width="132" height="8" rx="4" fill="#E7D8C3" opacity="0.55" />
      </svg>
    );
  }

  if (product.category === 'Earbuds') {
    return (
      <svg viewBox="0 0 320 260" style={{ width: '100%', height: '100%', display: 'block' }} aria-hidden="true">
        <rect width="320" height="260" fill="#EAE0D2" />
        <rect x="96" y="72" width="128" height="128" rx="34" fill="#232325" stroke="#531B24" strokeWidth="2" />
        <circle cx="136" cy="128" r="18" fill="#F3ECE2" />
        <circle cx="184" cy="128" r="18" fill="#F3ECE2" />
        <rect x="132" y="142" width="8" height="28" rx="4" fill="#C6B7A2" />
        <rect x="180" y="142" width="8" height="28" rx="4" fill="#C6B7A2" />
      </svg>
    );
  }

  if (product.category === 'Cameras') {
    return (
      <svg viewBox="0 0 320 260" style={{ width: '100%', height: '100%', display: 'block' }} aria-hidden="true">
        <rect width="320" height="260" fill="#EAE0D2" />
        <rect x="68" y="82" width="184" height="118" rx="14" fill="#1E1E20" stroke="#531B24" strokeWidth="2" />
        <rect x="112" y="64" width="64" height="22" rx="6" fill="#2E2E32" />
        <circle cx="166" cy="142" r="42" fill="#323438" stroke="#C6B7A2" strokeWidth="4" />
        <circle cx="166" cy="142" r="24" fill="#141517" />
        <circle cx="158" cy="134" r="6" fill="#E7D8C3" opacity="0.55" />
      </svg>
    );
  }

  if (product.category === 'Televisions') {
    return (
      <svg viewBox="0 0 320 260" style={{ width: '100%', height: '100%', display: 'block' }} aria-hidden="true">
        <rect width="320" height="260" fill="#EAE0D2" />
        <rect x="34" y="48" width="252" height="146" rx="8" fill="#18191C" stroke="#531B24" strokeWidth="2" />
        <rect x="42" y="56" width="236" height="130" rx="4" fill="#531B24" opacity="0.88" />
        <circle cx="218" cy="108" r="46" fill="#E7D8C3" opacity="0.22" />
        <path d="M126 194 L110 218 H210 L194 194 Z" fill="#6A2931" />
      </svg>
    );
  }

  if (product.category === 'Speakers') {
    return (
      <svg viewBox="0 0 320 260" style={{ width: '100%', height: '100%', display: 'block' }} aria-hidden="true">
        <rect width="320" height="260" fill="#EAE0D2" />
        <rect x="64" y="92" width="192" height="78" rx="39" fill={accent} stroke="#531B24" strokeWidth="2" />
        <circle cx="96" cy="131" r="24" fill="#231D1F" />
        <circle cx="224" cy="131" r="24" fill="#231D1F" />
        <text x="160" y="137" textAnchor="middle" fontSize="16" fontWeight="700" fill="#F3ECE2">JBL</text>
      </svg>
    );
  }

  if (product.category === 'Gaming Consoles') {
    return (
      <svg viewBox="0 0 320 260" style={{ width: '100%', height: '100%', display: 'block' }} aria-hidden="true">
        <rect width="320" height="260" fill="#EAE0D2" />
        <path d="M126 42 L194 42 L204 218 H116 Z" fill="#F3ECE2" stroke="#531B24" strokeWidth="2" />
        <rect x="148" y="42" width="24" height="176" fill="#1F2024" />
        <line x1="146" y1="54" x2="146" y2="128" stroke="#531B24" strokeWidth="3" />
      </svg>
    );
  }

  if (product.category === 'Computer Accessories') {
    return (
      <svg viewBox="0 0 320 260" style={{ width: '100%', height: '100%', display: 'block' }} aria-hidden="true">
        <rect width="320" height="260" fill="#EAE0D2" />
        <ellipse cx="160" cy="132" rx="48" ry="74" fill={accent} stroke="#531B24" strokeWidth="2" />
        <rect x="155" y="76" width="10" height="28" rx="5" fill="#E7D8C3" />
      </svg>
    );
  }

  if (product.category === 'Bags') {
    return (
      <svg viewBox="0 0 320 260" style={{ width: '100%', height: '100%', display: 'block' }} aria-hidden="true">
        <rect width="320" height="260" fill="#EAE0D2" />
        <path d="M122 86 C122 44, 198 44, 198 86" fill="none" stroke="#531B24" strokeWidth="6" strokeLinecap="round" />
        <path d="M78 86 H242 L230 216 H90 Z" fill={accent} stroke="#531B24" strokeWidth="2" />
        <rect x="148" y="106" width="24" height="14" rx="4" fill="#E7D8C3" />
      </svg>
    );
  }

  if (product.domain === 'home') {
    return (
      <svg viewBox="0 0 320 260" style={{ width: '100%', height: '100%', display: 'block' }} aria-hidden="true">
        <rect width="320" height="260" fill="#EAE0D2" />
        {product.category === 'Tables' ? (
          <g>
            <rect x="52" y="96" width="216" height="16" rx="4" fill={accent} />
            <rect x="66" y="112" width="12" height="104" fill="#3D2923" />
            <rect x="242" y="112" width="12" height="104" fill="#3D2923" />
            <rect x="82" y="136" width="156" height="10" rx="2" fill="#C6B7A2" />
          </g>
        ) : product.category === 'Chairs' ? (
          <g>
            <rect x="122" y="42" width="76" height="92" rx="14" fill={accent} />
            <rect x="114" y="142" width="92" height="16" rx="6" fill="#28292D" />
            <rect x="155" y="158" width="10" height="44" fill="#531B24" />
            <line x1="120" y1="208" x2="200" y2="208" stroke="#531B24" strokeWidth="6" strokeLinecap="round" />
          </g>
        ) : product.category === 'Sofas' ? (
          <g>
            <rect x="48" y="104" width="224" height="68" rx="14" fill={accent} stroke="#531B24" strokeWidth="1.8" />
            <rect x="40" y="128" width="240" height="44" rx="10" fill="#DFCEB6" stroke="#531B24" strokeWidth="1.5" />
            <rect x="64" y="172" width="10" height="28" fill="#531B24" />
            <rect x="246" y="172" width="10" height="28" fill="#531B24" />
          </g>
        ) : product.category === 'Beds' || product.category === 'Mattresses' ? (
          <g>
            <rect x="52" y="72" width="216" height="48" rx="8" fill={accent} />
            <rect x="48" y="118" width="224" height="58" rx="8" fill="#F3ECE2" stroke="#531B24" strokeWidth="1.8" />
            <rect x="72" y="96" width="72" height="28" rx="8" fill="#E7D8C3" stroke="#6A2931" />
            <rect x="176" y="96" width="72" height="28" rx="8" fill="#E7D8C3" stroke="#6A2931" />
          </g>
        ) : product.category === 'Lighting' ? (
          <g>
            <path d="M120 56 H200 L214 114 H106 Z" fill="#F3ECE2" stroke="#531B24" strokeWidth="2" />
            <rect x="156" y="114" width="8" height="98" fill={accent} />
            <ellipse cx="160" cy="216" rx="44" ry="8" fill="#531B24" />
          </g>
        ) : product.category === 'Kitchen Appliances' ? (
          <g>
            <rect x="104" y="54" width="112" height="156" rx="22" fill="#232325" stroke="#531B24" strokeWidth="2" />
            <rect x="116" y="138" width="88" height="56" rx="10" fill="#3B3B40" />
            <rect x="144" y="156" width="32" height="8" rx="4" fill="#E7D8C3" />
          </g>
        ) : (
          <g>
            <rect x="104" y="34" width="112" height="190" rx="10" fill="#B2B5BA" stroke="#531B24" strokeWidth="1.8" />
            <line x1="104" y1="104" x2="216" y2="104" stroke="#531B24" strokeWidth="1.8" />
            <rect x="116" y="56" width="6" height="34" rx="3" fill="#531B24" />
            <rect x="116" y="122" width="6" height="52" rx="3" fill="#531B24" />
          </g>
        )}
      </svg>
    );
  }

  if (product.domain === 'beauty') {
    return (
      <svg viewBox="0 0 320 260" style={{ width: '100%', height: '100%', display: 'block' }} aria-hidden="true">
        <rect width="320" height="260" fill="#EAE0D2" />
        <rect x="122" y="90" width="76" height="126" rx="14" fill="#231D1F" stroke="#531B24" strokeWidth="2" />
        <rect x="130" y="116" width="60" height="72" rx="6" fill="#F3ECE2" />
        <rect x="142" y="42" width="36" height="48" rx="6" fill="#531B24" />
        <rect x="155" y="24" width="10" height="20" rx="5" fill="#C6B7A2" />
      </svg>
    );
  }

  if (product.category === 'Shoes') {
    return (
      <svg viewBox="0 0 320 260" style={{ width: '100%', height: '100%', display: 'block' }} aria-hidden="true">
        <rect width="320" height="260" fill="#EAE0D2" />
        <path d="M56 168 Q90 118 140 126 L186 98 L256 154 Q264 176 244 182 H64 Q48 180 56 168 Z" fill="#2A2A2E" />
        <path d="M54 180 H258 L252 196 H58 Z" fill="#F3ECE2" stroke="#531B24" strokeWidth="1.5" />
      </svg>
    );
  }

  if (product.domain === 'other') {
    return (
      <svg viewBox="0 0 320 260" style={{ width: '100%', height: '100%', display: 'block' }} aria-hidden="true">
        <rect width="320" height="260" fill="#EAE0D2" />
        {product.category === 'Travel Accessories' ? (
          <g>
            <rect x="136" y="28" width="48" height="32" rx="6" fill="none" stroke="#531B24" strokeWidth="5" />
            <rect x="96" y="56" width="128" height="156" rx="16" fill={accent} stroke="#531B24" strokeWidth="2" />
            <line x1="126" y1="68" x2="126" y2="200" stroke="#E7D8C3" strokeOpacity="0.4" strokeWidth="3" />
            <line x1="194" y1="68" x2="194" y2="200" stroke="#E7D8C3" strokeOpacity="0.4" strokeWidth="3" />
          </g>
        ) : product.category === 'Sports & Fitness' ? (
          <g>
            <rect x="64" y="114" width="192" height="24" rx="6" fill="#252528" />
            <rect x="78" y="84" width="28" height="84" rx="8" fill="#531B24" />
            <rect x="214" y="84" width="28" height="84" rx="8" fill="#531B24" />
          </g>
        ) : (
          <g>
            <rect x="94" y="42" width="132" height="176" rx="10" fill={accent} />
            <rect x="112" y="68" width="96" height="16" rx="4" fill="#F3ECE2" />
            <rect x="112" y="96" width="68" height="10" rx="3" fill="#E7D8C3" />
          </g>
        )}
      </svg>
    );
  }

  const silhouette = product.garmentOverlay?.silhouette || 'kurti';
  return (
    <svg viewBox="0 0 320 280" style={{ width: '100%', height: '100%', display: 'block' }} aria-hidden="true">
      <rect width="320" height="280" fill="#F6F2EC" />
      <path d="M160 20 C166 20, 169 26, 163 31 L160 35 L118 56 H202 L160 35" fill="none" stroke="#6A2931" strokeWidth="2.2" />
      {silhouette === 'dress' && (
        <path d="M128 56 L192 56 L204 114 L224 236 H96 L116 114 Z" fill={accent} stroke="#531B24" strokeWidth="1.6" />
      )}
      {silhouette === 'pants' && (
        <path d="M114 56 H206 L218 244 H168 L160 124 L152 244 H102 Z" fill={accent} stroke="#531B24" strokeWidth="1.6" />
      )}
      {silhouette === 'saree' && (
        <g>
          <path d="M116 56 H204 L218 240 H102 Z" fill={accent} stroke="#531B24" strokeWidth="1.6" />
          <path d="M116 56 L210 182 L182 240 L102 104 Z" fill="#D8B979" opacity="0.6" />
        </g>
      )}
      {silhouette === 'blazer' && (
        <g>
          <path d="M114 56 L78 104 L100 116 L120 94 L116 216 H204 L200 94 L220 116 L242 104 L206 56 L160 116 Z" fill={accent} stroke="#531B24" strokeWidth="1.6" />
          <path d="M140 56 L160 116 L180 56 Z" fill="#F3ECE2" />
        </g>
      )}
      {(silhouette === 'kurti' || silhouette === 'shirt' || silhouette === 'jacket' || silhouette === 'tshirt' || silhouette === 'top' || silhouette === 'coord') && (
        <path d="M118 56 L82 98 L104 114 L120 92 L114 216 H206 L200 92 L216 114 L238 98 L202 56 Z" fill={accent} stroke="#531B24" strokeWidth="1.6" />
      )}
    </svg>
  );
}

/**
 * Strips light off-white studio backgrounds (#F6F2EC / #FFFFFF) from a real garment photo
 * and returns a clean transparent-background Canvas ready to composite onto a person's photo!
 */
function createTransparentGarmentCanvas(img: HTMLImageElement): HTMLCanvasElement {
  const c = document.createElement('canvas');
  c.width = img.naturalWidth || img.width;
  c.height = img.naturalHeight || img.height;
  const ctx = c.getContext('2d');
  if (!ctx) return c;
  ctx.drawImage(img, 0, 0);
  const imgData = ctx.getImageData(0, 0, c.width, c.height);
  const d = imgData.data;

  // Sample top-left pixel as studio background reference
  const bgR = d[0];
  const bgG = d[1];
  const bgB = d[2];

  for (let i = 0; i < d.length; i += 4) {
    const r = d[i];
    const g = d[i + 1];
    const b = d[i + 2];
    const dist = Math.sqrt((r - bgR) ** 2 + (g - bgG) ** 2 + (b - bgB) ** 2);
    // Remove bright studio backdrop while preserving light ivory garments with edge feathering
    const isNearEdge = i / 4 < c.width * 18 || (i / 4) % c.width < 18 || (i / 4) % c.width > c.width - 18;
    if (dist < 22 || (isNearEdge && dist < 36)) {
      d[i + 3] = 0;
    } else if (dist < 42) {
      d[i + 3] = Math.round(((dist - 22) / 20) * 255);
    }
  }
  ctx.putImageData(imgData, 0, 0);
  return c;
}

export interface GarmentPlacement {
  scale: number; // e.g. 0.56
  offsetX: number; // -80..80
  offsetY: number; // -80..80
}

export async function compositeRealGarmentOnSubject(
  subjectSrc: string,
  product: Product,
  garmentColorHex: string,
  rotationDeg = 0,
  placement: GarmentPlacement = { scale: 0.62, offsetX: 0, offsetY: 16 }
): Promise<string> {
  const loadImage = (src: string) =>
    new Promise<HTMLImageElement>((resolve, reject) => {
      const im = new Image();
      im.crossOrigin = 'anonymous';
      im.onload = () => resolve(im);
      im.onerror = reject;
      im.src = src;
    });

  const canvas = document.createElement('canvas');
  canvas.width = 440;
  canvas.height = 580;
  const ctx = canvas.getContext('2d');
  if (!ctx) return subjectSrc;

  ctx.fillStyle = '#F3ECE2';
  ctx.fillRect(0, 0, 440, 580);

  try {
    const subjImg = await loadImage(subjectSrc);
    ctx.save();
    ctx.translate(220, 290);
    ctx.rotate((rotationDeg * Math.PI) / 180);
    const scale = Math.max(440 / subjImg.width, 580 / subjImg.height);
    ctx.drawImage(subjImg, (-subjImg.width * scale) / 2, (-subjImg.height * scale) / 2, subjImg.width * scale, subjImg.height * scale);
    ctx.restore();
  } catch {
    // keep warm backdrop
  }

  // Composite the EXACT real dress image if available!
  if (product.imageUrl) {
    try {
      const gImg = await loadImage(product.imageUrl);
      const cutout = createTransparentGarmentCanvas(gImg);
      const targetW = 440 * placement.scale;
      const targetH = targetW * (cutout.height / cutout.width);
      const dx = 220 - targetW / 2 + placement.offsetX;
      const dy = 132 + placement.offsetY;

      ctx.save();
      ctx.shadowColor = 'rgba(40, 15, 20, 0.25)';
      ctx.shadowBlur = 14;
      ctx.drawImage(cutout, dx, dy, targetW, targetH);
      ctx.restore();
    } catch {
      // fallback if image load fails
    }
  } else if (product.garmentOverlay) {
    drawGarmentFallback(ctx, 440, 580, product.garmentOverlay, garmentColorHex);
  }

  ctx.fillStyle = 'rgba(83, 27, 36, 0.88)';
  ctx.fillRect(14, 536, 332, 28);
  ctx.fillStyle = '#F3ECE2';
  ctx.font = '600 11.5px Inter, sans-serif';
  ctx.fillText(`Demo Try-On · Exact Garment: ${product.brand}`, 22, 554);

  return canvas.toDataURL('image/png');
}

function drawGarmentFallback(ctx: CanvasRenderingContext2D, w: number, _h: number, g: GarmentSvgOverlay, colorHex: string) {
  const cx = w / 2;
  ctx.fillStyle = colorHex || g.primaryHex;
  ctx.beginPath();
  ctx.moveTo(cx - 56, 152);
  ctx.lineTo(cx - 98, 224);
  ctx.lineTo(cx - 76, 236);
  ctx.lineTo(cx - 54, 198);
  ctx.lineTo(cx - 64, 412);
  ctx.lineTo(cx + 64, 412);
  ctx.lineTo(cx + 54, 198);
  ctx.lineTo(cx + 76, 236);
  ctx.lineTo(cx + 98, 224);
  ctx.lineTo(cx + 56, 152);
  ctx.closePath();
  ctx.fill();
}

export function renderAiModelCanvas(prefs: AiModelPrefs, garment?: GarmentSvgOverlay, garmentColor?: string): string {
  const canvas = document.createElement('canvas');
  canvas.width = 440;
  canvas.height = 580;
  const ctx = canvas.getContext('2d');
  if (!ctx) return '';

  const grad = ctx.createLinearGradient(0, 0, 0, 580);
  grad.addColorStop(0, '#F3ECE2');
  grad.addColorStop(1, '#E7D8C3');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, 440, 580);

  const cx = 220;
  const isBroad = prefs.proportions === 'Broad' || prefs.proportions === 'Curvy';
  const bodyScale = isBroad ? 1.1 : prefs.proportions === 'Petite' ? 0.92 : 1.0;

  ctx.fillStyle = prefs.hairHex || '#231A17';
  if (prefs.hairstyle === 'Soft Waves' || prefs.hairstyle === 'Long Straight') {
    ctx.beginPath();
    ctx.ellipse(cx, 112, 34, 46, 0, 0, Math.PI * 2);
    ctx.fill();
  }

  ctx.fillStyle = prefs.skinHex || '#C68E68';
  ctx.fillRect(cx - 12, 126, 24, 30);
  ctx.beginPath();
  ctx.ellipse(cx, 102, 26, 32, 0, 0, Math.PI * 2);
  ctx.fill();

  ctx.fillStyle = prefs.hairHex || '#231A17';
  ctx.beginPath();
  ctx.arc(cx, 92, 27, Math.PI, Math.PI * 2);
  ctx.fill();

  ctx.fillStyle = prefs.skinHex || '#C68E68';
  ctx.fillRect(cx - 64 * bodyScale, 165, 16, 130);
  ctx.fillRect(cx + 48 * bodyScale, 165, 16, 130);
  ctx.fillRect(cx - 38 * bodyScale, 325, 28, 188);
  ctx.fillRect(cx + 10 * bodyScale, 325, 28, 188);

  if (!garment) {
    ctx.fillStyle = '#C6B7A2';
    ctx.fillRect(cx - 48 * bodyScale, 154, 96 * bodyScale, 150);
    ctx.fillStyle = '#6A2931';
    ctx.fillRect(cx - 46 * bodyScale, 304, 92 * bodyScale, 115);
  } else {
    drawGarmentFallback(ctx, 440, 580, garment, garmentColor || garment.primaryHex);
  }

  ctx.fillStyle = 'rgba(83, 27, 36, 0.72)';
  ctx.font = '600 12px Inter, sans-serif';
  ctx.fillText(`AI Model · ${prefs.heightRange} · ${prefs.proportions}`, 20, 556);
  return canvas.toDataURL('image/png');
}

export function BeforeAfterSlider({
  beforeSrc,
  afterSrc,
  beforeLabel = 'Original',
  afterLabel = 'AI Try-On',
}: {
  beforeSrc: string;
  afterSrc: string;
  beforeLabel?: string;
  afterLabel?: string;
}) {
  const [split, setSplit] = useState(52);

  return (
    <div style={{ position: 'relative', width: '100%', maxWidth: 440, aspectRatio: '440 / 580', borderRadius: 16, overflow: 'hidden', border: '1px solid var(--border-subtle)', background: 'var(--bg-secondary)', margin: '0 auto' }}>
      <img src={afterSrc} alt={afterLabel} style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }} />
      <div style={{ position: 'absolute', inset: 0, clipPath: `inset(0 ${100 - split}% 0 0)` }}>
        <img src={beforeSrc} alt={beforeLabel} style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }} />
      </div>
      <div style={{ position: 'absolute', top: 0, bottom: 0, left: `${split}%`, width: 2, background: '#531B24', transform: 'translateX(-1px)', pointerEvents: 'none' }}>
        <div style={{ position: 'absolute', top: '50%', left: '50%', transform: 'translate(-50%, -50%)', width: 34, height: 34, borderRadius: '50%', background: '#531B24', color: '#F3ECE2', display: 'grid', placeItems: 'center', fontSize: 12, fontWeight: 700, boxShadow: '0 4px 12px rgba(83,27,36,0.35)' }}>
          ⇄
        </div>
      </div>
      <span className="badge badge-beige" style={{ position: 'absolute', top: 12, left: 12 }}>{beforeLabel}</span>
      <span className="badge badge-brand" style={{ position: 'absolute', top: 12, right: 12 }}>{afterLabel}</span>
      <input
        type="range"
        min={5}
        max={95}
        value={split}
        onChange={(e) => setSplit(Number(e.target.value))}
        aria-label="Before and after comparison slider"
        style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', opacity: 0, cursor: 'ew-resize' }}
      />
    </div>
  );
}
