import React, { useState } from 'react';
import { useStore } from '../context/StoreContext';

interface SiteFooterProps {
  compact?: boolean;
}

export const SiteFooter: React.FC<SiteFooterProps> = ({ compact = false }) => {
  const { navigate, newsletterJoined, joinNewsletter } = useStore();
  const [email, setEmail] = useState('');

  if (compact) {
    return (
      <footer className="bg-light-inverse-surface text-light-inverse-on-surface py-8 px-4 md:px-6">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4 text-body-sm">
          <button
            type="button"
            onClick={() => navigate('home')}
            className="font-display text-headline-sm tracking-widest uppercase hover:text-blush-pink transition-colors"
          >
            ZARIYA
          </button>
          <p className="text-light-inverse-on-surface/80 text-center sm:text-right">
            © 2026 Zariya Beauty India Pvt. Ltd. • Mumbai • New Delhi • London
          </p>
        </div>
      </footer>
    );
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim()) return;
    joinNewsletter(email.trim());
    setEmail('');
  };

  return (
    <footer className="bg-light-inverse-surface text-light-inverse-on-surface py-10 lg:py-16 px-4 md:px-6">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-12 gap-8 pb-8 border-b border-light-outline">
        <div className="md:col-span-4 flex flex-col gap-4">
          <span className="font-display text-headline-lg tracking-widest uppercase">
            ZARIYA
          </span>
          <p className="font-body text-body-md text-light-inverse-on-surface/80 max-w-sm">
            Modern Indian luxury cosmetics &amp; botanical skincare. Crafted for luminous skin, rich pigment, and effortless glamour.
          </p>
        </div>

        <div className="md:col-span-2 flex flex-col items-start gap-2.5">
          <h3 className="font-label text-label-md uppercase tracking-widest text-blush-pink">
            Collections
          </h3>
          <button
            type="button"
            onClick={() => navigate('home', { anchor: 'skincare' })}
            className="font-body text-body-md hover:text-blush-pink transition-colors"
          >
            Skincare
          </button>
          <button
            type="button"
            onClick={() => navigate('home', { anchor: 'makeup' })}
            className="font-body text-body-md hover:text-blush-pink transition-colors"
          >
            Makeup
          </button>
          <button
            type="button"
            onClick={() => navigate('home', { anchor: 'bestsellers' })}
            className="font-body text-body-md hover:text-blush-pink transition-colors"
          >
            Best Sellers
          </button>
          <button
            type="button"
            onClick={() => navigate('product', { productSlug: 'saffron-glow-elixir' })}
            className="font-body text-body-md hover:text-blush-pink transition-colors"
          >
            Saffron Elixir
          </button>
        </div>

        <div className="md:col-span-2 flex flex-col items-start gap-2.5">
          <h3 className="font-label text-label-md uppercase tracking-widest text-blush-pink">
            House
          </h3>
          <button
            type="button"
            onClick={() => navigate('story')}
            className="font-body text-body-md hover:text-blush-pink transition-colors"
          >
            Our Story
          </button>
          <button
            type="button"
            onClick={() => navigate('story', { anchor: 'concierge' })}
            className="font-body text-body-md hover:text-blush-pink transition-colors"
          >
            Boutiques &amp; Contact
          </button>
          <button
            type="button"
            onClick={() => navigate('account')}
            className="font-body text-body-md hover:text-blush-pink transition-colors"
          >
            Zariya Privé
          </button>
          <button
            type="button"
            onClick={() => navigate('bag')}
            className="font-body text-body-md hover:text-blush-pink transition-colors"
          >
            Shopping Bag
          </button>
        </div>

        <div className="md:col-span-4 flex flex-col gap-3">
          <h3 className="font-label text-label-md uppercase tracking-widest text-blush-pink">
            Join the Privé List
          </h3>
          <p className="font-body text-body-sm text-light-inverse-on-surface/80">
            Receive early access to limited rose-gold drops and 15% off your first ritual.
          </p>
          <form className="flex gap-2 mt-1" onSubmit={handleSubmit}>
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder={newsletterJoined ? 'You are on the Privé list' : 'Enter your email'}
              aria-label="Email address for Privé list"
              className="flex-1 min-w-0 px-4 py-2.5 rounded-sm bg-light-surface text-light-on-surface text-body-md border border-light-outline-variant focus:outline-none focus:border-rose-gold"
            />
            <button
              type="submit"
              className="px-4 py-2.5 rounded-sm bg-blush-pink text-light-primary font-label text-label-md uppercase tracking-wider hover:bg-light-surface-variant transition-colors whitespace-nowrap shrink-0"
            >
              {newsletterJoined ? 'Joined' : 'Join'}
            </button>
          </form>
        </div>
      </div>

      <div className="max-w-7xl mx-auto pt-6 flex flex-col sm:flex-row items-center justify-between gap-2 text-body-sm text-light-inverse-on-surface/75">
        <p>© 2026 Zariya Beauty India Pvt. Ltd. All rights reserved.</p>
        <p>Mumbai • New Delhi • Bengaluru • London</p>
      </div>
    </footer>
  );
};
