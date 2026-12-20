import React, { useEffect, useState } from 'react';
import { Heart, Minus, Plus, ShoppingBag, Star } from 'lucide-react';
import { SiteFooter } from '../components/SiteFooter';
import { SiteHeader } from '../components/SiteHeader';
import { SmartImage } from '../components/SmartImage';
import { useStore } from '../context/StoreContext';
import { formatINR } from '../data/products';

type DetailTab = 'benefits' | 'ingredients' | 'ritual';

export const ProductDetailPage: React.FC = () => {
  const {
    activeProductSlug,
    getProductBySlug,
    navigate,
    addToBag,
    wishlist,
    toggleWishlist,
  } = useStore();

  const product = getProductBySlug(activeProductSlug);
  const [activeImageIdx, setActiveImageIdx] = useState(0);
  const [selectedVariantId, setSelectedVariantId] = useState(product.variants[0].id);
  const [quantity, setQuantity] = useState(1);
  const [activeTab, setActiveTab] = useState<DetailTab>('benefits');
  const [addedFeedback, setAddedFeedback] = useState(false);

  useEffect(() => {
    setActiveImageIdx(0);
    setSelectedVariantId(product.variants[0].id);
    setQuantity(1);
    setActiveTab('benefits');
    setAddedFeedback(false);
  }, [product.id]);

  const selectedVariant =
    product.variants.find((v) => v.id === selectedVariantId) ?? product.variants[0];
  const isWishlisted = wishlist.includes(product.id);
  const savings =
    selectedVariant.originalPrice && selectedVariant.originalPrice > selectedVariant.price
      ? selectedVariant.originalPrice - selectedVariant.price
      : 0;

  const handleAddToBag = () => {
    addToBag(product, selectedVariant.id, quantity);
    setAddedFeedback(true);
    window.setTimeout(() => setAddedFeedback(false), 1400);
  };

  return (
    <div className="min-h-screen flex flex-col bg-light-surface text-light-on-surface">
      <SiteHeader
        activeNav={product.category === 'Skincare' ? 'skincare' : 'makeup'}
        showBackOnMobile
      />

      <main className="flex-1 max-w-7xl w-full mx-auto px-4 md:px-6 py-6 md:py-8">
        {/* Breadcrumb */}
        <nav
          aria-label="Breadcrumb"
          className="flex items-center gap-2 mb-6 font-body text-body-sm text-light-on-surface-variant"
        >
          <button
            type="button"
            onClick={() => navigate('home')}
            className="hover:text-light-primary transition-colors"
          >
            Home
          </button>
          <span aria-hidden="true">/</span>
          <button
            type="button"
            onClick={() =>
              navigate('home', {
                anchor: product.category === 'Skincare' ? 'skincare' : 'makeup',
              })
            }
            className="hover:text-light-primary transition-colors"
          >
            {product.category}
          </button>
          <span aria-hidden="true">/</span>
          <span className="text-light-on-surface font-semibold">{product.name}</span>
        </nav>

        {/* Product Hero Split */}
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start pb-8 border-b border-light-outline-variant">
          {/* Product Gallery */}
          <div className="lg:col-span-6 flex flex-col gap-4">
            <div className="aspect-[3/4] rounded-md overflow-hidden bg-light-surface-container border border-light-outline-variant">
              <SmartImage
                src={product.gallery[activeImageIdx]?.src || product.image}
                alt={product.gallery[activeImageIdx]?.alt || product.fullName}
                fallbackLabel={product.name}
                className="w-full h-full object-cover"
              />
            </div>

            <div className="grid grid-cols-3 gap-4">
              {product.gallery.map((thumb, idx) => {
                const isActive = idx === activeImageIdx;
                return (
                  <button
                    key={thumb.alt}
                    type="button"
                    onClick={() => setActiveImageIdx(idx)}
                    aria-label={`View image ${idx + 1}: ${thumb.alt}`}
                    aria-pressed={isActive}
                    className={`aspect-[4/3] rounded-sm overflow-hidden bg-light-surface-container transition-colors ${
                      isActive
                        ? 'border-2 border-light-primary'
                        : 'border border-light-outline-variant hover:border-rose-gold'
                    }`}
                  >
                    <SmartImage
                      src={thumb.src}
                      alt={thumb.alt}
                      fallbackLabel={product.name}
                      className="w-full h-full object-cover"
                    />
                  </button>
                );
              })}
            </div>
          </div>

          {/* Product Purchase Panel */}
          <div className="lg:col-span-6 flex flex-col gap-6 lg:sticky lg:top-28">
            <div className="flex flex-col gap-1">
              <div className="flex items-center justify-between gap-4">
                <span className="inline-flex items-center px-2 py-1 rounded-sm bg-light-surface-variant text-light-primary uppercase tracking-wider font-label text-label-sm">
                  {product.discountLabel
                    ? `${product.badge} • ${product.discountLabel}`
                    : product.badge}
                </span>
                <span className="font-mono text-mono-md text-light-on-surface-variant">
                  SKU: {product.sku}
                </span>
              </div>

              <h1 className="font-display text-display-md-mobile md:text-display-md text-light-on-surface mt-2">
                {product.fullName}
              </h1>
              <p className="font-body text-body-lg text-light-on-surface-variant">
                {product.pdpSubtitle}
              </p>
            </div>

            {/* Rating Summary */}
            <a href="#reviews" className="inline-flex items-center gap-2 self-start group">
              <div className="flex items-center gap-0.5 text-light-secondary">
                {[1, 2, 3, 4, 5].map((n) => (
                  <Star
                    key={n}
                    className="w-4 h-4 fill-light-secondary text-light-secondary"
                    aria-hidden="true"
                  />
                ))}
              </div>
              <span className="font-body text-body-md font-semibold text-light-on-surface tabular-nums">
                {product.rating.toFixed(1)}
              </span>
              <span className="font-body text-body-md text-light-on-surface-variant underline group-hover:text-light-primary transition-colors">
                ({product.reviewCount} Verified Reviews)
              </span>
            </a>

            {/* Price */}
            <div className="flex items-baseline gap-4 tabular-nums">
              <span className="font-headline text-headline-lg text-light-on-surface">
                {formatINR(selectedVariant.price)}
              </span>
              {selectedVariant.originalPrice && (
                <span className="font-body text-body-lg text-light-on-surface-variant line-through">
                  {formatINR(selectedVariant.originalPrice)}
                </span>
              )}
              {savings > 0 && (
                <span className="font-label text-label-md uppercase tracking-wider text-light-primary">
                  Save {formatINR(savings)}
                </span>
              )}
            </div>

            <p className="font-body text-body-md text-light-on-surface-variant max-w-prose text-pretty">
              {product.description}
            </p>

            {/* Size / Shade Selector */}
            <div className="flex flex-col gap-2">
              <span className="font-label text-label-md uppercase tracking-wider text-light-on-surface">
                {product.category === 'Skincare' ? 'Select Size' : 'Select Shade / Edition'}
              </span>
              <div className="flex flex-wrap gap-2">
                {product.variants.map((variant) => {
                  const active = variant.id === selectedVariant.id;
                  return (
                    <button
                      key={variant.id}
                      type="button"
                      onClick={() => setSelectedVariantId(variant.id)}
                      aria-pressed={active}
                      className={`px-4 py-2.5 rounded-sm font-label text-label-md uppercase tracking-wider transition-colors whitespace-nowrap ${
                        active
                          ? 'border-2 border-light-primary bg-blush-pink text-light-primary'
                          : 'border border-light-outline-variant bg-light-surface-container-lowest text-light-on-surface hover:border-rose-gold'
                      }`}
                    >
                      {variant.label}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Quantity & Add to Bag */}
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 pt-1">
              <div className="inline-flex items-center justify-between border border-light-outline-variant rounded-sm bg-light-surface-container-lowest px-2 h-12 sm:w-36 shrink-0">
                <button
                  type="button"
                  onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                  aria-label="Decrease quantity"
                  className="w-8 h-8 inline-flex items-center justify-center text-light-on-surface hover:text-light-primary transition-colors"
                >
                  <Minus className="w-4 h-4" strokeWidth={1.75} aria-hidden="true" />
                </button>
                <span className="font-body text-title-md font-semibold tabular-nums">
                  {quantity}
                </span>
                <button
                  type="button"
                  onClick={() => setQuantity((q) => q + 1)}
                  aria-label="Increase quantity"
                  className="w-8 h-8 inline-flex items-center justify-center text-light-on-surface hover:text-light-primary transition-colors"
                >
                  <Plus className="w-4 h-4" strokeWidth={1.75} aria-hidden="true" />
                </button>
              </div>

              <button
                type="button"
                onClick={handleAddToBag}
                className={`flex-1 h-12 inline-flex items-center justify-center gap-2 px-6 rounded-sm uppercase tracking-wider transition-colors duration-200 whitespace-nowrap ${
                  addedFeedback
                    ? 'bg-light-tertiary text-light-on-tertiary'
                    : 'bg-light-primary text-light-on-primary hover:bg-light-primary-container'
                }`}
              >
                <ShoppingBag className="w-4 h-4" strokeWidth={1.75} aria-hidden="true" />
                <span className="font-label text-label-lg tabular-nums">
                  {addedFeedback
                    ? 'Added to Bag'
                    : `Add to Bag — ${formatINR(selectedVariant.price * quantity)}`}
                </span>
              </button>

              <button
                type="button"
                onClick={() => toggleWishlist(product.id)}
                aria-label={isWishlisted ? 'Remove from wishlist' : 'Add to wishlist'}
                aria-pressed={isWishlisted}
                className={`h-12 w-12 shrink-0 inline-flex items-center justify-center rounded-sm border transition-colors ${
                  isWishlisted
                    ? 'border-light-primary bg-blush-pink text-light-primary'
                    : 'border-light-outline-variant bg-light-surface-container-lowest text-light-on-surface hover:bg-blush-pink hover:text-light-primary'
                }`}
              >
                <Heart
                  className={`w-[18px] h-[18px] ${isWishlisted ? 'fill-light-primary' : ''}`}
                  strokeWidth={1.6}
                  aria-hidden="true"
                />
              </button>
            </div>

            {/* Formulation Details Tabs */}
            <div className="pt-4 border-t border-light-outline-variant">
              <div
                role="tablist"
                aria-label="Formulation details"
                className="flex gap-6 border-b border-light-outline-variant mb-4 overflow-x-auto"
              >
                {(
                  [
                    { id: 'benefits', label: 'Clinical Results' },
                    { id: 'ingredients', label: 'Key Actives' },
                    { id: 'ritual', label: 'How to Apply' },
                  ] as const
                ).map((tab) => {
                  const active = activeTab === tab.id;
                  return (
                    <button
                      key={tab.id}
                      type="button"
                      role="tab"
                      aria-selected={active}
                      onClick={() => setActiveTab(tab.id)}
                      className={`pb-2 border-b-2 font-label text-label-md uppercase tracking-wider whitespace-nowrap shrink-0 transition-colors ${
                        active
                          ? 'border-light-primary text-light-primary'
                          : 'border-transparent text-light-on-surface-variant hover:text-light-primary'
                      }`}
                    >
                      {tab.label}
                    </button>
                  );
                })}
              </div>

              <p className="font-body text-body-md text-light-on-surface-variant leading-relaxed">
                {activeTab === 'benefits' && product.clinicalResults}
                {activeTab === 'ingredients' && product.keyActives}
                {activeTab === 'ritual' && product.howToApply}
              </p>
            </div>
          </div>
        </section>

        {/* Customer Reviews & Ratings */}
        <section id="reviews" className="py-8 lg:py-16 scroll-mt-24">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* Rating Breakdown */}
            <div className="lg:col-span-4 bg-light-surface-container-low border border-light-outline-variant rounded-md p-6 flex flex-col gap-4">
              <span className="font-label text-label-md uppercase tracking-widest text-light-secondary">
                Verified Voices
              </span>
              <div className="flex items-center gap-4">
                <span className="font-display text-display-md text-light-on-surface tabular-nums">
                  {product.rating.toFixed(1)}
                </span>
                <div className="flex flex-col">
                  <div className="flex items-center gap-0.5 text-light-secondary">
                    {[1, 2, 3, 4, 5].map((n) => (
                      <Star
                        key={n}
                        className="w-4 h-4 fill-light-secondary text-light-secondary"
                        aria-hidden="true"
                      />
                    ))}
                  </div>
                  <span className="font-body text-body-sm text-light-on-surface-variant tabular-nums">
                    Based on {product.reviewCount} reviews
                  </span>
                </div>
              </div>

              <div className="flex flex-col gap-2 pt-2">
                {product.ratingBreakdown.map((row) => (
                  <div
                    key={row.stars}
                    className="flex items-center gap-2 text-body-sm tabular-nums"
                  >
                    <span className="w-10">{row.stars} star</span>
                    <div className="flex-1 h-2 rounded-full bg-light-surface-container-highest overflow-hidden">
                      <div
                        className={`h-full ${
                          row.stars === 5 ? 'bg-light-primary' : 'bg-rose-gold'
                        }`}
                        style={{ width: `${row.percent}%` }}
                      />
                    </div>
                    <span className="w-8 text-right text-light-on-surface-variant">
                      {row.percent}%
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* Review Cards */}
            <div className="lg:col-span-8 grid grid-cols-1 md:grid-cols-2 gap-6">
              {product.reviews.map((review) => (
                <article
                  key={review.id}
                  className="bg-light-surface-container-lowest border border-light-outline-variant rounded-md p-6 flex flex-col gap-4"
                >
                  <header className="flex items-start justify-between gap-2">
                    <div className="flex flex-col gap-1">
                      <h3 className="font-title text-title-lg text-light-on-surface">
                        {review.author}
                      </h3>
                      <p className="font-body text-body-sm text-light-on-surface-variant">
                        Verified Buyer • {review.location}
                      </p>
                    </div>
                    <div className="flex items-center gap-0.5 text-light-secondary shrink-0">
                      {Array.from({ length: review.rating }).map((_, idx) => (
                        <Star
                          key={idx}
                          className="w-3.5 h-3.5 fill-light-secondary text-light-secondary"
                          aria-hidden="true"
                        />
                      ))}
                    </div>
                  </header>
                  <p className="font-body text-body-md text-light-on-surface-variant text-pretty">
                    &ldquo;{review.quote}&rdquo;
                  </p>
                </article>
              ))}
            </div>
          </div>
        </section>
      </main>

      <SiteFooter compact />
    </div>
  );
};
