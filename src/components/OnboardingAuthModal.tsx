import React, { useState } from 'react';
import { Check, ShieldCheck, Sparkles, X } from 'lucide-react';
import { formatINR } from '../utils/formatters';

export interface UserProfileData {
  name: string;
  email: string;
  signedIn: boolean;
  onboarded: boolean;
  budgetCap: number;
  priorities: string[];
  preferredCategories: string[];
}

interface OnboardingAuthModalProps {
  profile: UserProfileData;
  onClose: () => void;
  onSaveProfile: (updates: Partial<UserProfileData>) => Promise<void>;
}

const PRIORITY_OPTIONS = [
  'Best Value for Money',
  'Honest Review Intelligence',
  'Lowest Verified Seller Price',
  'Fast AI Recommendations',
  'Virtual Fashion Try-On',
];

const CATEGORY_OPTIONS = [
  'Laptops',
  'Audio',
  'Kurtis',
  'Dresses',
  'Co-ord sets',
  'Blazers',
  'Shirts',
  'Watches',
];

export function OnboardingAuthModal({ profile, onClose, onSaveProfile }: OnboardingAuthModalProps) {
  const [step, setStep] = useState<'welcome' | 'signup' | 'login' | 'prefs' | 'budget' | 'categories'>(
    profile.signedIn ? 'prefs' : 'welcome'
  );
  const [name, setName] = useState(profile.name === 'Guest Shopper' ? '' : profile.name);
  const [email, setEmail] = useState(profile.email === 'shopper@shopsmart.in' ? '' : profile.email);
  const [password, setPassword] = useState('');
  const [priorities, setPriorities] = useState<string[]>(profile.priorities);
  const [budgetCap, setBudgetCap] = useState<number>(profile.budgetCap);
  const [categories, setCategories] = useState<string[]>(profile.preferredCategories);
  const [error, setError] = useState('');

  const toggleItem = (list: string[], val: string, setter: (next: string[]) => void) => {
    setter(list.includes(val) ? list.filter((x) => x !== val) : [...list, val]);
  };

  const finishOnboarding = async () => {
    await onSaveProfile({
      name: name.trim() || profile.name,
      email: email.trim() || profile.email,
      signedIn: true,
      onboarded: true,
      budgetCap,
      priorities,
      preferredCategories: categories,
    });
    onClose();
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      style={{
        position: 'fixed',
        inset: 0,
        zIndex: 95,
        background: 'rgba(30, 12, 16, 0.76)',
        display: 'grid',
        placeItems: 'center',
        padding: 20,
      }}
    >
      <div className="card" style={{ width: '100%', maxWidth: 500, padding: 28, display: 'grid', gap: 16 }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <span className="badge badge-brand"><Sparkles size={12} /> ShopSmart AI Onboarding</span>
          <button type="button" className="btn btn-outline btn-sm" onClick={onClose} aria-label="Close onboarding">
            <X size={14} />
          </button>
        </div>

        {step === 'welcome' && (
          <div style={{ display: 'grid', gap: 14 }}>
            <h2 style={{ fontSize: 24 }}>Shop Smarter. Compare Better. Buy Confidently.</h2>
            <p style={{ fontSize: 14 }}>
              Sign in or set up your shopping preferences to persist wishlists, price alerts, saved comparisons, and private Virtual Looks across sessions.
            </p>
            <div className="card-beige" style={{ padding: 12, fontSize: 13, display: 'flex', gap: 8 }}>
              <ShieldCheck size={16} color="#531B24" />
              <span>Your uploaded photos and preferences stay private to your workspace.</span>
            </div>
            <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
              <button type="button" className="btn btn-primary" style={{ flex: 1 }} onClick={() => setStep('signup')}>
                Get Started (Sign Up)
              </button>
              <button type="button" className="btn btn-outline" onClick={() => setStep('login')}>
                Log In
              </button>
            </div>
            <button type="button" className="chip" style={{ justifySelf: 'center' }} onClick={() => setStep('prefs')}>
              Skip Auth &amp; Customize Preferences Only
            </button>
          </div>
        )}

        {(step === 'signup' || step === 'login') && (
          <form
            onSubmit={async (e) => {
              e.preventDefault();
              if (!email.includes('@') || password.length < 4) {
                setError('Please enter a valid email and a password of at least 4 characters.');
                return;
              }
              setError('');
              if (step === 'login') {
                await onSaveProfile({ email, name: name || email.split('@')[0], signedIn: true, onboarded: true });
                onClose();
              } else {
                setStep('prefs');
              }
            }}
            style={{ display: 'grid', gap: 12 }}
          >
            <h2 style={{ fontSize: 22 }}>{step === 'signup' ? 'Create Your Account' : 'Welcome Back'}</h2>
            {step === 'signup' && (
              <div>
                <label style={{ fontSize: 12.5, fontWeight: 600, display: 'block', marginBottom: 4 }}>Full Name</label>
                <input className="input" value={name} onChange={(e) => setName(e.target.value)} placeholder="e.g. Aarav Mehta" />
              </div>
            )}
            <div>
              <label style={{ fontSize: 12.5, fontWeight: 600, display: 'block', marginBottom: 4 }}>Email</label>
              <input className="input" type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="you@example.com" />
            </div>
            <div>
              <label style={{ fontSize: 12.5, fontWeight: 600, display: 'block', marginBottom: 4 }}>Password</label>
              <input className="input" type="password" value={password} onChange={(e) => setPassword(e.target.value)} placeholder="••••••" />
            </div>
            {error && <div className="badge badge-error" style={{ padding: '8px 12px' }}>{error}</div>}
            <div style={{ display: 'flex', gap: 10 }}>
              <button type="submit" className="btn btn-primary" style={{ flex: 1 }}>
                {step === 'signup' ? 'Continue to Preferences' : 'Log In'}
              </button>
              <button type="button" className="btn btn-outline" onClick={() => setStep(step === 'signup' ? 'login' : 'signup')}>
                {step === 'signup' ? 'Log In instead' : 'Sign Up'}
              </button>
            </div>
          </form>
        )}

        {step === 'prefs' && (
          <div style={{ display: 'grid', gap: 14 }}>
            <div style={{ fontSize: 12, fontWeight: 700 }}>STEP 1 OF 3 · SHOPPING PRIORITIES</div>
            <h2 style={{ fontSize: 22 }}>How do you prefer to shop?</h2>
            <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
              {PRIORITY_OPTIONS.map((p) => (
                <button
                  key={p}
                  type="button"
                  className={`chip ${priorities.includes(p) ? 'active' : ''}`}
                  onClick={() => toggleItem(priorities, p, setPriorities)}
                >
                  {priorities.includes(p) && <Check size={13} />} {p}
                </button>
              ))}
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: 8 }}>
              <button type="button" className="btn btn-outline" onClick={onClose}>Skip</button>
              <button type="button" className="btn btn-primary" onClick={() => setStep('budget')}>Next: Budget</button>
            </div>
          </div>
        )}

        {step === 'budget' && (
          <div style={{ display: 'grid', gap: 14 }}>
            <div style={{ fontSize: 12, fontWeight: 700 }}>STEP 2 OF 3 · BUDGET COMFORT (INR)</div>
            <h2 style={{ fontSize: 22 }}>Typical Budget Baseline: {formatINR(budgetCap)}</h2>
            <input
              type="range"
              min={3000}
              max={100000}
              step={1000}
              value={budgetCap}
              onChange={(e) => setBudgetCap(Number(e.target.value))}
              style={{ width: '100%', accentColor: '#531B24' }}
            />
            <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
              {[3000, 15000, 45000, 60000, 85000].map((v) => (
                <button key={v} type="button" className={`chip ${budgetCap === v ? 'active' : ''}`} onClick={() => setBudgetCap(v)}>
                  {formatINR(v)}
                </button>
              ))}
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: 8 }}>
              <button type="button" className="btn btn-outline" onClick={() => setStep('prefs')}>Back</button>
              <button type="button" className="btn btn-primary" onClick={() => setStep('categories')}>Next: Categories</button>
            </div>
          </div>
        )}

        {step === 'categories' && (
          <div style={{ display: 'grid', gap: 14 }}>
            <div style={{ fontSize: 12, fontWeight: 700 }}>STEP 3 OF 3 · PREFERRED CATEGORIES</div>
            <h2 style={{ fontSize: 22 }}>What do you shop for most?</h2>
            <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
              {CATEGORY_OPTIONS.map((c) => (
                <button
                  key={c}
                  type="button"
                  className={`chip ${categories.includes(c) ? 'active' : ''}`}
                  onClick={() => toggleItem(categories, c, setCategories)}
                >
                  {categories.includes(c) && <Check size={13} />} {c}
                </button>
              ))}
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: 8 }}>
              <button type="button" className="btn btn-outline" onClick={() => setStep('budget')}>Back</button>
              <button type="button" className="btn btn-primary" onClick={finishOnboarding}>Save &amp; Personalize</button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
