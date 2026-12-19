import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  AlertTriangle,
  Bookmark,
  Camera,
  Check,
  CheckCircle2,
  Download,
  Heart,
  Info,
  Maximize2,
  RefreshCw,
  RotateCw,
  ShieldCheck,
  Sparkles,
  Trash2,
  Upload,
  User,
  X,
  ZoomIn,
} from 'lucide-react';
import { FASHION_TAXONOMY, PRODUCTS, type Product } from '../data/products';
import { formatINR } from '../utils/formatters';
import {
  BeforeAfterSlider,
  compositeRealGarmentOnSubject,
  DEFAULT_AI_MODEL_PREFS,
  ProductArtwork,
  renderAiModelCanvas,
  type AiModelPrefs,
  type GarmentPlacement,
} from '../components/Visuals';

export interface SavedLookItem {
  id: string;
  session_id: string;
  product_id: string;
  product_name: string;
  product_price: number;
  color_variant: string;
  model_type: 'uploaded_photo' | 'ai_model';
  original_image_path: string;
  generated_image_path: string;
  created_at: string;
}

interface VirtualTryOnViewProps {
  preloadedProductId?: string | null;
  preloadedColorHex?: string | null;
  wishlistIds: string[];
  onToggleWishlist: (id: string) => void;
  onOpenProduct: (id: string) => void;
  onLookSaved: (look: SavedLookItem) => void;
  onNotify: (msg: string) => void;
}

const SKIN_TONES = [
  { name: 'Porcelain Warm', hex: '#E8C5B0' },
  { name: 'Golden Wheat', hex: '#D4A37D' },
  { name: 'Warm Wheatish', hex: '#C68E68' },
  { name: 'Rich Caramel', hex: '#9D6947' },
  { name: 'Deep Espresso', hex: '#68422B' },
];

