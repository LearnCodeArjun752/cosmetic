import React, { useEffect, useMemo, useRef, useState } from 'react';
import { ArrowLeft, Menu, Search, ShoppingBag, User, X } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { PRODUCTS, formatINR } from '../data/products';
import { SmartImage } from './SmartImage';

interface SiteHeaderProps {
  activeNav?: 'skincare' | 'makeup' | 'bestsellers' | 'story' | 'concierge';
  showBackOnMobile?: boolean;
}

export const SiteHeader: React.FC<SiteHeaderProps> = ({
  activeNav,
  showBackOnMobile = false,
}) => {
  const { navigate, bagCount, searchOpen, setSearchOpen, user } = useStore();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [query, setQuery] = useState('');
  const searchInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (searchOpen) {
      window.setTimeout(() => searchInputRef.current?.focus(), 60);
    } else {
      setQuery('');
    }
  }, [searchOpen]);

  const searchResults = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return PRODUCTS;
    return PRODUCTS.filter(
      (p) =>
        p.name.toLowerCase().includes(q) ||
        p.fullName.toLowerCase().includes(q) ||
        p.subtitle.toLowerCase().includes(q) ||
        p.category.toLowerCase().includes(q) ||
        p.keyActives.toLowerCase().includes(q)
    );
  }, [query]);

  const navLinkClass = (isActive: boolean) =>
    `font-label text-label-md uppercase tracking-wider whitespace-nowrap shrink-0 transition-colors duration-200 ${
      isActive ? 'text-light-primary' : 'text-light-on-surface hover:text-light-primary'
    }`;

  return (
    <>
      {/* Top Announcement Bar */}
      <div className="bg-light-primary text-light-on-primary py-2 px-4 text-center">
        <p className="font-label text-label-sm uppercase tracking-widest leading-tight">
          Complimentary Kashmiri Saffron Mini Elixir on orders above ₹3,500 • Free Pan-India Express Delivery
        </p>
      </div>

      {/* Main Site Header */}
      <header className="sticky top-0 z-40 bg-light-surface/95 backdrop-blur-sm border-b border-light-outline-variant">
        <div className="max-w-7xl mx-auto px-4 md:px-6 h-16 md:h-20 flex items-center justify-between gap-4">
          {/* Mobile Left Action */}
          {showBackOnMobile ? (
            <button
              type="button"
              onClick={() => navigate('home')}
              aria-label="Back to home"
              className="md:hidden inline-flex items-center justify-center w-10 h-10 rounded-full text-light-on-surface hover:bg-blush-pink transition-colors shrink-0"
            >
              <ArrowLeft className="w-5 h-5" strokeWidth={1.6} aria-hidden="true" />
            </button>
          ) : (
            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={mobileMenuOpen}
              className="md:hidden inline-flex items-center justify-center w-10 h-10 rounded-full text-light-on-surface hover:bg-blush-pink transition-colors shrink-0"
            >
              {mobileMenuOpen ? (
                <X className="w-5 h-5" strokeWidth={1.6} aria-hidden="true" />
              ) : (
                <Menu className="w-5 h-5" strokeWidth={1.6} aria-hidden="true" />
              )}
            </button>
          )}

          {/* Primary Navigation (Desktop) */}
          <nav aria-label="Primary" className="hidden md:flex items-center gap-6">
            <button
              type="button"
              onClick={() => navigate('home', { anchor: 'skincare' })}
              className={navLinkClass(activeNav === 'skincare')}
            >
              Skincare
            </button>
            <button
              type="button"
              onClick={() => navigate('home', { anchor: 'makeup' })}
              className={navLinkClass(activeNav === 'makeup')}
            >
              Makeup
            </button>
            <button
              type="button"
              onClick={() => navigate('home', { anchor: 'bestsellers' })}
              className={navLinkClass(activeNav === 'bestsellers')}
            >
              Bestsellers
            </button>
            <button
              type="button"
              onClick={() => navigate('story')}
              className={navLinkClass(activeNav === 'story')}
            >
              Our Story
            </button>
          </nav>

          {/* Brand Wordmark */}
          <button
            type="button"
            onClick={() => navigate('home')}
            className="flex flex-col items-center shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-light-primary rounded-sm"
            aria-label="Zariya Beauty home"
          >
            <span className="font-display text-headline-md md:text-headline-lg tracking-widest text-light-primary uppercase leading-none">
              ZARIYA
            </span>
            <span className="font-label text-[10px] md:text-[11px] uppercase tracking-[0.22em] text-light-secondary mt-0.5 whitespace-nowrap">
              Mumbai • Paris
            </span>
          </button>

          {/* Utility Actions */}
          <div className="flex items-center gap-1 sm:gap-2 md:gap-4 shrink-0">
            <button
              type="button"
              onClick={() => navigate('story', { anchor: 'concierge' })}
              className={`hidden lg:inline-block ${navLinkClass(activeNav === 'concierge')}`}
            >
              Concierge
            </button>
            <button
              type="button"
              onClick={() => setSearchOpen(!searchOpen)}
              aria-label="Search products"
              aria-expanded={searchOpen}
              className={`inline-flex items-center justify-center w-10 h-10 rounded-full transition-colors duration-200 ${
                searchOpen
                  ? 'bg-blush-pink text-light-primary'
                  : 'text-light-on-surface hover:bg-blush-pink'
              }`}
            >
              <Search className="w-[18px] h-[18px]" strokeWidth={1.6} aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={() => navigate('account')}
              aria-label={user ? `Account: ${user.name}` : 'Sign in or view account'}
              className="relative inline-flex items-center justify-center w-10 h-10 rounded-full text-light-on-surface hover:bg-blush-pink transition-colors duration-200"
            >
              <User className="w-[18px] h-[18px]" strokeWidth={1.6} aria-hidden="true" />
              {user && (
                <span className="sr-only">Signed in as {user.name}</span>
              )}
            </button>
            <button
              type="button"
              onClick={() => navigate('bag')}
              aria-label={`Shopping bag with ${bagCount} items`}
              className="relative inline-flex items-center justify-center w-10 h-10 rounded-full text-light-on-surface hover:bg-blush-pink transition-colors duration-200"
            >
              <ShoppingBag className="w-[18px] h-[18px]" strokeWidth={1.6} aria-hidden="true" />
              <span
                role="status"
                aria-hidden="true"
                className="absolute -top-0.5 -right-0.5 inline-flex items-center justify-center min-w-5 h-5 px-1 rounded-full bg-light-primary text-light-on-primary tabular-nums"
              >
                <span className="font-label text-[11px] leading-none font-semibold">
                  {bagCount}
                </span>
              </span>
            </button>
          </div>
        </div>

        {/* Slide-down Search Panel */}
        {searchOpen && (
          <div className="border-t border-light-outline-variant bg-light-surface-container-lowest">
            <div className="max-w-7xl mx-auto px-4 md:px-6 py-5">
              <div className="flex items-center gap-3 border-b border-light-primary pb-2.5">
                <Search className="w-5 h-5 text-light-primary shrink-0" strokeWidth={1.6} aria-hidden="true" />
                <input
                  ref={searchInputRef}
                  type="search"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Search saffron elixir, rosewood lipstick, blush, or palette..."
                  className="flex-1 bg-transparent text-body-lg text-light-on-surface placeholder:text-light-on-surface-variant focus:outline-none"
                />
                <button
                  type="button"
                  onClick={() => setSearchOpen(false)}
                  aria-label="Close search"
                  className="inline-flex items-center justify-center w-8 h-8 rounded-full text-light-on-surface-variant hover:bg-blush-pink hover:text-light-primary"
                >
                  <X className="w-4 h-4" strokeWidth={1.6} aria-hidden="true" />
                </button>
              </div>

              <div className="mt-4">
                {searchResults.length === 0 ? (
                  <p className="font-body text-body-md text-light-on-surface-variant py-3">
                    No formulas matched &ldquo;{query}&rdquo;. Try searching for saffron, rose, or velvet.
                  </p>
                ) : (
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                    {searchResults.map((product) => (
                      <button
                        key={product.id}
                        type="button"
                        onClick={() => navigate('product', { productSlug: product.slug })}
                        className="flex items-center gap-3 p-2 rounded-sm border border-light-outline-variant bg-light-surface-container-low hover:border-rose-gold transition-colors text-left"
                      >
                        <SmartImage
                          src={product.image}
                          alt={product.fullName}
                          fallbackLabel={product.name}
                          className="w-14 h-16 object-cover rounded-sm shrink-0 bg-light-surface-container"
                        />
                        <div className="min-w-0 flex-1">
                          <p className="font-headline text-body-md font-semibold text-light-on-surface truncate">
                            {product.name}
                          </p>
                          <p className="font-body text-body-sm text-light-on-surface-variant truncate">
                            {product.category}
                          </p>
                          <p className="font-body text-body-sm font-semibold text-light-primary tabular-nums mt-0.5">
                            {formatINR(product.price)}
                          </p>
                        </div>
                      </button>
                    ))}
                  </div>
                )}
              </div>
            </div>
          </div>
        )}

        {/* Mobile Navigation Drawer */}
        {mobileMenuOpen && !showBackOnMobile && (
          <nav
            aria-label="Mobile Navigation"
            className="md:hidden border-t border-light-outline-variant bg-light-surface px-4 py-4 flex flex-col gap-3"
          >
            <button
              type="button"
              onClick={() => {
                setMobileMenuOpen(false);
                navigate('home', { anchor: 'skincare' });
              }}
              className="text-left font-label text-label-lg uppercase tracking-wider text-light-on-surface hover:text-light-primary py-1.5"
            >
              Skincare
            </button>
            <button
              type="button"
              onClick={() => {
                setMobileMenuOpen(false);
                navigate('home', { anchor: 'makeup' });
              }}
              className="text-left font-label text-label-lg uppercase tracking-wider text-light-on-surface hover:text-light-primary py-1.5"
            >
              Makeup
            </button>
            <button
              type="button"
              onClick={() => {
                setMobileMenuOpen(false);
                navigate('home', { anchor: 'bestsellers' });
              }}
              className="text-left font-label text-label-lg uppercase tracking-wider text-light-on-surface hover:text-light-primary py-1.5"
            >
              Bestsellers
            </button>
            <button
              type="button"
              onClick={() => {
                setMobileMenuOpen(false);
                navigate('story');
              }}
              className="text-left font-label text-label-lg uppercase tracking-wider text-light-on-surface hover:text-light-primary py-1.5"
            >
              Our Story &amp; Concierge
            </button>
            <button
              type="button"
              onClick={() => {
                setMobileMenuOpen(false);
                navigate('account');
              }}
              className="text-left font-label text-label-lg uppercase tracking-wider text-light-on-surface hover:text-light-primary py-1.5"
            >
              {user ? `Zariya Privé (${user.name})` : 'Sign In / Join Privé'}
            </button>
          </nav>
        )}
      </header>
    </>
  );
};
