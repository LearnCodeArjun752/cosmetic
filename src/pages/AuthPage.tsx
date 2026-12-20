import React, { useState } from 'react';
import { LogOut, Mail, Package, ShoppingBag, Sparkles } from 'lucide-react';
import { SmartImage } from '../components/SmartImage';
import { useStore } from '../context/StoreContext';
import { IMAGES, PRODUCTS, formatINR } from '../data/products';

type AuthMode = 'signin' | 'signup';

export const AuthPage: React.FC = () => {
  const {
    navigate,
    user,
    signIn,
    signOut,
    wishlist,
    orders,
    addToBag,
  } = useStore();

  const [mode, setMode] = useState<AuthMode>('signin');
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [statusMessage, setStatusMessage] = useState<string | null>(null);

  const wishlistProducts = PRODUCTS.filter((p) => wishlist.includes(p.id));

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim() || !password.trim()) return;
    signIn(email, mode === 'signup' ? name : undefined);
    setStatusMessage('Welcome back to Zariya Privé.');
  };

  const handleSocial = (provider: string) => {
    signIn(`member@${provider.toLowerCase()}.in`, 'Ananya Sharma');
    setStatusMessage(`Signed in with ${provider}.`);
  };

  return (
    <div className="min-h-screen grid grid-cols-1 lg:grid-cols-12 bg-light-surface text-light-on-surface">
      {/* Left Editorial Visual Panel */}
      <div className="hidden lg:flex lg:col-span-6 relative bg-light-surface-container overflow-hidden flex-col justify-between p-8">
        <SmartImage
          src={IMAGES.heroCampaign}
          alt="Zariya Beauty Luxury Cosmetics"
          fallbackLabel="Zariya Privé"
          className="absolute inset-0 w-full h-full object-cover object-top"
        />
        <div className="absolute inset-0 bg-light-primary/80" />

        <button
          type="button"
          onClick={() => navigate('home')}
          className="relative z-10 self-start font-display text-headline-lg tracking-widest text-light-on-primary uppercase hover:text-blush-pink transition-colors"
        >
          ZARIYA
        </button>

        <div className="relative z-10 max-w-md flex flex-col gap-2 text-light-on-primary">
          <span className="font-label text-label-md uppercase tracking-widest text-blush-pink">
            Zariya Privé Loyalty
          </span>
          <h2 className="font-display text-display-md text-balance">
            Unlock Private Drops, Shade Concierge &amp; Birthday Gifts.
          </h2>
          <p className="font-body text-body-md text-light-on-primary/90">
            Earn Rose-Gold Points on every ritual and enjoy complimentary engraving at our Mumbai and New Delhi ateliers.
          </p>
        </div>
      </div>

      {/* Right Auth / Profile Panel */}
      <main className="lg:col-span-6 flex flex-col justify-center items-center px-4 py-8 md:p-8 bg-light-surface">
        <div className="w-full max-w-md flex flex-col gap-6">
          {/* Mobile Header Row */}
          <div className="flex items-center justify-between lg:hidden pb-4 border-b border-light-outline-variant">
            <button
              type="button"
              onClick={() => navigate('home')}
              className="font-display text-headline-md tracking-widest text-light-primary uppercase"
            >
              ZARIYA
            </button>
            <button
              type="button"
              onClick={() => navigate('home')}
              className="font-label text-label-md uppercase tracking-wider text-light-on-surface-variant hover:text-light-primary"
            >
              Back to Shop
            </button>
          </div>

          {user ? (
            /* Signed-In Zariya Privé Member View */
            <div className="flex flex-col gap-6">
              <div className="flex items-start justify-between gap-4 border-b border-light-outline-variant pb-4">
                <div className="flex flex-col gap-1">
                  <span className="font-label text-label-md uppercase tracking-widest text-light-secondary">
                    {user.tier}
                  </span>
                  <h1 className="font-display text-display-md-mobile md:text-display-md text-light-on-surface">
                    {user.name}
                  </h1>
                  <p className="font-body text-body-sm text-light-on-surface-variant">
                    {user.email}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={signOut}
                  className="inline-flex items-center gap-1.5 px-3 py-2 rounded-sm border border-light-outline-variant font-label text-label-sm uppercase tracking-wider text-light-on-surface-variant hover:border-light-primary hover:text-light-primary transition-colors shrink-0"
                >
                  <LogOut className="w-3.5 h-3.5" strokeWidth={1.6} aria-hidden="true" />
                  <span>Sign Out</span>
                </button>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="p-4 rounded-md border border-light-outline-variant bg-light-surface-container-low">
                  <div className="flex items-center gap-1.5 text-light-secondary mb-1">
                    <Sparkles className="w-4 h-4" strokeWidth={1.6} aria-hidden="true" />
                    <span className="font-label text-label-sm uppercase tracking-wider">
                      Rose-Gold Points
                    </span>
                  </div>
                  <p className="font-display text-headline-lg text-light-primary tabular-nums">
                    {user.points.toLocaleString('en-IN')}
                  </p>
                </div>
                <div className="p-4 rounded-md border border-light-outline-variant bg-light-surface-container-low">
                  <div className="flex items-center gap-1.5 text-light-secondary mb-1">
                    <Package className="w-4 h-4" strokeWidth={1.6} aria-hidden="true" />
                    <span className="font-label text-label-sm uppercase tracking-wider">
                      Orders Placed
                    </span>
                  </div>
                  <p className="font-display text-headline-lg text-light-primary tabular-nums">
                    {orders.length}
                  </p>
                </div>
              </div>

              {/* Saved Wishlist */}
              <div className="flex flex-col gap-3">
                <h2 className="font-headline text-headline-sm text-light-on-surface">
                  Saved Wishlist ({wishlistProducts.length})
                </h2>
                {wishlistProducts.length === 0 ? (
                  <p className="font-body text-body-sm text-light-on-surface-variant">
                    Tap the heart icon on any product detail page to save rituals here.
                  </p>
                ) : (
                  <div className="flex flex-col gap-2">
                    {wishlistProducts.map((prod) => (
                      <div
                        key={prod.id}
                        className="flex items-center gap-3 p-2.5 rounded-sm border border-light-outline-variant bg-light-surface-container-lowest"
                      >
                        <SmartImage
                          src={prod.image}
                          alt={prod.fullName}
                          fallbackLabel={prod.name}
                          className="w-12 h-14 object-cover rounded-sm shrink-0"
                        />
                        <div className="flex-1 min-w-0">
                          <button
                            type="button"
                            onClick={() => navigate('product', { productSlug: prod.slug })}
                            className="font-headline text-body-md font-semibold text-light-on-surface hover:text-light-primary truncate block text-left"
                          >
                            {prod.name}
                          </button>
                          <p className="font-body text-body-sm text-light-on-surface-variant tabular-nums">
                            {formatINR(prod.price)}
                          </p>
                        </div>
                        <button
                          type="button"
                          onClick={() => addToBag(prod)}
                          className="inline-flex items-center gap-1 px-3 py-1.5 rounded-sm bg-light-primary text-light-on-primary font-label text-label-sm uppercase tracking-wider hover:bg-light-primary-container shrink-0"
                        >
                          <ShoppingBag className="w-3.5 h-3.5" strokeWidth={1.6} aria-hidden="true" />
                          <span>Add</span>
                        </button>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              {/* Order History */}
              {orders.length > 0 && (
                <div className="flex flex-col gap-3 pt-2 border-t border-light-outline-variant">
                  <h2 className="font-headline text-headline-sm text-light-on-surface">
                    Recent Orders
                  </h2>
                  {orders.slice(0, 3).map((ord) => (
                    <div
                      key={ord.id}
                      className="p-3 rounded-sm border border-light-outline-variant bg-light-surface-container-lowest flex items-center justify-between gap-2 text-body-sm"
                    >
                      <div>
                        <p className="font-mono font-semibold text-light-on-surface">
                          #{ord.id}
                        </p>
                        <p className="text-light-on-surface-variant">
                          {ord.date} • {ord.paymentMethod}
                        </p>
                      </div>
                      <span className="font-semibold text-light-primary tabular-nums">
                        {formatINR(ord.total)}
                      </span>
                    </div>
                  ))}
                </div>
              )}

              <button
                type="button"
                onClick={() => navigate('home')}
                className="w-full py-3 rounded-sm border border-light-primary text-light-primary font-label text-label-lg uppercase tracking-wider hover:bg-blush-pink transition-colors"
              >
                Continue Shopping
              </button>
            </div>
          ) : (
            /* Sign In / Create Account Forms */
            <>
              <div className="flex flex-col gap-1">
                <span className="font-label text-label-md uppercase tracking-widest text-light-secondary">
                  Member Access
                </span>
                <h1 className="font-display text-display-md-mobile md:text-display-md text-light-on-surface">
                  Welcome to Zariya
                </h1>
              </div>

              {/* Sign In / Sign Up Switcher */}
              <div
                role="tablist"
                aria-label="Account mode"
                className="grid grid-cols-2 p-1 rounded-sm bg-light-surface-container border border-light-outline-variant"
              >
                <button
                  type="button"
                  role="tab"
                  aria-selected={mode === 'signin'}
                  onClick={() => {
                    setMode('signin');
                    setStatusMessage(null);
                  }}
                  className={`py-2.5 rounded-sm font-label text-label-md uppercase tracking-wider transition-colors ${
                    mode === 'signin'
                      ? 'bg-light-primary text-light-on-primary'
                      : 'text-light-on-surface-variant hover:text-light-primary'
                  }`}
                >
                  Sign In
                </button>
                <button
                  type="button"
                  role="tab"
                  aria-selected={mode === 'signup'}
                  onClick={() => {
                    setMode('signup');
                    setStatusMessage(null);
                  }}
                  className={`py-2.5 rounded-sm font-label text-label-md uppercase tracking-wider transition-colors ${
                    mode === 'signup'
                      ? 'bg-light-primary text-light-on-primary'
                      : 'text-light-on-surface-variant hover:text-light-primary'
                  }`}
                >
                  Create Account
                </button>
              </div>

              <form className="flex flex-col gap-4" onSubmit={handleSubmit}>
                {mode === 'signup' && (
                  <label className="flex flex-col gap-1">
                    <span className="font-label text-label-md text-light-on-surface uppercase tracking-wider">
                      Full name
                    </span>
                    <input
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Ananya Sharma"
                      className="w-full px-4 py-2.5 rounded-sm border border-light-outline-variant bg-light-surface-container-lowest text-body-md text-light-on-surface focus:outline-none focus:border-light-primary focus:ring-1 focus:ring-light-primary"
                    />
                  </label>
                )}

                <label className="flex flex-col gap-1">
                  <span className="font-label text-label-md text-light-on-surface uppercase tracking-wider">
                    Email address
                  </span>
                  <div className="relative flex items-center">
                    <Mail
                      aria-hidden="true"
                      className="absolute left-3 w-4 h-4 text-light-on-surface-variant pointer-events-none"
                      strokeWidth={1.6}
                    />
                    <input
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="ananya@zariyabeauty.in"
                      inputMode="email"
                      className="w-full pl-10 pr-4 py-2.5 rounded-sm border border-light-outline-variant bg-light-surface-container-lowest text-body-md text-light-on-surface placeholder:text-light-on-surface-variant focus:outline-none focus:border-light-primary focus:ring-1 focus:ring-light-primary"
                    />
                  </div>
                </label>

                <label className="flex flex-col gap-1">
                  <div className="flex items-center justify-between">
                    <span className="font-label text-label-md text-light-on-surface uppercase tracking-wider">
                      {mode === 'signin' ? 'Password' : 'Create password'}
                    </span>
                    {mode === 'signin' && (
                      <button
                        type="button"
                        onClick={() =>
                          setStatusMessage(
                            'If an account matches this email, a reset link will be sent shortly.'
                          )
                        }
                        className="font-body text-body-sm text-light-primary hover:underline"
                      >
                        Forgot password?
                      </button>
                    )}
                  </div>
                  <input
                    type="password"
                    required
                    minLength={mode === 'signup' ? 8 : undefined}
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder={
                      mode === 'signin' ? 'Enter your password' : 'Minimum 8 characters'
                    }
                    autoComplete={
                      mode === 'signin' ? 'current-password' : 'new-password'
                    }
                    className="w-full px-4 py-2.5 rounded-sm border border-light-outline-variant bg-light-surface-container-lowest text-body-md text-light-on-surface focus:outline-none focus:border-light-primary focus:ring-1 focus:ring-light-primary"
                  />
                </label>

                <button
                  type="submit"
                  className="w-full py-3.5 px-6 rounded-sm bg-light-primary text-light-on-primary uppercase tracking-wider transition-colors duration-200 hover:bg-light-primary-container mt-1 font-label text-label-lg"
                >
                  {mode === 'signin' ? 'Sign In to Zariya' : 'Join Zariya Privé'}
                </button>
              </form>

              {statusMessage && (
                <p
                  role="status"
                  className="p-4 rounded-sm bg-blush-pink text-light-primary font-body text-body-md text-center"
                >
                  {statusMessage}
                </p>
              )}

              <div className="relative flex items-center py-1">
                <div className="flex-grow border-t border-light-outline-variant" />
                <span className="shrink mx-4 font-label text-label-sm uppercase tracking-widest text-light-on-surface-variant">
                  Or continue with
                </span>
                <div className="flex-grow border-t border-light-outline-variant" />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <button
                  type="button"
                  onClick={() => handleSocial('Google')}
                  className="py-2.5 px-4 rounded-sm border border-light-outline-variant bg-light-surface-container-lowest font-label text-label-md uppercase tracking-wider text-light-on-surface hover:bg-blush-pink transition-colors"
                >
                  Google
                </button>
                <button
                  type="button"
                  onClick={() => handleSocial('Apple')}
                  className="py-2.5 px-4 rounded-sm border border-light-outline-variant bg-light-surface-container-lowest font-label text-label-md uppercase tracking-wider text-light-on-surface hover:bg-blush-pink transition-colors"
                >
                  Apple
                </button>
              </div>
            </>
          )}
        </div>
      </main>
    </div>
  );
};
