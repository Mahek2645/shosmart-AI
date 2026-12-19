import type { IncomingMessage, ServerResponse } from 'node:http';
import crypto from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';

interface VercelReq extends IncomingMessage {
  body?: unknown;
  query?: Record<string, string | string[]>;
}
interface VercelRes extends ServerResponse {
  status: (code: number) => VercelRes;
  json: (data: unknown) => void;
}

const DB_PATH = '/tmp/shopsmart_vercel_db.json';

function readDb() {
  const defaults = {
    virtual_tryon_sessions: [] as Array<Record<string, unknown>>,
    virtual_tryon_images: [] as Array<Record<string, unknown>>,
    saved_looks: [] as Array<Record<string, unknown>>,
    virtual_model_preferences: [] as Array<Record<string, unknown>>,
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
    ],
    shopping_history: [],
    user_profile: {
      name: 'Guest Shopper',
      email: 'shopper@shopsmart.in',
      signedIn: false,
      onboarded: false,
      budgetCap: 60000,
      priorities: ['Best Value for Money'],
      preferredCategories: ['Laptops', 'Audio', 'Kurtis', 'Dresses'],
    },
  };
  try {
    if (fs.existsSync(DB_PATH)) {
      return { ...defaults, ...JSON.parse(fs.readFileSync(DB_PATH, 'utf8')) };
    }
  } catch {
    // ignore
  }
  return defaults;
}

function writeDb(db: unknown) {
  try {
    fs.writeFileSync(DB_PATH, JSON.stringify(db), 'utf8');
  } catch {
    // ignore
  }
}

async function parseBody(req: VercelReq): Promise<Record<string, unknown>> {
  if (req.body && typeof req.body === 'object') return req.body as Record<string, unknown>;
  if (typeof req.body === 'string') {
    try { return JSON.parse(req.body); } catch { return {}; }
  }
  return new Promise((resolve) => {
    const chunks: Buffer[] = [];
    req.on('data', (c: Buffer) => chunks.push(c));
    req.on('end', () => {
      try {
        const txt = Buffer.concat(chunks).toString('utf8');
        resolve(txt ? JSON.parse(txt) : {});
      } catch {
        resolve({});
      }
    });
    req.on('error', () => resolve({}));
  });
}

const CATALOG_LITE = [
  { id: 'elec-iphone-16', category: 'Smartphones', domain: 'electronics', minPrice: 69900 },
  { id: 'lap-asus-vivobook-16x', category: 'Laptops', domain: 'electronics', minPrice: 56990 },
  { id: 'lap-lenovo-ideapad-slim-5', category: 'Laptops', domain: 'electronics', minPrice: 58490 },
  { id: 'lap-hp-victus-15', category: 'Laptops', domain: 'electronics', minPrice: 58990 },
  { id: 'aud-sony-wh-ch720n', category: 'Headphones', domain: 'electronics', minPrice: 8490 },
  { id: 'watch-smart-amazfit', category: 'Smartwatches', domain: 'electronics', minPrice: 2899 },
  { id: 'fash-burgundy-silk-kurti', category: 'Kurtis', domain: 'fashion', minPrice: 2499, imageUrl: '/images/products/kurti-burgundy.jpg' },
  { id: 'fash-ivory-linen-dress', category: 'Dresses', domain: 'fashion', minPrice: 3499, imageUrl: '/images/products/dress-ivory.jpg' },
  { id: 'fash-tailored-coord-set', category: 'Co-ord sets', domain: 'fashion', minPrice: 2799, imageUrl: '/images/products/coord-beige.jpg' },
  { id: 'fash-black-party-dress', category: 'Dresses', domain: 'fashion', minPrice: 699 },
  { id: 'fash-mens-wine-blazer', category: 'Blazers', domain: 'fashion', minPrice: 5499 },
  { id: 'fash-nike-running-shoes', category: 'Shoes', domain: 'fashion', minPrice: 2999 },
  { id: 'home-lg-fridge', category: 'Refrigerators', domain: 'home', minPrice: 25490 },
  { id: 'home-study-table', category: 'Tables', domain: 'home', minPrice: 4299 },
  { id: 'beauty-minimalist-niacinamide', category: 'Skincare', domain: 'beauty', minPrice: 549 },
];

