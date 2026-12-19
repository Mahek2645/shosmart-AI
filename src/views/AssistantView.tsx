import React, { useEffect, useState } from 'react';
import { Send, Sparkles, X } from 'lucide-react';
import { PRODUCTS, type Product } from '../data/products';
import { ProductCard } from '../components/ProductCard';
import { formatINR } from '../utils/formatters';

interface ChatTurn {
  id: string;
  role: 'user' | 'assistant';
  text: string;
  products?: Product[];
  followUps?: string[];
}

interface AssistantViewProps {
  initialPrompt?: string;
  compareIds: string[];
  wishlistIds: string[];
  onOpenProduct: (id: string) => void;
  onToggleCompare: (id: string) => void;
  onToggleWishlist: (id: string) => void;
  onTryOnProduct: (id: string) => void;
}

export function AssistantView({
  initialPrompt,
  compareIds,
  wishlistIds,
  onOpenProduct,
  onToggleCompare,
  onToggleWishlist,
  onTryOnProduct,
}: AssistantViewProps) {
  const [budget, setBudget] = useState<number>(60000);
  const [rememberedTraits, setRememberedTraits] = useState<string[]>(['India Sellers (INR)', 'Value & Durability']);
  const [input, setInput] = useState('');
  const [typing, setTyping] = useState(false);

  const [turns, setTurns] = useState<ChatTurn[]>([
    {
      id: 'ai_welcome',
      role: 'assistant',
      text: 'Hello! Tell me what you are shopping for, your budget in ₹, and how you plan to use it. I will stream recommendations from the ShopSmart backend and keep track of your session preferences.',
      followUps: [
        'I need wireless headphones under ₹3,000 for travelling',
        'Best laptop under ₹60,000 for coding and light gaming',
        'Show kurtis or dresses under ₹3,500 for Virtual Try-On',
      ],
    },
  ]);

  const sendMessage = async (text: string) => {
    const trimmed = text.trim();
    if (!trimmed || typing) return;
    setTurns((prev) => [...prev, { id: `u_${Date.now()}`, role: 'user', text: trimmed }]);
    setInput('');
    setTyping(true);

    try {
      const res = await fetch('/api/ai/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ message: trimmed, budget, traits: rememberedTraits }),
      });
      const data = await res.json();
      setBudget(Number(data.budget || budget));
      if (Array.isArray(data.traits)) setRememberedTraits(data.traits);

      const matchedProducts = Array.isArray(data.productIds)
        ? (data.productIds.map((id: string) => PRODUCTS.find((p) => p.id === id)).filter(Boolean) as Product[])
        : [];

      const fullReply = String(data.reply || 'Here are my recommendations based on your criteria:');
      const msgId = `ai_${Date.now()}`;
      setTyping(false);

      // Real-time word-by-word streaming render
      const words = fullReply.split(' ');
      setTurns((prev) => [
        ...prev,
        { id: msgId, role: 'assistant', text: '', products: [], followUps: [] },
      ]);

      for (let i = 1; i <= words.length; i++) {
        await new Promise((r) => setTimeout(r, 22));
        const partial = words.slice(0, i).join(' ');
        setTurns((prev) =>
          prev.map((t) =>
            t.id === msgId
              ? {
                  ...t,
                  text: partial,
                  products: i === words.length ? matchedProducts : [],
                  followUps: i === words.length ? data.followUps : [],
                }
              : t
          )
        );
      }
    } catch {
      setTyping(false);
      setTurns((prev) => [
        ...prev,
        { id: `err_${Date.now()}`, role: 'assistant', text: 'Could not reach the ShopSmart AI server right now. Please try again.' },
      ]);
    }
  };

  useEffect(() => {
    if (initialPrompt) {
      void sendMessage(initialPrompt);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [initialPrompt]);

  return (
    <div className="container" style={{ maxWidth: 980, padding: '28px 24px 64px' }}>
      <div className="card" style={{ overflow: 'hidden' }}>
        <div className="section-beige" style={{ padding: 20 }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 10 }}>
            <div>
              <h1 style={{ fontSize: 22, display: 'flex', alignItems: 'center', gap: 8 }}>
                <Sparkles size={20} /> ShopSmart AI Shopping Assistant
              </h1>
              <p style={{ fontSize: 13 }}>Real-time API-backed intent parsing &amp; session memory</p>
            </div>
            <span className="badge badge-brand">Active Cap: {formatINR(budget)}</span>
          </div>

          <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap', marginTop: 12, alignItems: 'center' }}>
            <span style={{ fontSize: 12, fontWeight: 700 }}>SESSION MEMORY:</span>
            {rememberedTraits.map((trait) => (
              <span key={trait} className="badge badge-beige" style={{ background: 'var(--bg-main)' }}>
                {trait}
                <button
                  type="button"
                  onClick={() => setRememberedTraits((prev) => prev.filter((t) => t !== trait))}
                  style={{ border: 'none', background: 'none', cursor: 'pointer', padding: 0, display: 'grid', placeItems: 'center', color: 'var(--text-primary)' }}
                  aria-label={`Forget ${trait}`}
                >
                  <X size={12} />
                </button>
              </span>
            ))}
          </div>
        </div>

        <div style={{ padding: 20, display: 'grid', gap: 20, maxHeight: '62vh', overflowY: 'auto' }}>
          {turns.map((turn) => (
            <div key={turn.id} style={{ display: 'flex', flexDirection: 'column', alignItems: turn.role === 'user' ? 'flex-end' : 'flex-start', gap: 12 }}>
              <div
                style={{
                  maxWidth: '82%',
                  padding: '12px 16px',
                  borderRadius: 14,
                  background: turn.role === 'user' ? 'var(--brand-burgundy)' : 'var(--bg-secondary)',
                  color: turn.role === 'user' ? 'var(--brand-ivory)' : 'var(--text-primary)',
                  fontSize: 14.5,
                  border: turn.role === 'user' ? 'none' : '1px solid var(--border-subtle)',
                }}
              >
                {turn.text}
              </div>

              {turn.products && turn.products.length > 0 && (
                <div className="grid-3" style={{ width: '100%' }}>
                  {turn.products.map((p) => (
                    <ProductCard
                      key={p.id}
                      product={p}
                      inCompare={compareIds.includes(p.id)}
                      inWishlist={wishlistIds.includes(p.id)}
                      budgetCap={budget}
                      onOpenProduct={onOpenProduct}
                      onToggleCompare={onToggleCompare}
                      onToggleWishlist={onToggleWishlist}
                      onTryOn={onTryOnProduct}
                    />
                  ))}
                </div>
              )}

              {turn.followUps && turn.followUps.length > 0 && (
                <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
                  {turn.followUps.map((fu) => (
                    <button key={fu} type="button" className="chip" onClick={() => void sendMessage(fu)}>
                      {fu}
                    </button>
                  ))}
                </div>
              )}
            </div>
          ))}

          {typing && (
            <div className="badge badge-beige" style={{ width: 'fit-content' }}>
              ShopSmart AI is parsing your constraints &amp; evaluating specs...
            </div>
          )}
        </div>

        <form
          onSubmit={(e) => {
            e.preventDefault();
            void sendMessage(input);
          }}
          style={{
            padding: 16,
            borderTop: '1px solid var(--border-subtle)',
            background: 'var(--bg-secondary)',
            display: 'flex',
            gap: 10,
          }}
        >
          <input
            type="text"
            className="input"
            style={{ background: 'var(--bg-main)' }}
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Ask anything (e.g. Which has better battery? or kurtis under ₹2,500)..."
          />
          <button type="submit" className="btn btn-primary" disabled={typing}>
            <Send size={15} /> Send
          </button>
        </form>
      </div>
    </div>
  );
}