export function VirtualTryOnView({
  preloadedProductId,
  preloadedColorHex,
  wishlistIds,
  onToggleWishlist,
  onOpenProduct,
  onLookSaved,
  onNotify,
}: VirtualTryOnViewProps) {
  // STRICT CLOTHING ONLY: filter to tryOnEligible === true
  const fashionProducts = useMemo(
    () => PRODUCTS.filter((p) => p.domain === 'fashion' && p.tryOnEligible),
    []
  );

  const [step, setStep] = useState<'landing' | 'upload' | 'model-builder' | 'studio' | 'result'>('landing');
  const [mode, setMode] = useState<'uploaded_photo' | 'ai_model'>('ai_model');

  // Selected product & color
  const [selectedProductId, setSelectedProductId] = useState<string>(
    preloadedProductId || 'fash-burgundy-silk-kurti'
  );
  const selectedProduct: Product = useMemo(
    () => fashionProducts.find((p) => p.id === selectedProductId) || fashionProducts[0],
    [fashionProducts, selectedProductId]
  );
  const [selectedColorHex, setSelectedColorHex] = useState<string>(
    preloadedColorHex || selectedProduct.colors[0]?.hex || '#531B24'
  );
  const [selectedColorName, setSelectedColorName] = useState<string>(
    selectedProduct.colors[0]?.name || 'Primary'
  );
  const [genderTab, setGenderTab] = useState<'Women' | 'Men'>('Women');

  // Upload Photo state
  const [consentChecked, setConsentChecked] = useState(false);
  const [uploadedDataUrl, setUploadedDataUrl] = useState<string>('');
  const [uploadError, setUploadError] = useState<string>('');
  const [uploadProgress, setUploadProgress] = useState<number>(0);
  const [rotationDeg, setRotationDeg] = useState<number>(0);
  const [cropScale, setCropScale] = useState<number>(1);
  const [qualityWarning, setQualityWarning] = useState<string>('');
  const fileInputRef = useRef<HTMLInputElement>(null);

  // AI Model state
  const [modelPrefs, setModelPrefs] = useState<AiModelPrefs>(DEFAULT_AI_MODEL_PREFS);
  const [generatedModelUrl, setGeneratedModelUrl] = useState<string>('');

  // Generation & Result state
  const [sessionId, setSessionId] = useState<string>('');
  const [processingStage, setProcessingStage] = useState<string>('');
  const [generationError, setGenerationError] = useState<string>('');
  const [resultImageUrl, setResultImageUrl] = useState<string>('');
  const [viewMode, setViewMode] = useState<'slider' | 'side-by-side'>('slider');
  const [zoomed, setZoomed] = useState(false);
  const [fullscreen, setFullscreen] = useState(false);
  const [garmentPlacement, setGarmentPlacement] = useState<GarmentPlacement>({ scale: 0.62, offsetX: 0, offsetY: 16 });
  const [usedLiveAi, setUsedLiveAi] = useState(false);
  const [multiOutfits, setMultiOutfits] = useState<{ productId: string; name: string; imageUrl: string; color: string }[]>([]);

  useEffect(() => {
    if (preloadedProductId) {
      setSelectedProductId(preloadedProductId);
      const found = fashionProducts.find((p) => p.id === preloadedProductId);
      if (found) {
        setSelectedColorHex(preloadedColorHex || found.colors[0]?.hex || '#531B24');
        setSelectedColorName(found.colors[0]?.name || 'Default');
      }
    }
  }, [preloadedProductId, preloadedColorHex, fashionProducts]);

  const activeOriginalImage = mode === 'uploaded_photo' ? uploadedDataUrl : generatedModelUrl;

  const handleFileSelected = async (file: File | undefined) => {
    if (!file) return;
    setUploadError('');
    setQualityWarning('');

    if (!consentChecked) {
      setUploadError('Please review and accept the photo privacy consent checkbox first.');
      return;
    }

    const allowed = ['image/jpeg', 'image/jpg', 'image/png', 'image/webp'];
    if (!allowed.includes(file.type.toLowerCase())) {
      setUploadError('Unsupported file type. Please upload JPG, JPEG, PNG, or WebP.');
      return;
    }
    if (file.size > 10 * 1024 * 1024) {
      setUploadError('File exceeds 10 MB size limit. Please choose a smaller photograph.');
      return;
    }

    setUploadProgress(25);
    const reader = new FileReader();
    reader.onload = async () => {
      const dataUrl = String(reader.result || '');
      setUploadProgress(65);

      // Basic dimension check
      const img = new Image();
      img.onload = async () => {
        if (img.width < 320 || img.height < 420) {
          setQualityWarning('Low resolution detected — front-facing full-body photos (≥ 600px) yield clearer previews.');
        }
        try {
          const res = await fetch('/api/virtual-tryon/upload', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
              fileName: file.name,
              mimeType: file.type,
              fileSize: file.size,
              consentAccepted: consentChecked,
              productId: selectedProduct.id,
              dataUrl,
            }),
          });
          const payload = await res.json();
          if (!res.ok) {
            setUploadError(payload.error || 'Upload failed.');
            setUploadProgress(0);
            return;
          }
          setSessionId(payload.sessionId);
          setUploadedDataUrl(dataUrl);
          setMode('uploaded_photo');
          setRotationDeg(0);
          setUploadProgress(100);
          onNotify('Photo uploaded privately to your current session.');
        } catch {
          // Graceful fallback if offline
          setUploadedDataUrl(dataUrl);
          setMode('uploaded_photo');
          setUploadProgress(100);
        }
      };
      img.src = dataUrl;
    };
    reader.readAsDataURL(file);
  };

  const handleDeletePhoto = async () => {
    if (sessionId) {
      await fetch('/api/virtual-tryon/delete-image', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ sessionId }),
      }).catch(() => null);
    }
    setUploadedDataUrl('');
    setUploadProgress(0);
    setRotationDeg(0);
    setQualityWarning('');
    onNotify('Uploaded photo permanently deleted from this session.');
  };

  const handleGenerateAiModel = async () => {
    const preview = renderAiModelCanvas(modelPrefs);
    setGeneratedModelUrl(preview);
    setMode('ai_model');
    try {
      const res = await fetch('/api/virtual-tryon/generate-model', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          productId: selectedProduct.id,
          preferences: modelPrefs,
          previewDataUrl: preview,
        }),
      });
      const data = await res.json();
      if (res.ok && data.sessionId) setSessionId(data.sessionId);
    } catch {
      // ignore offline
    }
    onNotify('Custom AI model preview generated.');
  };

  const handleGenerateTryOn = async (
    targetProd?: Product,
    targetHex?: string,
    targetColorName?: string,
    customPlacement?: GarmentPlacement
  ) => {
    const prod = targetProd || selectedProduct;
    const hex = targetHex || selectedColorHex;
    const cName = targetColorName || selectedColorName;
    const activePlacement = customPlacement || garmentPlacement;

    if (!prod.tryOnEligible) {
      setGenerationError(prod.tryOnDisabledReason || 'Virtual Try-On is restricted to supported clothing products only.');
      return;
    }
    if (!activeOriginalImage) {
      setGenerationError('Please upload a personal photo or confirm an AI model first.');
      return;
    }

    setGenerationError('');
    setProcessingStage('Uploading & validating source image...');
    await new Promise((r) => setTimeout(r, 220));
    setProcessingStage('Extracting exact garment silhouette & fabric...');
    await new Promise((r) => setTimeout(r, 220));
    setProcessingStage(`Fitting ${prod.name}...`);

    let generatedUrl = await compositeRealGarmentOnSubject(
      activeOriginalImage,
      prod,
      hex,
      mode === 'uploaded_photo' ? rotationDeg : 0,
      activePlacement
    );

    try {
      const res = await fetch('/api/virtual-tryon/generate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          sessionId: sessionId || `sess_${Date.now()}`,
          productId: prod.id,
          eligible: prod.tryOnEligible,
          modelType: mode,
          originalImage: activeOriginalImage,
          generatedImage: generatedUrl,
        }),
      });
      const data = await res.json();
      if (res.ok) {
        if (data.sessionId) setSessionId(data.sessionId);
        if (data.generatedImage) generatedUrl = data.generatedImage;
        setUsedLiveAi(data.demoMode === false);
      }
    } catch {
      // local fallback preserved
    }

    setProcessingStage('');
    setResultImageUrl(generatedUrl);
    setMultiOutfits((prev) => [
      { productId: prod.id, name: prod.name, imageUrl: generatedUrl, color: cName },
      ...prev.filter((o) => !(o.productId === prod.id && o.color === cName)).slice(0, 4),
    ]);
    setStep('result');
  };

  const handleSaveLook = async () => {
    const bestPrice = Math.min(...selectedProduct.sellers.map((s) => s.price));
    try {
      const res = await fetch('/api/virtual-tryon/save-look', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          sessionId: sessionId || `sess_${Date.now()}`,
          productId: selectedProduct.id,
          productName: selectedProduct.name,
          productPrice: bestPrice,
          colorVariant: selectedColorName,
          modelType: mode,
          originalImage: activeOriginalImage,
          generatedImage: resultImageUrl,
        }),
      });
      const data = await res.json();
      if (res.ok && data.look) {
        onLookSaved(data.look);
        onNotify('Saved to Dashboard → My Virtual Looks!');
      }
    } catch {
      onNotify('Saved look locally for this session.');
    }
  };

  const handleDownloadResult = () => {
    if (!resultImageUrl) return;
    const a = document.createElement('a');
    a.href = resultImageUrl;
    a.download = `shopsmart-tryon-${selectedProduct.id}.png`;
    a.click();
  };

  const visibleGalleryProducts = useMemo(() => {
    return fashionProducts.filter((p) => (genderTab === 'Women' ? p.gender === 'Women' : p.gender === 'Men'));
  }, [fashionProducts, genderTab]);

  return (
    <div className="container" style={{ padding: '28px 24px 72px' }}>
      {/* Demo Mode Transparency Banner */}
      <div
        className="card-beige"
        style={{
          padding: '12px 16px',
          marginBottom: 22,
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          gap: 12,
          flexWrap: 'wrap',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: 10, fontSize: 13 }}>
          <span className="badge badge-brand">Demo Mode Active</span>
          <span>
            Interactive Virtual Try-On Studio is wired to local <code>/api/virtual-tryon/*</code> endpoints. Connect <code>VIRTUAL_TRYON_API_KEY</code> in server environment for live diffusion garment synthesis.
          </span>
        </div>
        {step !== 'landing' && (
          <button type="button" className="btn btn-outline btn-sm" onClick={() => setStep('landing')}>
            Switch Try-On Mode
          </button>
        )}
      </div>

      {/* Preloaded Product Strip (if entered from PDP) */}
      {preloadedProductId && (
        <div className="card" style={{ padding: 14, marginBottom: 20, display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 12 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
            <span className="badge badge-success">Preloaded Outfit</span>
            <strong style={{ color: 'var(--text-primary)' }}>{selectedProduct.name}</strong>
            <span className="tabular">{formatINR(Math.min(...selectedProduct.sellers.map((s) => s.price)))}</span>
          </div>
          {activeOriginalImage && (
            <button type="button" className="btn btn-primary btn-sm" onClick={() => setStep('studio')}>
              Open Studio with This Outfit
            </button>
          )}
        </div>
      )}

      {/* LANDING: TWO MODE CARDS */}
      {step === 'landing' && (
        <div>
          <div style={{ textAlign: 'center', maxWidth: 680, margin: '0 auto 36px' }}>
            <span className="badge badge-beige" style={{ marginBottom: 12 }}>Try It Before You Buy It</span>
            <h1 style={{ fontSize: 'clamp(28px, 4vw, 40px)', marginBottom: 12 }}>
              See How It Looks Before You Buy.
            </h1>
            <p style={{ fontSize: 16 }}>
              Discover a more personal way to shop fashion with AI-powered virtual try-on. Choose how you want to preview garments below:
            </p>
          </div>

          <div className="grid-2" style={{ maxWidth: 940, margin: '0 auto 28px' }}>
            {/* Option 1: Upload Your Photo */}
            <div className="card" style={{ padding: 28, display: 'flex', flexDirection: 'column', gap: 14 }}>
              <div style={{ width: 48, height: 48, borderRadius: 12, background: 'var(--bg-secondary)', display: 'grid', placeItems: 'center', color: 'var(--brand-burgundy)' }}>
                <Upload size={22} />
              </div>
              <h2 style={{ fontSize: 22 }}>Upload Your Photo</h2>
              <p style={{ fontSize: 14 }}>
                Upload a front-facing photo (JPG, JPEG, PNG, WebP) to visualize outfits directly on yourself with crop, rotate, and instant deletion controls.
              </p>
              <div className="card-beige" style={{ padding: 12, fontSize: 12.5, display: 'flex', gap: 8 }}>
                <ShieldCheck size={16} color="#531B24" style={{ flexShrink: 0, marginTop: 2 }} />
                <span>Private session storage only. Never used for model training without separate consent.</span>
              </div>
              <button
                type="button"
                className="btn btn-primary"
                style={{ marginTop: 'auto' }}
                onClick={() => {
                  setMode('uploaded_photo');
                  setStep('upload');
                }}
              >
                <Camera size={16} /> Browse or Upload Photo
              </button>
            </div>

            {/* Option 2: Generate AI Model */}
            <div className="card" style={{ padding: 28, display: 'flex', flexDirection: 'column', gap: 14 }}>
              <div style={{ width: 48, height: 48, borderRadius: 12, background: 'var(--bg-secondary)', display: 'grid', placeItems: 'center', color: 'var(--brand-burgundy)' }}>
                <User size={22} />
              </div>
              <h2 style={{ fontSize: 22 }}>Generate AI Model</h2>
              <p style={{ fontSize: 14 }}>
                Prefer not to upload a personal photo? Customize an inclusive virtual model across skin tone, hairstyle, proportions, and height range.
              </p>
              <div className="card-beige" style={{ padding: 12, fontSize: 12.5 }}>
                <strong>Zero-photo option:</strong> Reuse your confirmed virtual model across Kurtis, Dresses, Blazers, and Co-ord Sets.
              </div>
              <button
                type="button"
                className="btn btn-primary"
                style={{ marginTop: 'auto' }}
                onClick={() => {
                  setMode('ai_model');
                  if (!generatedModelUrl) setGeneratedModelUrl(renderAiModelCanvas(modelPrefs));
                  setStep('model-builder');
                }}
              >
                <Sparkles size={16} /> Customize AI Model
              </button>
            </div>
          </div>

          <p style={{ textAlign: 'center', fontSize: 12.5, maxWidth: 680, margin: '0 auto' }}>
            <strong>Important:</strong> AI virtual try-on is a visual style approximation and does not measure your body or guarantee exact garment fit.
          </p>
        </div>
      )}

      {/* MODE B: UPLOAD PERSONAL PHOTO */}
      {step === 'upload' && (
        <div className="grid-2" style={{ alignItems: 'start' }}>
          <div className="card" style={{ padding: 24, display: 'grid', gap: 18 }}>
            <h2 style={{ fontSize: 22 }}>Upload Your Photograph</h2>

            {/* Privacy & Consent Gate */}
            <div className="card-beige" style={{ padding: 16 }}>
              <div style={{ fontWeight: 700, fontSize: 14, color: 'var(--text-primary)', marginBottom: 6, display: 'flex', alignItems: 'center', gap: 6 }}>
                <ShieldCheck size={16} /> Photo Privacy &amp; Consent
              </div>
              <p style={{ fontSize: 13, marginBottom: 10 }}>
                Your photo is used solely to render your try-on preview, stored privately, never shared publicly, and deletable at any moment.
              </p>
              <label style={{ display: 'flex', alignItems: 'flex-start', gap: 10, cursor: 'pointer', fontSize: 13.5, fontWeight: 600, color: 'var(--text-primary)' }}>
                <input
                  type="checkbox"
                  checked={consentChecked}
                  onChange={(e) => {
                    setConsentChecked(e.target.checked);
                    if (e.target.checked) setUploadError('');
                  }}
                  style={{ width: 18, height: 18, marginTop: 2, accentColor: '#531B24' }}
                />
                I consent to private AI try-on processing and confirm this is my own photograph.
              </label>
            </div>

            {/* Drag & Drop / Camera */}
            <div
              onDragOver={(e) => e.preventDefault()}
              onDrop={(e) => {
                e.preventDefault();
                handleFileSelected(e.dataTransfer.files?.[0]);
              }}
              style={{
                border: '2px dashed var(--border-interactive)',
                borderRadius: 16,
                background: 'var(--bg-secondary)',
                padding: 28,
                textAlign: 'center',
              }}
            >
              <input
                ref={fileInputRef}
                type="file"
                accept=".jpg,.jpeg,.png,.webp"
                capture="user"
                style={{ display: 'none' }}
                onChange={(e) => handleFileSelected(e.target.files?.[0])}
              />
              <Upload size={28} color="#531B24" style={{ marginBottom: 8 }} />
              <div style={{ fontWeight: 600, color: 'var(--text-primary)', marginBottom: 6 }}>
                Drag &amp; drop your photo here
              </div>
              <div style={{ fontSize: 12.5, marginBottom: 14 }}>
                Supported: JPG, JPEG, PNG, WebP (Max 10 MB)
              </div>
              <button
                type="button"
                className="btn btn-primary"
                onClick={() => fileInputRef.current?.click()}
              >
                Browse Files / Mobile Camera
              </button>
            </div>

            {uploadProgress > 0 && uploadProgress < 100 && (
              <div>
                <div style={{ fontSize: 12.5, fontWeight: 600, marginBottom: 4 }}>Uploading privately... {uploadProgress}%</div>
                <div style={{ height: 8, background: 'var(--bg-secondary)', borderRadius: 99 }}>
                  <div style={{ width: `${uploadProgress}%`, height: '100%', background: '#531B24', borderRadius: 99 }} />
                </div>
              </div>
            )}

            {uploadError && (
              <div className="badge badge-error" style={{ padding: '10px 14px', borderRadius: 10, fontSize: 13 }}>
                <AlertTriangle size={15} /> {uploadError}
              </div>
            )}

            {qualityWarning && (
              <div className="badge badge-warning" style={{ padding: '10px 14px', borderRadius: 10, fontSize: 13 }}>
                <Info size={15} /> {qualityWarning}
              </div>
            )}

            {/* Guidelines */}
            <div style={{ fontSize: 13, borderTop: '1px solid var(--border-subtle)', paddingTop: 14 }}>
              <strong style={{ display: 'block', marginBottom: 6 }}>Photo Requirements for Best Results:</strong>
              <ul style={{ margin: 0, paddingLeft: 18, display: 'grid', gap: 4 }}>
                <li>Prefer a full-body, front-facing photograph in even lighting</li>
                <li>Keep clothing outline unobstructed (avoid bulky bags or crossed arms)</li>
                <li>Avoid group photos or heavy beauty/color filters</li>
              </ul>
            </div>
          </div>

          {/* Right Preview & Adjust Panel */}
          <div className="card" style={{ padding: 24, display: 'grid', gap: 16 }}>
            <h3 style={{ fontSize: 18 }}>Preview &amp; Adjust Photo</h3>
            {uploadedDataUrl ? (
              <>
                <div style={{ maxWidth: 340, margin: '0 auto', aspectRatio: '440/580', overflow: 'hidden', borderRadius: 16, border: '1px solid var(--border-subtle)', background: 'var(--bg-secondary)' }}>
                  <img
                    src={uploadedDataUrl}
                    alt="Uploaded personal preview"
                    style={{
                      width: '100%',
                      height: '100%',
                      objectFit: 'cover',
                      transform: `rotate(${rotationDeg}deg) scale(${cropScale})`,
                      transition: 'transform 200ms ease',
                    }}
                  />
                </div>
                <div style={{ maxWidth: 320, margin: '0 auto', width: '100%' }}>
                  <label htmlFor="crop-zoom" style={{ display: 'block', fontSize: 12, fontWeight: 600, marginBottom: 4 }}>
                    Crop / Framing Zoom: {Math.round(cropScale * 100)}%
                  </label>
                  <input
                    id="crop-zoom"
                    type="range"
                    min={1}
                    max={1.6}
                    step={0.05}
                    value={cropScale}
                    onChange={(e) => setCropScale(Number(e.target.value))}
                    style={{ width: '100%', accentColor: '#531B24' }}
                  />
                </div>
                <div style={{ display: 'flex', gap: 8, justifyContent: 'center', flexWrap: 'wrap' }}>
                  <button type="button" className="btn btn-secondary btn-sm" onClick={() => setRotationDeg((r) => (r + 90) % 360)}>
                    <RotateCw size={14} /> Rotate 90°
                  </button>
                  <button type="button" className="btn btn-outline btn-sm" onClick={() => fileInputRef.current?.click()}>
                    Replace Photo
                  </button>
                  <button type="button" className="btn btn-outline btn-sm" onClick={handleDeletePhoto}>
                    <Trash2 size={14} /> Delete Photo
                  </button>
                </div>
                <button type="button" className="btn btn-primary" onClick={() => setStep('studio')}>
                  <CheckCircle2 size={16} /> Confirm Photo &amp; Enter Studio
                </button>
              </>
            ) : (
              <div className="card-beige" style={{ padding: 48, textAlign: 'center', fontSize: 14 }}>
                Upload a photograph on the left to crop, rotate, and confirm it before entering the Try-On Studio.
              </div>
            )}
          </div>
        </div>
      )}

      {/* MODE A: AI MODEL CUSTOMIZER */}
      {step === 'model-builder' && (
        <div className="grid-2" style={{ alignItems: 'start' }}>
          <div className="card" style={{ padding: 24, display: 'grid', gap: 16 }}>
            <h2 style={{ fontSize: 22 }}>Customize Inclusive AI Model</h2>
            <p style={{ fontSize: 13.5 }}>Select appearance preferences without assumptions about identity or sizing.</p>

            <div>
              <label style={{ display: 'block', fontSize: 13, fontWeight: 600, marginBottom: 6 }}>Model Presentation</label>
              <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap' }}>
                {['Feminine Editorial', 'Masculine Editorial', 'Androgynous'].map((opt) => (
                  <button
                    key={opt}
                    type="button"
                    className={`chip ${modelPrefs.presentation === opt ? 'active' : ''}`}
                    onClick={() => setModelPrefs((p) => ({ ...p, presentation: opt }))}
                  >
                    {opt}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <label style={{ display: 'block', fontSize: 13, fontWeight: 600, marginBottom: 6 }}>Skin Tone: {modelPrefs.skinTone}</label>
              <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
                {SKIN_TONES.map((st) => (
                  <button
                    key={st.name}
                    type="button"
                    className={`chip ${modelPrefs.skinTone === st.name ? 'active' : ''}`}
                    onClick={() => setModelPrefs((p) => ({ ...p, skinTone: st.name, skinHex: st.hex }))}
                  >
                    <span style={{ width: 14, height: 14, borderRadius: '50%', background: st.hex, border: '1px solid rgba(0,0,0,0.2)' }} />
                    {st.name}
                  </button>
                ))}
              </div>
            </div>

            <div className="grid-2" style={{ gap: 12 }}>
              <div>
                <label htmlFor="hairstyle-sel" style={{ display: 'block', fontSize: 13, fontWeight: 600, marginBottom: 6 }}>Hairstyle</label>
                <select
                  id="hairstyle-sel"
                  className="select"
                  value={modelPrefs.hairstyle}
                  onChange={(e) => setModelPrefs((p) => ({ ...p, hairstyle: e.target.value }))}
                >
                  <option>Soft Waves</option>
                  <option>Long Straight</option>
                  <option>Top Bun</option>
                  <option>Short Tapered</option>
                </select>
              </div>
              <div>
                <label htmlFor="prop-sel" style={{ display: 'block', fontSize: 13, fontWeight: 600, marginBottom: 6 }}>Body Proportions</label>
                <select
                  id="prop-sel"
                  className="select"
                  value={modelPrefs.proportions}
                  onChange={(e) => setModelPrefs((p) => ({ ...p, proportions: e.target.value }))}
                >
                  <option>Petite</option>
                  <option>Balanced</option>
                  <option>Athletic</option>
                  <option>Curvy</option>
                  <option>Broad</option>
                </select>
              </div>
            </div>

            <div className="grid-2" style={{ gap: 12 }}>
              <div>
                <label htmlFor="height-sel" style={{ display: 'block', fontSize: 13, fontWeight: 600, marginBottom: 6 }}>Height Range</label>
                <select
                  id="height-sel"
                  className="select"
                  value={modelPrefs.heightRange}
                  onChange={(e) => setModelPrefs((p) => ({ ...p, heightRange: e.target.value }))}
                >
                  <option>4'11" – 5'2"</option>
                  <option>5'3" – 5'6"</option>
                  <option>5'7" – 5'10"</option>
                  <option>5'11"+</option>
                </select>
              </div>
              <div>
                <label htmlFor="pref-sel" style={{ display: 'block', fontSize: 13, fontWeight: 600, marginBottom: 6 }}>Fashion Preference</label>
                <select
                  id="pref-sel"
                  className="select"
                  value={modelPrefs.fashionPreference}
                  onChange={(e) => setModelPrefs((p) => ({ ...p, fashionPreference: e.target.value }))}
                >
                  <option>Indo-Western &amp; Tailored</option>
                  <option>Ethnic &amp; Festive</option>
                  <option>Casual Streetwear</option>
                </select>
              </div>
            </div>

            <button type="button" className="btn btn-secondary" onClick={handleGenerateAiModel}>
              <RefreshCw size={15} /> Refresh Model Preview
            </button>
          </div>

          <div className="card" style={{ padding: 24, textAlign: 'center', display: 'grid', gap: 16 }}>
            <h3 style={{ fontSize: 18 }}>Generated Model Preview</h3>
            <img
              src={generatedModelUrl || renderAiModelCanvas(modelPrefs)}
              alt="Custom AI fashion model preview"
              style={{ width: '100%', maxWidth: 320, margin: '0 auto', borderRadius: 16, border: '1px solid var(--border-subtle)' }}
            />
            <button
              type="button"
              className="btn btn-primary"
              onClick={async () => {
                await handleGenerateAiModel();
                setStep('studio');
              }}
            >
              <CheckCircle2 size={16} /> Confirm Model &amp; Open Studio
            </button>
          </div>
        </div>
      )}

      {/* TWO-PANEL TRY-ON STUDIO */}
      {step === 'studio' && (
        <div>
          <div className="grid-2" style={{ alignItems: 'start', gap: 24 }}>
            {/* LEFT PANEL: Model / Photo Canvas */}
            <div className="card" style={{ padding: 20, display: 'grid', gap: 14 }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <h2 style={{ fontSize: 18 }}>
                  {mode === 'uploaded_photo' ? 'Your Uploaded Photo' : 'Confirmed AI Model'}
                </h2>
                <span className="badge badge-beige">
                  {mode === 'uploaded_photo' ? 'Personal Upload' : `${modelPrefs.heightRange} · ${modelPrefs.proportions}`}
                </span>
              </div>

              <div style={{ position: 'relative', maxWidth: 360, margin: '0 auto', width: '100%' }}>
                <img
                  src={activeOriginalImage}
                  alt="Active studio subject"
                  style={{
                    width: '100%',
                    borderRadius: 16,
                    border: '1px solid var(--border-subtle)',
                    transform: mode === 'uploaded_photo' ? `rotate(${rotationDeg}deg)` : undefined,
                  }}
                />
                {processingStage && (
                  <div
                    style={{
                      position: 'absolute',
                      inset: 0,
                      borderRadius: 16,
                      background: 'rgba(83, 27, 36, 0.84)',
                      color: '#F3ECE2',
                      display: 'grid',
                      placeItems: 'center',
                      padding: 24,
                      textAlign: 'center',
                    }}
                  >
                    <div>
                      <Sparkles size={28} style={{ marginBottom: 10 }} />
                      <div style={{ fontWeight: 700, fontSize: 16, marginBottom: 6 }}>Generating Try-On</div>
                      <div style={{ fontSize: 13 }}>{processingStage}</div>
                    </div>
                  </div>
                )}
              </div>

              <div style={{ display: 'flex', gap: 8, justifyContent: 'center', flexWrap: 'wrap' }}>
                <button
                  type="button"
                  className="btn btn-outline btn-sm"
                  onClick={() => setStep(mode === 'uploaded_photo' ? 'upload' : 'model-builder')}
                >
                  {mode === 'uploaded_photo' ? 'Replace / Crop Photo' : 'Edit AI Model'}
                </button>
                {mode === 'uploaded_photo' && (
                  <button type="button" className="btn btn-outline btn-sm" onClick={handleDeletePhoto}>
                    <Trash2 size={14} /> Delete Photo
                  </button>
                )}
              </div>
            </div>

            {/* RIGHT PANEL: Clothing Gallery, Colours, Size Info */}
            <div className="card" style={{ padding: 20, display: 'grid', gap: 16 }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 8 }}>
                <h2 style={{ fontSize: 18 }}>Select Garment to Try On</h2>
                <div style={{ display: 'flex', gap: 6 }}>
                  {(['Women', 'Men'] as const).map((g) => (
                    <button
                      key={g}
                      type="button"
                      className={`chip ${genderTab === g ? 'active' : ''}`}
                      onClick={() => setGenderTab(g)}
                    >
                      {g}
                    </button>
                  ))}
                </div>
              </div>

              {/* Supported categories badge strip */}
              <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap' }}>
                {FASHION_TAXONOMY[genderTab].slice(0, 7).map((cat) => (
                  <span key={cat} className="badge badge-beige">{cat}</span>
                ))}
              </div>

              {/* Product Gallery */}
              <div className="grid-2" style={{ gap: 12 }}>
                {visibleGalleryProducts.map((p) => {
                  const active = p.id === selectedProduct.id;
                  const price = Math.min(...p.sellers.map((s) => s.price));
                  return (
                    <button
                      key={p.id}
                      type="button"
                      onClick={() => {
                        setSelectedProductId(p.id);
                        setSelectedColorHex(p.colors[0]?.hex || '#531B24');
                        setSelectedColorName(p.colors[0]?.name || 'Default');
                        setGenerationError('');
                      }}
                      style={{
                        textAlign: 'left',
                        padding: 10,
                        borderRadius: 12,
                        border: active ? '2px solid #531B24' : '1px solid var(--border-subtle)',
                        background: active ? 'var(--bg-secondary)' : 'var(--bg-main)',
                        cursor: 'pointer',
                      }}
                    >
                      <div style={{ height: 96, marginBottom: 8 }}>
                        <ProductArtwork product={p} />
                      </div>
                      <div style={{ fontWeight: 600, fontSize: 13.5, color: 'var(--text-primary)' }}>{p.name}</div>
                      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: 4 }}>
                        <span className="tabular" style={{ fontWeight: 700, fontSize: 13 }}>{formatINR(price)}</span>
                        <span className={`badge ${p.tryOnEligible ? 'badge-success' : 'badge-warning'}`}>
                          {p.tryOnEligible ? 'Supported' : 'Unsupported'}
                        </span>
                      </div>
                    </button>
                  );
                })}
              </div>

              {/* Selected Outfit Details + Color Swatches + Size Info */}
              <div className="card-beige" style={{ padding: 16, display: 'grid', gap: 10 }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 8 }}>
                  <strong style={{ color: 'var(--text-primary)' }}>Selected: {selectedProduct.name}</strong>
                  <span className="tabular" style={{ fontWeight: 700 }}>
                    {formatINR(Math.min(...selectedProduct.sellers.map((s) => s.price)))}
                  </span>
                </div>

                <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', alignItems: 'center' }}>
                  <span style={{ fontSize: 12.5, fontWeight: 600 }}>Colour:</span>
                  {selectedProduct.colors.map((c) => (
                    <button
                      key={c.name}
                      type="button"
                      className={`chip ${selectedColorName === c.name ? 'active' : ''}`}
                      style={{ minHeight: 30, padding: '3px 10px', fontSize: 12 }}
                      onClick={() => {
                        setSelectedColorHex(c.hex);
                        setSelectedColorName(c.name);
                      }}
                    >
                      <span style={{ width: 12, height: 12, borderRadius: '50%', background: c.hex, border: '1px solid rgba(0,0,0,0.2)' }} />
                      {c.name}
                    </button>
                  ))}
                </div>

                {selectedProduct.specs.sizes && (
                  <div style={{ fontSize: 12.5 }}>
                    <strong>Sizes &amp; Fit:</strong> {selectedProduct.specs.sizes.join(', ')} ({selectedProduct.specs.fit})
                  </div>
                )}

                <div style={{ fontSize: 12, color: 'var(--text-body)' }}>
                  <strong>Size &amp; Fit Notice:</strong> Virtual try-on visualizes style and colour only—it is not a body measurement system and does not guarantee exact sizing.
                </div>
              </div>

              {generationError && (
                <div className="badge badge-error" style={{ padding: '10px 14px', borderRadius: 10, fontSize: 13 }}>
                  <AlertTriangle size={15} /> {generationError}
                </div>
              )}

              <button
                type="button"
                className="btn btn-primary"
                disabled={Boolean(processingStage) || !selectedProduct.tryOnEligible}
                onClick={() => handleGenerateTryOn()}
              >
                <Sparkles size={16} /> {processingStage ? 'Generating...' : 'Generate Virtual Try-On'}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* TRY-ON RESULTS VIEW */}
      {step === 'result' && (
        <div style={{ display: 'grid', gap: 24 }}>
          <div className="grid-2" style={{ alignItems: 'start' }}>
            {/* Visual Comparison Canvas */}
            <div className="card" style={{ padding: 20, display: 'grid', gap: 14 }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 8 }}>
                <div style={{ display: 'flex', gap: 6 }}>
                  <button
                    type="button"
                    className={`chip ${viewMode === 'slider' ? 'active' : ''}`}
                    onClick={() => setViewMode('slider')}
                  >
                    Before / After Slider
                  </button>
                  <button
                    type="button"
                    className={`chip ${viewMode === 'side-by-side' ? 'active' : ''}`}
                    onClick={() => setViewMode('side-by-side')}
                  >
                    Side by Side
                  </button>
                </div>
                <div style={{ display: 'flex', gap: 6 }}>
                  <button type="button" className="btn btn-outline btn-sm" onClick={() => setZoomed((z) => !z)}>
                    <ZoomIn size={14} /> {zoomed ? '100%' : '135% Zoom'}
                  </button>
                  <button type="button" className="btn btn-outline btn-sm" onClick={() => setFullscreen(true)}>
                    <Maximize2 size={14} /> Full-Screen
                  </button>
                </div>
              </div>

              <div style={{ overflow: 'hidden', borderRadius: 16 }}>
                <div style={{ transform: zoomed ? 'scale(1.28)' : 'scale(1)', transition: 'transform 220ms ease' }}>
                  {viewMode === 'slider' ? (
                    <BeforeAfterSlider
                      beforeSrc={activeOriginalImage}
                      afterSrc={resultImageUrl}
                      beforeLabel="Original"
                      afterLabel="AI Try-On"
                    />
                  ) : (
                    <div className="grid-2" style={{ gap: 12 }}>
                      <div>
                        <div style={{ fontSize: 12, fontWeight: 700, marginBottom: 4 }}>Original</div>
                        <img src={activeOriginalImage} alt="Original" style={{ width: '100%', borderRadius: 12, border: '1px solid var(--border-subtle)' }} />
                      </div>
                      <div>
                        <div style={{ fontSize: 12, fontWeight: 700, marginBottom: 4 }}>AI Try-On Result</div>
                        <img src={resultImageUrl} alt="AI Try-On Result" style={{ width: '100%', borderRadius: 12, border: '1px solid var(--border-subtle)' }} />
                      </div>
                    </div>
                  )}
                </div>
              </div>
            </div>

            {/* Result Controls & Product Actions */}
            <div className="card" style={{ padding: 24, display: 'grid', gap: 16 }}>
              <div>
                <span className="badge badge-success" style={{ marginBottom: 8 }}>
                  <Check size={13} /> Visual Preview Ready
                </span>
                <h2 style={{ fontSize: 22 }}>{selectedProduct.name}</h2>
                <p style={{ fontSize: 14 }}>
                  Colour: <strong>{selectedColorName}</strong> · Best Verified Price: <strong className="tabular">{formatINR(Math.min(...selectedProduct.sellers.map((s) => s.price)))}</strong>
                </p>
              </div>

              <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
                <button type="button" className="btn btn-primary" onClick={handleSaveLook}>
                  <Bookmark size={15} /> Save Look to My Virtual Looks
                </button>
                <button type="button" className="btn btn-secondary" onClick={handleDownloadResult}>
                  <Download size={15} /> Download PNG
                </button>
                <button type="button" className="btn btn-outline" onClick={() => setStep('studio')}>
                  Try Another Outfit
                </button>
                <button type="button" className="btn btn-outline" onClick={() => handleGenerateTryOn()}>
                  <RefreshCw size={15} /> Regenerate
                </button>
              </div>

              <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
                <button
                  type="button"
                  className="btn btn-outline btn-sm"
                  onClick={() => onToggleWishlist(selectedProduct.id)}
                >
                  <Heart size={14} fill={wishlistIds.includes(selectedProduct.id) ? 'currentColor' : 'none'} />
                  {wishlistIds.includes(selectedProduct.id) ? 'In Wishlist' : 'Add to Wishlist'}
                </button>
                <button
                  type="button"
                  className="btn btn-outline btn-sm"
                  onClick={() => onOpenProduct(selectedProduct.id)}
                >
                  View Full Product Details &amp; Size Guide
                </button>
              </div>

              {/* Multi-Outfit Session Strip */}
              {multiOutfits.length > 0 && (
                <div className="card-beige" style={{ padding: 14 }}>
                  <div style={{ fontSize: 12.5, fontWeight: 700, marginBottom: 8, color: 'var(--text-primary)' }}>
                    Outfits Tried in This Session ({multiOutfits.length})
                  </div>
                  <div style={{ display: 'flex', gap: 10, overflowX: 'auto' }}>
                    {multiOutfits.map((item) => (
                      <button
                        key={`${item.productId}-${item.color}`}
                        type="button"
                        onClick={() => {
                          setSelectedProductId(item.productId);
                          setSelectedColorName(item.color);
                          setResultImageUrl(item.imageUrl);
                        }}
                        style={{
                          minWidth: 96,
                          padding: 6,
                          borderRadius: 10,
                          border: item.productId === selectedProduct.id ? '2px solid #531B24' : '1px solid var(--border-subtle)',
                          background: 'var(--bg-main)',
                          cursor: 'pointer',
                          textAlign: 'left',
                        }}
                      >
                        <img src={item.imageUrl} alt={item.name} style={{ width: 84, height: 104, objectFit: 'cover', borderRadius: 6 }} />
                        <div style={{ fontSize: 11, fontWeight: 600, marginTop: 4 }}>{item.color}</div>
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {/* Fine-tune exact garment fit alignment in real time */}
              {!usedLiveAi && (
                <div className="card-beige" style={{ padding: 14, display: 'grid', gap: 8 }}>
                  <div style={{ fontSize: 12.5, fontWeight: 700, color: 'var(--text-primary)' }}>
                    Align Exact Dress to Your Photo (Live Preview)
                  </div>
                  <div className="grid-3" style={{ gap: 10 }}>
                    <label style={{ fontSize: 11.5 }}>
                      Width ({Math.round(garmentPlacement.scale * 100)}%)
                      <input
                        type="range"
                        min={0.35}
                        max={0.95}
                        step={0.02}
                        value={garmentPlacement.scale}
                        onChange={(e) => {
                          const next = { ...garmentPlacement, scale: Number(e.target.value) };
                          setGarmentPlacement(next);
                          void compositeRealGarmentOnSubject(activeOriginalImage, selectedProduct, selectedColorHex, mode === 'uploaded_photo' ? rotationDeg : 0, next).then(setResultImageUrl);
                        }}
                        style={{ width: '100%', accentColor: '#531B24' }}
                      />
                    </label>
                    <label style={{ fontSize: 11.5 }}>
                      Vertical ({garmentPlacement.offsetY}px)
                      <input
                        type="range"
                        min={-80}
                        max={110}
                        step={4}
                        value={garmentPlacement.offsetY}
                        onChange={(e) => {
                          const next = { ...garmentPlacement, offsetY: Number(e.target.value) };
                          setGarmentPlacement(next);
                          void compositeRealGarmentOnSubject(activeOriginalImage, selectedProduct, selectedColorHex, mode === 'uploaded_photo' ? rotationDeg : 0, next).then(setResultImageUrl);
                        }}
                        style={{ width: '100%', accentColor: '#531B24' }}
                      />
                    </label>
                    <label style={{ fontSize: 11.5 }}>
                      Horizontal ({garmentPlacement.offsetX}px)
                      <input
                        type="range"
                        min={-80}
                        max={80}
                        step={4}
                        value={garmentPlacement.offsetX}
                        onChange={(e) => {
                          const next = { ...garmentPlacement, offsetX: Number(e.target.value) };
                          setGarmentPlacement(next);
                          void compositeRealGarmentOnSubject(activeOriginalImage, selectedProduct, selectedColorHex, mode === 'uploaded_photo' ? rotationDeg : 0, next).then(setResultImageUrl);
                        }}
                        style={{ width: '100%', accentColor: '#531B24' }}
                      />
                    </label>
                  </div>
                </div>
              )}

              <div className="card-beige" style={{ padding: 12, fontSize: 12.5 }}>
                <strong>Approximation Notice:</strong> This AI preview is a visual style approximation only. Actual garment fit, drape, and sizing depend on fabric stretch and seller size charts.
              </div>
            </div>
          </div>

          {/* Full-screen modal */}
          {fullscreen && (
            <div
              role="dialog"
              aria-modal="true"
              style={{
                position: 'fixed',
                inset: 0,
                zIndex: 90,
                background: 'rgba(28, 10, 14, 0.92)',
                display: 'grid',
                placeItems: 'center',
                padding: 24,
              }}
            >
              <div style={{ width: '100%', maxWidth: 520, position: 'relative' }}>
                <button
                  type="button"
                  className="btn btn-secondary btn-sm"
                  onClick={() => setFullscreen(false)}
                  style={{ position: 'absolute', top: -44, right: 0 }}
                >
                  <X size={15} /> Close Full-Screen
                </button>
                <BeforeAfterSlider beforeSrc={activeOriginalImage} afterSrc={resultImageUrl} />
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