export default async function handler(req: VercelReq, res: VercelRes) {
  const urlPath = (req.url || '').split('?')[0];
  const method = req.method || 'GET';
  const hasLiveTryOn = Boolean(process.env.FAL_KEY || process.env.VIRTUAL_TRYON_API_KEY);

  // SSE endpoint fallback
  if (urlPath === '/api/events') {
    res.setHeader('Content-Type', 'text/event-stream');
    res.setHeader('Cache-Control', 'no-cache');
    res.status(200).end(`event: connected\ndata: ${JSON.stringify({ serverTime: new Date().toISOString(), demoMode: !hasLiveTryOn })}\n\n`);
    return;
  }

  const db = readDb();

  if (method === 'GET' && urlPath === '/api/state') {
    res.status(200).json({ ...db, capabilities: { liveTryOnConnected: hasLiveTryOn, serverTime: new Date().toISOString() } });
    return;
  }

  if (method === 'PUT' && urlPath === '/api/state/profile') {
    const body = await parseBody(req);
    db.user_profile = { ...db.user_profile, ...body };
    writeDb(db);
    res.status(200).json({ user_profile: db.user_profile });
    return;
  }

  if (method === 'POST' && urlPath === '/api/state/wishlist') {
    const body = await parseBody(req);
    const pid = String(body.productId || '');
    if (pid) {
      const target = db.wishlist_lists[0];
      const exists = db.wishlist_lists.some((l: { productIds: string[] }) => l.productIds.includes(pid));
      if (exists) {
        db.wishlist_lists.forEach((l: { productIds: string[] }) => {
          l.productIds = l.productIds.filter((id) => id !== pid);
        });
      } else if (target) {
        target.productIds.unshift(pid);
      }
      writeDb(db);
    }
    res.status(200).json({ wishlist_lists: db.wishlist_lists });
    return;
  }

  if (method === 'POST' && urlPath === '/api/state/comparisons') {
    const body = await parseBody(req);
    db.saved_comparisons.unshift({
      id: `cmp_${crypto.randomUUID().slice(0, 6)}`,
      title: String(body.title || 'Saved Comparison'),
      productIds: Array.isArray(body.productIds) ? body.productIds.map(String) : [],
      verdict: String(body.verdict || ''),
      createdAt: new Date().toISOString(),
    });
    writeDb(db);
    res.status(200).json({ saved_comparisons: db.saved_comparisons });
    return;
  }

  if (method === 'POST' && urlPath === '/api/state/alerts') {
    const body = await parseBody(req);
    if (body.action === 'toggle' && body.id) {
      db.price_alerts = db.price_alerts.map((a: { id: string; active: boolean }) =>
        a.id === String(body.id) ? { ...a, active: !a.active } : a
      );
    } else if (body.action === 'delete' && body.id) {
      db.price_alerts = db.price_alerts.filter((a: { id: string }) => a.id !== String(body.id));
    } else if (body.productId && body.targetPrice) {
      db.price_alerts.unshift({
        id: `alt_${crypto.randomUUID().slice(0, 6)}`,
        productId: String(body.productId),
        targetPrice: Number(body.targetPrice),
        active: true,
        triggered: false,
        createdAt: new Date().toISOString(),
      });
    }
    writeDb(db);
    res.status(200).json({ price_alerts: db.price_alerts, notifications: db.notifications });
    return;
  }

  if (method === 'POST' && urlPath === '/api/state/notifications/read') {
    db.notifications = db.notifications.map((n: Record<string, unknown>) => ({ ...n, read: true }));
    writeDb(db);
    res.status(200).json({ notifications: db.notifications });
    return;
  }

  if (method === 'POST' && urlPath === '/api/state/history') {
    res.status(200).json({ ok: true });
    return;
  }

  if (method === 'POST' && urlPath === '/api/ai/chat') {
    const body = await parseBody(req);
    const message = String(body.message || '').trim();
    const q = message.toLowerCase();
    const traits = Array.isArray(body.traits) ? body.traits.map(String) : [];
    const parsedBudgetMatch = message.replace(/,/g, '').match(/₹?\s*(\d{3,6})/);
    let nextBudget = parsedBudgetMatch ? Number(parsedBudgetMatch[1]) : Number(body.budget || 75000);
    let picks = CATALOG_LITE;
    let reply = '';
    const nextTraits = new Set(traits);

    if (q.includes('iphone') || q.includes('phone')) {
      nextBudget = 80000;
      nextTraits.add('Smartphones');
      picks = CATALOG_LITE.filter((p) => p.category === 'Smartphones');
      reply = 'Comparing iPhone 16 (128GB) across Flipkart (₹69,900), Amazon India (₹71,900), Croma, Reliance Digital & Tata CLiQ.';
    } else if (q.includes('fridge') || q.includes('refrigerator') || q.includes('table') || q.includes('home')) {
      nextBudget = parsedBudgetMatch ? Number(parsedBudgetMatch[1]) : 30000;
      nextTraits.add('Home & Appliances');
      picks = CATALOG_LITE.filter((p) => p.domain === 'home');
      reply = `Here are Home & Appliance picks under ₹${nextBudget.toLocaleString('en-IN')} compared across Indian stores:`;
    } else if (q.includes('skin') || q.includes('oily') || q.includes('beauty')) {
      nextBudget = 1500;
      nextTraits.add('Skincare');
      picks = CATALOG_LITE.filter((p) => p.domain === 'beauty');
      reply = 'For oily & acne-prone skin, Minimalist 10% Niacinamide Serum is compared across Amazon India (₹549), Nykaa (₹569), and Myntra.';
    } else if (q.includes('headphone') || q.includes('sony') || q.includes('anc') || q.includes('travel')) {
      nextBudget = parsedBudgetMatch ? Number(parsedBudgetMatch[1]) : 10000;
      nextTraits.add('ANC Headphones');
      picks = CATALOG_LITE.filter((p) => p.category === 'Headphones');
      reply = `Comparing Sony WH-CH720N ANC headphones across Croma (₹8,490), Amazon India & Reliance Digital:`;
    } else if (q.includes('kurti') || q.includes('dress') || q.includes('fashion') || q.includes('party') || q.includes('try')) {
      nextBudget = parsedBudgetMatch ? Number(parsedBudgetMatch[1]) : 6000;
      nextTraits.add('Clothing (Try-On Ready)');
      picks = CATALOG_LITE.filter((p) => p.domain === 'fashion' && p.category !== 'Shoes');
      reply = `Here are clothing options under ₹${nextBudget.toLocaleString('en-IN')} with AI Virtual Try-On enabled:`;
    } else {
      nextTraits.add('Coding Laptops');
      picks = CATALOG_LITE.filter((p) => p.category === 'Laptops');
      reply = `Matching laptops under ₹${nextBudget.toLocaleString('en-IN')} for coding and light gaming:`;
    }

    res.status(200).json({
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
    });
    return;
  }

  // Virtual Try-On endpoints on Vercel
  if (urlPath === '/api/virtual-tryon/history') {
    res.status(200).json({ demoMode: !hasLiveTryOn, looks: db.saved_looks, sessions: db.virtual_tryon_sessions });
    return;
  }

  if (method === 'POST' && urlPath === '/api/virtual-tryon/upload') {
    const body = await parseBody(req);
    if (!body.consentAccepted) {
      res.status(400).json({ error: 'Explicit photo consent is required.' });
      return;
    }
    const sessionId = `sess_${crypto.randomUUID().slice(0, 8)}`;
    res.status(200).json({ sessionId, status: 'preparing_model', demoMode: !hasLiveTryOn });
    return;
  }

  if (method === 'POST' && urlPath === '/api/virtual-tryon/generate-model') {
    const sessionId = `sess_${crypto.randomUUID().slice(0, 8)}`;
    res.status(200).json({ sessionId, demoMode: !hasLiveTryOn, modelReady: true });
    return;
  }

  if (method === 'POST' && urlPath === '/api/virtual-tryon/generate') {
    const body = await parseBody(req);
    const productId = String(body.productId || '');
    const sessionId = String(body.sessionId || `sess_${crypto.randomUUID().slice(0, 8)}`);
    let generatedImage = String(body.generatedImage || '');
    let usedLive = false;
    const prod = CATALOG_LITE.find((p) => p.id === productId);

    if (process.env.FAL_KEY && prod?.imageUrl && body.originalImage) {
      try {
        const garmentPath = path.resolve(process.cwd(), 'public', prod.imageUrl.replace(/^\//, ''));
        const garmentData = fs.existsSync(garmentPath)
          ? `data:image/jpeg;base64,${fs.readFileSync(garmentPath).toString('base64')}`
          : prod.imageUrl;
        const falRes = await fetch('https://fal.run/fal-ai/idm-vton', {
          method: 'POST',
          headers: { Authorization: `Key ${process.env.FAL_KEY}`, 'Content-Type': 'application/json' },
          body: JSON.stringify({
            human_image_url: body.originalImage,
            garment_image_url: garmentData,
            category: prod.category === 'Dresses' || prod.category === 'Kurtis' ? 'dresses' : 'upper_body',
          }),
        });
        if (falRes.ok) {
          const falJson = (await falRes.json()) as { image?: { url?: string } };
          if (falJson.image?.url) {
            generatedImage = falJson.image.url;
            usedLive = true;
          }
        }
      } catch {
        // fallback to client composite
      }
    }

    res.status(200).json({ sessionId, status: 'completed', demoMode: !usedLive, generatedImage });
    return;
  }

  if (method === 'POST' && urlPath === '/api/virtual-tryon/save-look') {
    const body = await parseBody(req);
    const look = {
      id: `look_${crypto.randomUUID().slice(0, 8)}`,
      session_id: String(body.sessionId || ''),
      product_id: String(body.productId || ''),
      product_name: String(body.productName || 'Fashion Garment'),
      product_price: Number(body.productPrice || 0),
      color_variant: String(body.colorVariant || 'Default'),
      model_type: body.modelType === 'uploaded_photo' ? 'uploaded_photo' : 'ai_model',
      original_image_path: String(body.originalImage || ''),
      generated_image_path: String(body.generatedImage || ''),
      created_at: new Date().toISOString(),
    };
    db.saved_looks.unshift(look);
    writeDb(db);
    res.status(200).json({ look });
    return;
  }

  if (method === 'POST' && urlPath === '/api/virtual-tryon/delete-image') {
    const body = await parseBody(req);
    if (body.deleteAll) db.saved_looks = [];
    else if (body.lookId) db.saved_looks = db.saved_looks.filter((l: { id: string }) => l.id !== String(body.lookId));
    writeDb(db);
    res.status(200).json({ deleted: true });
    return;
  }

  res.status(404).json({ error: 'Not found' });
}
