import { defineConfig, type Plugin } from 'vite';
import react from '@vitejs/plugin-react';
import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
import type { IncomingMessage, ServerResponse } from 'node:http';
import { PRODUCTS } from './src/data/products';

interface SessionRecord {
  id: string;
  user_id: string;
  selected_product_id: string | null;
  model_type: 'uploaded_photo' | 'ai_model';
  status: 'uploading' | 'preparing_model' | 'processing_garment' | 'generating_preview' | 'completed' | 'failed';
  created_at: string;
  demo_mode: boolean;
  progress: number;
  error?: string;
}

interface ImageRecord {
  id: string;
  session_id: string;
  original_image_path: string;
  generated_image_path: string;
  image_type: 'personal_upload' | 'ai_model' | 'tryon_result';
  created_at: string;
}

interface SavedLookRecord {
  id: string;
  user_id: string;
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

interface ModelPrefRecord {
  id: string;
  user_id: string;
  preferences: Record<string, string>;
  created_at: string;
}

interface WishlistList {
  id: string;
  name: string;
  productIds: string[];
}

interface SavedComparison {
  id: string;
  title: string;
  productIds: string[];
  verdict: string;
  createdAt: string;
}

interface PriceAlert {
  id: string;
  productId: string;
  targetPrice: number;
  active: boolean;
  triggered: boolean;
  createdAt: string;
}

interface NotificationItem {
  id: string;
  title: string;
  message: string;
  read: boolean;
  createdAt: string;
  targetRoute?: string;
}

interface UserProfile {
  name: string;
  email: string;
  signedIn: boolean;
  onboarded: boolean;
  budgetCap: number;
  priorities: string[];
  preferredCategories: string[];
}

interface AppDbStore {
  virtual_tryon_sessions: SessionRecord[];
  virtual_tryon_images: ImageRecord[];
  saved_looks: SavedLookRecord[];
  virtual_model_preferences: ModelPrefRecord[];
  wishlist_lists: WishlistList[];
  saved_comparisons: SavedComparison[];
  price_alerts: PriceAlert[];
  notifications: NotificationItem[];
  shopping_history: { productId: string; viewedAt: string }[];
  user_profile: UserProfile;
}

function shopSmartRealtimePlugin(): Plugin {
  const dataDir = path.resolve(process.cwd(), 'data');
  const dbFile = path.join(dataDir, 'shopsmart_db.json');
  const sseClients = new Set<ServerResponse>();

  const defaultStore = (): AppDbStore => ({
    virtual_tryon_sessions: [],
    virtual_tryon_images: [],
    saved_looks: [],
    virtual_model_preferences: [],
    wishlist_lists: [
      { id: 'list_default', name: 'Primary Shortlist', productIds: ['lap-asus-vivobook-16x', 'fash-burgundy-silk-kurti'] },
      { id: 'list_festive', name: 'Festive & Travel Looks', productIds: ['fash-ivory-linen-dress'] },
    ],
    saved_comparisons: [
      {
        id: 'cmp_init_1',
        title: 'Coding Laptops Under ₹60,000',
        productIds: ['lap-asus-vivobook-16x', 'lap-lenovo-ideapad-slim-5', 'lap-hp-victus-15'],
        verdict: 'ASUS Vivobook 16X wins balanced coding value; Lenovo IdeaPad Slim 5 leads battery endurance.',
        createdAt: new Date().toISOString(),
      },
    ],
    price_alerts: [
      {
        id: 'alt_init_1',
        productId: 'lap-asus-vivobook-16x',
        targetPrice: 54990,
        active: true,
        triggered: false,
        createdAt: new Date().toISOString(),
      },
    ],
    notifications: [
      {
        id: 'notif_1',
        title: 'Verified Price Snapshot',
        message: 'ASUS Vivobook 16X is listed at ₹56,990 on Amazon India (₹1,000 below Flipkart).',
        read: false,
        createdAt: new Date().toISOString(),
        targetRoute: 'product:lap-asus-vivobook-16x',
      },
      {
        id: 'notif_2',
        title: 'Photo Privacy Policy Active',
        message: '24-hour automatic temporary upload cleanup is active in Settings.',
        read: false,
        createdAt: new Date().toISOString(),
        targetRoute: 'dashboard',
      },
    ],
    shopping_history: [
      { productId: 'lap-asus-vivobook-16x', viewedAt: new Date().toISOString() },
      { productId: 'fash-burgundy-silk-kurti', viewedAt: new Date().toISOString() },
    ],
    user_profile: {
      name: 'Guest Shopper',
      email: 'shopper@shopsmart.in',
      signedIn: false,
      onboarded: false,
      budgetCap: 60000,
      priorities: ['Best Value for Money', 'Honest Review Intelligence'],
      preferredCategories: ['Laptops', 'Audio', 'Kurtis', 'Dresses'],
    },
  });

  const ensureDb = (): AppDbStore => {
    if (!fs.existsSync(dataDir)) fs.mkdirSync(dataDir, { recursive: true });
    if (!fs.existsSync(dbFile)) {
      const init = defaultStore();
      fs.writeFileSync(dbFile, JSON.stringify(init, null, 2), 'utf8');
      return init;
    }
    try {
      const parsed = JSON.parse(fs.readFileSync(dbFile, 'utf8')) as Partial<AppDbStore>;
      return { ...defaultStore(), ...parsed };
    } catch {
      return defaultStore();
    }
  };

  const writeDb = (db: AppDbStore) => {
    if (!fs.existsSync(dataDir)) fs.mkdirSync(dataDir, { recursive: true });
    fs.writeFileSync(dbFile, JSON.stringify(db, null, 2), 'utf8');
  };

  const broadcastEvent = (event: string, data: unknown) => {
    const payload = `event: ${event}\ndata: ${JSON.stringify(data)}\n\n`;
    for (const client of sseClients) {
      try {
        client.write(payload);
      } catch {
        sseClients.delete(client);
      }
    }
  };

  const readJsonBody = (req: IncomingMessage): Promise<Record<string, unknown>> =>
    new Promise((resolve, reject) => {
      const chunks: Buffer[] = [];
      let total = 0;
      req.on('data', (chunk: Buffer) => {
        total += chunk.length;
        if (total > 15 * 1024 * 1024) {
          reject(new Error('Payload exceeds 15MB limit'));
          return;
        }
        chunks.push(chunk);
      });
      req.on('end', () => {
        try {
          const raw = Buffer.concat(chunks).toString('utf8');
          resolve(raw ? (JSON.parse(raw) as Record<string, unknown>) : {});
        } catch (err) {
          reject(err);
        }
      });
      req.on('error', reject);
    });

  const sendJson = (res: ServerResponse, status: number, data: unknown) => {
    res.statusCode = status;
    res.setHeader('Content-Type', 'application/json');
    res.end(JSON.stringify(data));
  };

  return {
    name: 'shopsmart-realtime-api',
    configureServer(server) {
      server.middlewares.use(async (req, res, next) => {
        if (!req.url || !req.url.startsWith('/api/')) {
          next();
          return;
        }

        const urlPath = req.url.split('?')[0];
        const method = req.method || 'GET';
        const hasLiveTryOnProvider = Boolean(process.env.FAL_KEY || process.env.REPLICATE_API_TOKEN || process.env.VIRTUAL_TRYON_API_KEY);
        const hasLiveAiKey = Boolean(process.env.AI_ASSISTANT_API_KEY);
        const userId = (req.headers['x-shopsmart-user'] as string) || 'demo-user-01';

        try {
          // Real-Time Server-Sent Events Stream: GET /api/events
          if (method === 'GET' && urlPath === '/api/events') {
            res.statusCode = 200;
            res.setHeader('Content-Type', 'text/event-stream');
            res.setHeader('Cache-Control', 'no-cache');
            res.setHeader('Connection', 'keep-alive');
            res.write(`event: connected\ndata: ${JSON.stringify({ serverTime: new Date().toISOString(), demoMode: !hasLiveTryOnProvider })}\n\n`);
            sseClients.add(res);

            const heartbeat = setInterval(() => {
              try {
                res.write(`event: heartbeat\ndata: ${JSON.stringify({ ts: new Date().toISOString() })}\n\n`);
              } catch {
                clearInterval(heartbeat);
                sseClients.delete(res);
              }
            }, 15000);

            req.on('close', () => {
              clearInterval(heartbeat);
              sseClients.delete(res);
            });
            return;
          }

          // GET /api/state — Full persisted application state
          if (method === 'GET' && urlPath === '/api/state') {
            const db = ensureDb();
            sendJson(res, 200, {
              ...db,
              capabilities: {
                liveTryOnConnected: hasLiveTryOnProvider,
                liveAiConnected: hasLiveAiKey,
                serverTime: new Date().toISOString(),
              },
            });
            return;
          }

          // PUT /api/state/profile — Update onboarding/profile
          if (method === 'PUT' && urlPath === '/api/state/profile') {
            const body = await readJsonBody(req);
            const db = ensureDb();
            db.user_profile = { ...db.user_profile, ...(body as Partial<UserProfile>) };
            writeDb(db);
            broadcastEvent('state_updated', { type: 'profile', user_profile: db.user_profile });
            sendJson(res, 200, { user_profile: db.user_profile });
            return;
          }

          // POST /api/state/wishlist — Toggle item in a named list or create list
          if (method === 'POST' && urlPath === '/api/state/wishlist') {
            const body = await readJsonBody(req);
            const db = ensureDb();
            if (body.createListName) {
              const newList: WishlistList = {
                id: `list_${crypto.randomUUID().slice(0, 6)}`,
                name: String(body.createListName),
                productIds: [],
              };
              db.wishlist_lists.push(newList);
            } else if (body.productId) {
              const pid = String(body.productId);
              const listId = String(body.listId || db.wishlist_lists[0]?.id || 'list_default');
              const target = db.wishlist_lists.find((l) => l.id === listId) || db.wishlist_lists[0];
              if (target) {
                const exists = db.wishlist_lists.some((l) => l.productIds.includes(pid));
                if (exists && !body.targetListOnly) {
                  db.wishlist_lists.forEach((l) => {
                    l.productIds = l.productIds.filter((id) => id !== pid);
                  });
                } else if (!target.productIds.includes(pid)) {
                  target.productIds.unshift(pid);
                }
              }
            }
            writeDb(db);
            broadcastEvent('state_updated', { type: 'wishlist', wishlist_lists: db.wishlist_lists });
            sendJson(res, 200, { wishlist_lists: db.wishlist_lists });
            return;
          }

          // POST /api/state/comparisons — Save a comparison
          if (method === 'POST' && urlPath === '/api/state/comparisons') {
            const body = await readJsonBody(req);
            const db = ensureDb();
            const cmp: SavedComparison = {
              id: `cmp_${crypto.randomUUID().slice(0, 6)}`,
              title: String(body.title || 'Saved Comparison'),
              productIds: Array.isArray(body.productIds) ? body.productIds.map(String) : [],
              verdict: String(body.verdict || ''),
              createdAt: new Date().toISOString(),
            };
            db.saved_comparisons.unshift(cmp);
            writeDb(db);
            broadcastEvent('state_updated', { type: 'comparisons', saved_comparisons: db.saved_comparisons });
            sendJson(res, 200, { saved_comparisons: db.saved_comparisons });
            return;
          }

          // POST /api/state/alerts — Create, toggle, delete, or verify price alert
          if (method === 'POST' && urlPath === '/api/state/alerts') {
            const body = await readJsonBody(req);
            const db = ensureDb();
            if (body.action === 'toggle' && body.id) {
              db.price_alerts = db.price_alerts.map((a) =>
                a.id === String(body.id) ? { ...a, active: !a.active } : a
              );
            } else if (body.action === 'delete' && body.id) {
              db.price_alerts = db.price_alerts.filter((a) => a.id !== String(body.id));
            } else if (body.productId && body.targetPrice) {
              const pid = String(body.productId);
              const target = Number(body.targetPrice);
              const prod = PRODUCTS.find((p) => p.id === pid);
              const lowest = prod ? Math.min(...prod.sellers.map((s) => s.price)) : target + 1;
              const triggered = lowest <= target;
              const alert: PriceAlert = {
                id: `alt_${crypto.randomUUID().slice(0, 6)}`,
                productId: pid,
                targetPrice: target,
                active: true,
                triggered,
                createdAt: new Date().toISOString(),
              };
              db.price_alerts.unshift(alert);
              db.notifications.unshift({
                id: `notif_${crypto.randomUUID().slice(0, 6)}`,
                title: triggered ? 'Price Target Already Met!' : 'Price Alert Activated',
                message: triggered
                  ? `${prod?.name || 'Product'} is currently ${lowest.toLocaleString('en-IN')} INR — at or below your target!`
                  : `Tracking ${prod?.name || 'Product'} for drops to ₹${target.toLocaleString('en-IN')}.`,
                read: false,
                createdAt: new Date().toISOString(),
                targetRoute: `product:${pid}`,
              });
            }
            writeDb(db);
            broadcastEvent('notification', { notifications: db.notifications });
            sendJson(res, 200, { price_alerts: db.price_alerts, notifications: db.notifications });
            return;
          }

          // POST /api/state/notifications/read — Mark all read
          if (method === 'POST' && urlPath === '/api/state/notifications/read') {
            const db = ensureDb();
            db.notifications = db.notifications.map((n) => ({ ...n, read: true }));
            writeDb(db);
            sendJson(res, 200, { notifications: db.notifications });
            return;
          }

          // POST /api/state/history — Record viewed product
          if (method === 'POST' && urlPath === '/api/state/history') {
            const body = await readJsonBody(req);
            if (body.productId) {
              const pid = String(body.productId);
              const db = ensureDb();
              db.shopping_history = [
                { productId: pid, viewedAt: new Date().toISOString() },
                ...db.shopping_history.filter((h) => h.productId !== pid),
              ].slice(0, 12);
              writeDb(db);
              sendJson(res, 200, { shopping_history: db.shopping_history });
              return;
            }
          }

          // POST /api/ai/chat — Real-time universal intent parsing & session recommendation engine
          if (method === 'POST' && urlPath === '/api/ai/chat') {
            const body = await readJsonBody(req);
            const message = String(body.message || '').trim();
            const q = message.toLowerCase();
            const traits = Array.isArray(body.traits) ? body.traits.map(String) : [];

            const parsedBudgetMatch = message.replace(/,/g, '').match(/₹?\s*(\d{3,6})/);
            let nextBudget = parsedBudgetMatch ? Number(parsedBudgetMatch[1]) : Number(body.budget || 75000);
            let picks = PRODUCTS;
            let reply = '';
            const nextTraits = new Set(traits);

            if (q.includes('iphone') || q.includes('phone') || q.includes('mobile')) {
              nextBudget = parsedBudgetMatch ? Number(parsedBudgetMatch[1]) : 80000;
              nextTraits.add('Smartphones');
              picks = PRODUCTS.filter((p) => p.category === 'Smartphones');
              reply = 'Comparing iPhone 16 (128GB) across Flipkart, Amazon India, Croma, Reliance Digital & Tata CLiQ — Flipkart currently lists the lowest illustrative offer at ₹69,900.';
            } else if (q.includes('fridge') || q.includes('refrigerator') || q.includes('table') || q.includes('furniture') || q.includes('appliance')) {
              nextBudget = parsedBudgetMatch ? Number(parsedBudgetMatch[1]) : 30000;
              nextTraits.add('Home & Appliances');
              picks = PRODUCTS.filter((p) => p.domain === 'home');
              reply = `Here are verified Home & Appliance picks under ₹${nextBudget.toLocaleString('en-IN')} with capacity, power rating, and installation details across retailers:`;
            } else if (q.includes('skin') || q.includes('oily') || q.includes('serum') || q.includes('beauty') || q.includes('nykaa')) {
              nextBudget = parsedBudgetMatch ? Number(parsedBudgetMatch[1]) : 1500;
              nextTraits.add('Beauty & Skincare');
              picks = PRODUCTS.filter((p) => p.domain === 'beauty');
              reply = 'For oily & acne-prone skin, Minimalist 10% Niacinamide + Zinc Serum is compared across Amazon India (₹549), Nykaa (₹569), and Myntra (₹569).';
            } else if (q.includes('headphone') || q.includes('sony') || q.includes('audio') || q.includes('travel') || q.includes('anc')) {
              nextBudget = parsedBudgetMatch ? Number(parsedBudgetMatch[1]) : 10000;
              nextTraits.add('ANC Headphones');
              picks = PRODUCTS.filter((p) => p.category === 'Headphones');
              reply = `Comparing wireless ANC headphones across Croma, Amazon India & Reliance Digital within ₹${nextBudget.toLocaleString('en-IN')}:`;
            } else if (q.includes('watch') || q.includes('smartwatch')) {
              nextBudget = parsedBudgetMatch ? Number(parsedBudgetMatch[1]) : 3000;
              nextTraits.add('Smartwatches');
              picks = PRODUCTS.filter((p) => p.category === 'Smartwatches');
              reply = `Best smartwatch under ₹${nextBudget.toLocaleString('en-IN')} with built-in GPS and 10-day battery:`;
            } else if (q.includes('shoe') || q.includes('nike') || q.includes('running')) {
              nextBudget = parsedBudgetMatch ? Number(parsedBudgetMatch[1]) : 4000;
              nextTraits.add('Footwear');
              picks = PRODUCTS.filter((p) => p.category === 'Shoes');
              reply = 'Comparing Nike Revolution 7 running shoes across Flipkart (₹2,999), Myntra (₹3,195), and Amazon India (₹3,395).';
            } else if (
              q.includes('kurti') || q.includes('dress') || q.includes('party') || q.includes('fashion') ||
              q.includes('outfit') || q.includes('blazer') || q.includes('co-ord') || q.includes('try')
            ) {
              nextBudget = parsedBudgetMatch ? Number(parsedBudgetMatch[1]) : 6000;
              nextTraits.add('Clothing (Try-On Ready)');
              picks = PRODUCTS.filter((p) => p.domain === 'fashion' && p.tryOnEligible && Math.min(...p.sellers.map((s) => s.price)) <= nextBudget);
              if (picks.length === 0) picks = PRODUCTS.filter((p) => p.tryOnEligible).slice(0, 4);
              reply = `Here are clothing matches under ₹${nextBudget.toLocaleString('en-IN')} across Amazon, Flipkart, Myntra, Meesho & Ajio — each supports "Try It On with AI":`;
            } else if (q.includes('battery')) {
              nextTraits.add('8hr+ Battery Priority');
              picks = PRODUCTS.filter((p) => p.category === 'Laptops').sort((a, b) => (a.id.includes('lenovo') ? -1 : 1));
              reply = 'Lenovo IdeaPad Slim 5 leads battery endurance (~7.5–8 hrs unplugged), while ASUS Vivobook 16X offers upgradeable RAM.';
            } else {
              nextTraits.add('Coding Laptops');
              picks = PRODUCTS.filter((p) => p.category === 'Laptops' && Math.min(...p.sellers.map((s) => s.price)) <= nextBudget);
              if (picks.length === 0) picks = PRODUCTS.filter((p) => p.category === 'Laptops');
              reply = `Matching your requirements (Budget ≤ ₹${nextBudget.toLocaleString('en-IN')}): here are top cross-platform matches ranked by specs, pricing, and review intelligence:`;
            }

            sendJson(res, 200, {
              reply,
              budget: nextBudget,
              traits: Array.from(nextTraits).slice(0, 5),
              productIds: picks.map((p) => p.id),
              followUps: [
                'iPhone 16 128GB price across stores',
                'Black party wear dress under ₹2,000',
                'Best refrigerator under ₹30,000',
                'Skincare products for oily skin',
              ],
              liveAiConnected: hasLiveAiKey,
            });
            return;
          }

          // VIRTUAL TRY-ON API ROUTES
          if (method === 'POST' && urlPath === '/api/virtual-tryon/upload') {
            const body = await readJsonBody(req);
            const fileName = String(body.fileName || '');
            const mimeType = String(body.mimeType || '');
            const fileSize = Number(body.fileSize || 0);
            const consentAccepted = Boolean(body.consentAccepted);
            const dataUrl = String(body.dataUrl || '');

            if (!consentAccepted) {
              sendJson(res, 400, { error: 'Explicit photo processing consent is required before upload.' });
              return;
            }
            const allowedTypes = ['image/jpeg', 'image/jpg', 'image/png', 'image/webp'];
            if (!allowedTypes.includes(mimeType.toLowerCase())) {
              sendJson(res, 400, { error: 'Unsupported format. Please upload JPG, JPEG, PNG, or WebP.' });
              return;
            }
            if (fileSize > 10 * 1024 * 1024) {
              sendJson(res, 400, { error: 'Image size exceeds 10 MB limit.' });
              return;
            }

            const sessionId = `sess_${crypto.randomUUID().slice(0, 8)}`;
            const db = ensureDb();
            db.virtual_tryon_sessions.unshift({
              id: sessionId,
              user_id: userId,
              selected_product_id: body.productId ? String(body.productId) : null,
              model_type: 'uploaded_photo',
              status: 'preparing_model',
              created_at: new Date().toISOString(),
              demo_mode: !hasLiveTryOnProvider,
              progress: 100,
            });
            db.virtual_tryon_images.unshift({
              id: `img_${crypto.randomUUID().slice(0, 8)}`,
              session_id: sessionId,
              original_image_path: dataUrl || `private://uploads/${sessionId}/${fileName}`,
              generated_image_path: '',
              image_type: 'personal_upload',
              created_at: new Date().toISOString(),
            });
            writeDb(db);
            broadcastEvent('tryon_status', { sessionId, status: 'preparing_model', progress: 100 });
            sendJson(res, 200, { sessionId, status: 'preparing_model', demoMode: !hasLiveTryOnProvider });
            return;
          }

          if (method === 'POST' && urlPath === '/api/virtual-tryon/generate-model') {
            const body = await readJsonBody(req);
            const preferences = (body.preferences as Record<string, string>) || {};
            const previewDataUrl = String(body.previewDataUrl || '');
            const sessionId = `sess_${crypto.randomUUID().slice(0, 8)}`;
            const db = ensureDb();
            db.virtual_model_preferences.unshift({
              id: `pref_${crypto.randomUUID().slice(0, 8)}`,
              user_id: userId,
              preferences,
              created_at: new Date().toISOString(),
            });
            db.virtual_tryon_sessions.unshift({
              id: sessionId,
              user_id: userId,
              selected_product_id: body.productId ? String(body.productId) : null,
              model_type: 'ai_model',
              status: 'preparing_model',
              created_at: new Date().toISOString(),
              demo_mode: !hasLiveTryOnProvider,
              progress: 100,
            });
            db.virtual_tryon_images.unshift({
              id: `img_${crypto.randomUUID().slice(0, 8)}`,
              session_id: sessionId,
              original_image_path: previewDataUrl,
              generated_image_path: '',
              image_type: 'ai_model',
              created_at: new Date().toISOString(),
            });
            writeDb(db);
            sendJson(res, 200, { sessionId, demoMode: !hasLiveTryOnProvider, modelReady: true, preferences });
            return;
          }

          if (method === 'POST' && urlPath === '/api/virtual-tryon/generate') {
            const body = await readJsonBody(req);
            const productId = String(body.productId || '');
            const eligible = Boolean(body.eligible);
            if (!productId || !eligible) {
              sendJson(res, 400, { error: 'Virtual Try-On is restricted to supported clothing products only.' });
              return;
            }
            const sessionId = String(body.sessionId || `sess_${crypto.randomUUID().slice(0, 8)}`);
            const originalImage = String(body.originalImage || '');
            let generatedImage = String(body.generatedImage || '');
            const modelType = body.modelType === 'uploaded_photo' ? 'uploaded_photo' : 'ai_model';
            const prod = PRODUCTS.find((p) => p.id === productId);

            broadcastEvent('tryon_status', { sessionId, status: 'processing_garment', progress: 60 });

            // Optional Live External AI Synthesis via Fal.ai (fal-ai/idm-vton) when FAL_KEY is set
            let usedLiveProvider = false;
            if (process.env.FAL_KEY && prod?.imageUrl && originalImage) {
              try {
                const garmentFilePath = path.resolve(process.cwd(), 'public', prod.imageUrl.replace(/^\//, ''));
                const garmentBase64 = fs.existsSync(garmentFilePath)
                  ? `data:image/jpeg;base64,${fs.readFileSync(garmentFilePath).toString('base64')}`
                  : prod.imageUrl;

                const falRes = await fetch('https://fal.run/fal-ai/idm-vton', {
                  method: 'POST',
                  headers: {
                    Authorization: `Key ${process.env.FAL_KEY}`,
                    'Content-Type': 'application/json',
                  },
                  body: JSON.stringify({
                    human_image_url: originalImage,
                    garment_image_url: garmentBase64,
                    description: `${prod.brand} ${prod.name} (${prod.category})`,
                    category: prod.category.toLowerCase().includes('dress') || prod.category.toLowerCase().includes('kurti')
                      ? 'dresses'
                      : 'upper_body',
                  }),
                });
                if (falRes.ok) {
                  const falJson = (await falRes.json()) as { image?: { url?: string } };
                  if (falJson.image?.url) {
                    generatedImage = falJson.image.url;
                    usedLiveProvider = true;
                  }
                }
              } catch {
                // Fall back gracefully to local garment composite if external request fails
              }
            }

            const db = ensureDb();
            const existing = db.virtual_tryon_sessions.find((s) => s.id === sessionId);
            if (existing) {
              existing.selected_product_id = productId;
              existing.status = 'completed';
              existing.progress = 100;
            } else {
              db.virtual_tryon_sessions.unshift({
                id: sessionId,
                user_id: userId,
                selected_product_id: productId,
                model_type: modelType,
                status: 'completed',
                created_at: new Date().toISOString(),
                demo_mode: !usedLiveProvider,
                progress: 100,
              });
            }
            db.virtual_tryon_images.unshift({
              id: `img_${crypto.randomUUID().slice(0, 8)}`,
              session_id: sessionId,
              original_image_path: originalImage,
              generated_image_path: generatedImage,
              image_type: 'tryon_result',
              created_at: new Date().toISOString(),
            });
            writeDb(db);

            broadcastEvent('tryon_status', { sessionId, status: 'completed', progress: 100 });
            sendJson(res, 200, {
              sessionId,
              status: 'completed',
              demoMode: !usedLiveProvider,
              generatedImage,
            });
            return;
          }

          if (method === 'GET' && urlPath.startsWith('/api/virtual-tryon/status/')) {
            const sessionId = urlPath.replace('/api/virtual-tryon/status/', '');
            const db = ensureDb();
            const session = db.virtual_tryon_sessions.find((s) => s.id === sessionId && s.user_id === userId);
            if (!session) {
              sendJson(res, 404, { error: 'Try-on session not found.' });
              return;
            }
            sendJson(res, 200, session);
            return;
          }

          if (method === 'GET' && urlPath === '/api/virtual-tryon/history') {
            const db = ensureDb();
            sendJson(res, 200, {
              demoMode: !hasLiveTryOnProvider,
              looks: db.saved_looks.filter((l) => l.user_id === userId),
              sessions: db.virtual_tryon_sessions.filter((s) => s.user_id === userId).slice(0, 20),
            });
            return;
          }

          if (method === 'POST' && urlPath === '/api/virtual-tryon/save-look') {
            const body = await readJsonBody(req);
            const look: SavedLookRecord = {
              id: `look_${crypto.randomUUID().slice(0, 8)}`,
              user_id: userId,
              session_id: String(body.sessionId || `sess_${Date.now()}`),
              product_id: String(body.productId || ''),
              product_name: String(body.productName || 'Fashion Garment'),
              product_price: Number(body.productPrice || 0),
              color_variant: String(body.colorVariant || 'Default'),
              model_type: body.modelType === 'uploaded_photo' ? 'uploaded_photo' : 'ai_model',
              original_image_path: String(body.originalImage || ''),
              generated_image_path: String(body.generatedImage || ''),
              created_at: new Date().toISOString(),
            };
            const db = ensureDb();
            db.saved_looks.unshift(look);
            db.notifications.unshift({
              id: `notif_${crypto.randomUUID().slice(0, 6)}`,
              title: 'Virtual Look Saved',
              message: `Saved ${look.product_name} (${look.color_variant}) to My Virtual Looks.`,
              read: false,
              createdAt: new Date().toISOString(),
              targetRoute: 'dashboard',
            });
            writeDb(db);
            broadcastEvent('notification', { notifications: db.notifications });
            sendJson(res, 200, { look, notifications: db.notifications });
            return;
          }

          if (method === 'POST' && urlPath === '/api/virtual-tryon/delete-image') {
            const body = await readJsonBody(req);
            const lookId = body.lookId ? String(body.lookId) : '';
            const sessionId = body.sessionId ? String(body.sessionId) : '';
            const deleteAll = Boolean(body.deleteAll);
            const db = ensureDb();
            if (deleteAll) {
              db.saved_looks = db.saved_looks.filter((l) => l.user_id !== userId);
              const userSessionIds = new Set(
                db.virtual_tryon_sessions.filter((s) => s.user_id === userId).map((s) => s.id)
              );
              db.virtual_tryon_images = db.virtual_tryon_images.filter((img) => !userSessionIds.has(img.session_id));
              db.virtual_tryon_sessions = db.virtual_tryon_sessions.filter((s) => s.user_id !== userId);
            } else {
              if (lookId) db.saved_looks = db.saved_looks.filter((l) => !(l.id === lookId && l.user_id === userId));
              if (sessionId) db.virtual_tryon_images = db.virtual_tryon_images.filter((i) => i.session_id !== sessionId);
            }
            writeDb(db);
            sendJson(res, 200, { deleted: true });
            return;
          }

          if (method === 'DELETE' && urlPath.startsWith('/api/virtual-tryon/')) {
            const sessionId = urlPath.replace('/api/virtual-tryon/', '');
            const db = ensureDb();
            db.virtual_tryon_sessions = db.virtual_tryon_sessions.filter(
              (s) => !(s.id === sessionId && s.user_id === userId)
            );
            db.virtual_tryon_images = db.virtual_tryon_images.filter((i) => i.session_id !== sessionId);
            db.saved_looks = db.saved_looks.filter((l) => !(l.session_id === sessionId && l.user_id === userId));
            writeDb(db);
            sendJson(res, 200, { deleted: true, sessionId });
            return;
          }

          sendJson(res, 404, { error: 'Unknown API endpoint' });
        } catch (err) {
          sendJson(res, 500, { error: err instanceof Error ? err.message : 'Server error' });
        }
      });
    },
  };
}

export default defineConfig({
  plugins: [react(), shopSmartRealtimePlugin()],
  server: {
    host: 'localhost',
    port: 5173,
  },
});
