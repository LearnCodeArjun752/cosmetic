import React, { useMemo, useState } from 'react';
import {
  ArrowRight,
  BadgeCheck,
  Gift,
  Leaf,
  Star,
  Truck,
} from 'lucide-react';
import { SiteFooter } from '../components/SiteFooter';
import { SiteHeader } from '../components/SiteHeader';
import { SmartImage } from '../components/SmartImage';
import { useStore } from '../context/StoreContext';
import { IMAGES, PRODUCTS, Product, formatINR } from '../data/products';

type FilterValue = 'all' | 'bestseller' | 'trending';

export const HomePage: React.FC = () => {
  const { navigate, addToBag } = useStore();
  const [filter, setFilter] = useState<FilterValue>('all');
  const [justAddedId, setJustAddedId] = useState<string | null>(null);

  const visibleProducts = useMemo(() => {
    if (filter === 'all') return PRODUCTS;
    return PRODUCTS.filter((p) => p.filterGroup === filter);
  }, [filter]);

  const handleAdd = (product: Product) => {
    addToBag(product);
    setJustAddedId(product.id);
    window.setTimeout(() => {
      setJustAddedId((curr) => (curr === product.id ? null : curr));
    }, 1400);
  };

  const scrollToBestsellers = (nextFilter?: FilterValue) => {
    if (nextFilter) setFilter(nextFilter);
    const el = document.getElementById('bestsellers');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-light-surface text-light-on-surface">
      <SiteHeader />

      <main className="flex-1">
        {/* Hero Campaign Banner */}
        <section className="relative bg-light-surface-container-low overflow-hidden border-b border-light-outline-variant">
          <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 items-stretch">
            <div className="lg:col-span-5 px-4 md:px-8 py-8 lg:py-16 flex flex-col justify-center items-start gap-6 z-10">
              <span className="inline-flex items-center px-2 py-1 rounded-sm bg-blush-pink text-light-primary font-label text-label-sm uppercase tracking-widest">
                The Royal Saffron &amp; Rose Edit
              </span>
              <h1 className="font-display text-display-lg-mobile lg:text-display-lg text-light-on-surface text-balance">
                Luminous Skin, Crafted for Indian Radiance.
              </h1>
              <p className="font-body text-body-lg text-light-on-surface-variant max-w-prose text-pretty">
                High-potency Kashmiri saffron actives and velvet-matte rosewood pigments formulated for warm undertones and humid climates.
              </p>
              <div className="flex flex-wrap items-center gap-4 pt-1">
                <button
                  type="button"
                  onClick={() => scrollToBestsellers('all')}
                  className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-sm bg-light-primary text-light-on-primary uppercase tracking-wider transition-colors duration-200 hover:bg-light-primary-container whitespace-nowrap shrink-0"
                >
                  <span className="font-label text-label-lg">Shop Bestsellers</span>
                  <ArrowRight className="w-4 h-4" strokeWidth={1.75} aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={() => navigate('product', { productSlug: 'saffron-glow-elixir' })}
                  className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-sm border border-light-primary text-light-primary bg-light-surface-container-lowest uppercase tracking-wider transition-colors duration-200 hover:bg-blush-pink whitespace-nowrap shrink-0"
                >
                  <span className="font-label text-label-lg">Explore Elixir</span>
                </button>
              </div>
            </div>

            <div className="lg:col-span-7 relative h-72 sm:h-96 lg:h-[580px] w-full bg-light-surface-container">
              <SmartImage
                src={IMAGES.heroCampaign}
                alt="South Asian model with glowing skin and rose-gold luxury cosmetics by Zariya Beauty"
                fallbackLabel="Zariya Campaign"
                className="w-full h-full object-cover object-top"
              />
            </div>
          </div>
        </section>

        {/* Brand Trust Strip */}
        <section className="bg-light-surface-container border-b border-light-outline-variant py-4 px-4">
          <div className="max-w-7xl mx-auto grid grid-cols-2 lg:grid-cols-4 gap-4 text-center">
            <div className="flex items-center justify-center gap-2">
              <Leaf className="w-[18px] h-[18px] text-light-secondary shrink-0" strokeWidth={1.6} aria-hidden="true" />
              <span className="font-label text-label-md uppercase tracking-wider text-light-on-surface">
                100% Vegan &amp; Cruelty-Free
              </span>
            </div>
            <div className="flex items-center justify-center gap-2">
              <BadgeCheck className="w-[18px] h-[18px] text-light-secondary shrink-0" strokeWidth={1.6} aria-hidden="true" />
              <span className="font-label text-label-md uppercase tracking-wider text-light-on-surface">
                Dermatologically Tested
              </span>
            </div>
            <div className="flex items-center justify-center gap-2">
              <Truck className="w-[18px] h-[18px] text-light-secondary shrink-0" strokeWidth={1.6} aria-hidden="true" />
              <span className="font-label text-label-md uppercase tracking-wider text-light-on-surface">
                Express Delivery Across India
              </span>
            </div>
            <div className="flex items-center justify-center gap-2">
              <Gift className="w-[18px] h-[18px] text-light-secondary shrink-0" strokeWidth={1.6} aria-hidden="true" />
              <span className="font-label text-label-md uppercase tracking-wider text-light-on-surface">
                Signature Blush Gift Wrap
              </span>
            </div>
          </div>
        </section>

        {/* Skincare & Makeup Categories */}
        <section
          id="skincare"
          className="max-w-7xl mx-auto px-4 md:px-6 py-8 lg:py-16 scroll-mt-20"
        >
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
            <div className="flex flex-col gap-1">
              <span className="font-label text-label-md uppercase tracking-widest text-light-secondary">
                Curated Rituals
              </span>
              <h2 className="font-headline text-display-md-mobile md:text-display-md text-light-on-surface">
                Shop by Category
              </h2>
            </div>
            <p className="font-body text-body-md text-light-on-surface-variant max-w-md">
              Two pillars of modern Indian luxury: botanical-clinical skincare and high-pigment velvet couture makeup.
            </p>
          </div>

          <div id="makeup" className="grid grid-cols-1 md:grid-cols-2 gap-6 items-stretch scroll-mt-24">
            {/* Skincare Category Card */}
            <button
              type="button"
              onClick={() => navigate('product', { productSlug: 'saffron-glow-elixir' })}
              className="group text-left bg-light-surface-container-low border border-light-outline-variant rounded-md overflow-hidden flex flex-col h-full transition-colors duration-200 hover:border-rose-gold"
            >
              <div className="relative h-64 sm:h-80 w-full overflow-hidden bg-light-surface-container">
                <SmartImage
                  src={IMAGES.catSkincare}
                  alt="Zariya Botanical Skincare Collection with Saffron Serum and Rosewater Cream"
                  fallbackLabel="Luminous Skincare"
                  className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
                />
              </div>
              <div className="p-6 flex items-center justify-between gap-4 bg-light-surface-container-lowest flex-1 w-full">
                <div className="flex flex-col gap-1">
                  <h3 className="font-headline text-headline-md text-light-on-surface">
                    Luminous Skincare
                  </h3>
                  <p className="font-body text-body-md text-light-on-surface-variant">
                    Saffron serums, barrier creams &amp; Kannauj rose mists
                  </p>
                </div>
                <span className="inline-flex items-center justify-center w-10 h-10 rounded-full bg-blush-pink text-light-primary shrink-0 transition-transform duration-200 group-hover:translate-x-0.5">
                  <ArrowRight className="w-[18px] h-[18px]" strokeWidth={1.6} aria-hidden="true" />
                </span>
              </div>
            </button>

            {/* Makeup Category Card */}
            <button
              type="button"
              onClick={() => scrollToBestsellers('trending')}
              className="group text-left bg-light-surface-container-low border border-light-outline-variant rounded-md overflow-hidden flex flex-col h-full transition-colors duration-200 hover:border-rose-gold"
            >
              <div className="relative h-64 sm:h-80 w-full overflow-hidden bg-light-surface-container">
                <SmartImage
                  src={IMAGES.catMakeup}
                  alt="Zariya Couture Makeup Collection with Velvet Lipsticks and Rose-Gold Palette"
                  fallbackLabel="Couture Makeup"
                  className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
                />
              </div>
              <div className="p-6 flex items-center justify-between gap-4 bg-light-surface-container-lowest flex-1 w-full">
                <div className="flex flex-col gap-1">
                  <h3 className="font-headline text-headline-md text-light-on-surface">
                    Couture Makeup
                  </h3>
                  <p className="font-body text-body-md text-light-on-surface-variant">
                    Velvet lipsticks, silk liquid blushes &amp; rose-gold palettes
                  </p>
                </div>
                <span className="inline-flex items-center justify-center w-10 h-10 rounded-full bg-blush-pink text-light-primary shrink-0 transition-transform duration-200 group-hover:translate-x-0.5">
                  <ArrowRight className="w-[18px] h-[18px]" strokeWidth={1.6} aria-hidden="true" />
                </span>
              </div>
            </button>
          </div>
        </section>

        {/* Best Sellers & Trending Products */}
        <section
          id="bestsellers"
          className="bg-light-surface-container-low border-y border-light-outline-variant py-8 lg:py-16 scroll-mt-20"
        >
          <div className="max-w-7xl mx-auto px-4 md:px-6">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
              <div className="flex flex-col gap-1">
                <span className="font-label text-label-md uppercase tracking-widest text-light-secondary">
                  Most Coveted
                </span>
                <h2 className="font-headline text-display-md-mobile md:text-display-md text-light-on-surface">
                  Best Sellers &amp; Trending
                </h2>
              </div>

              {/* Category Filter Tabs */}
              <div
                role="tablist"
                aria-label="Filter featured products"
                className="inline-flex items-center gap-1 p-1 rounded-sm bg-light-surface-container border border-light-outline-variant self-start md:self-auto"
              >
                {(
                  [
                    { id: 'all', label: 'All Icons' },
                    { id: 'bestseller', label: 'Best Sellers' },
                    { id: 'trending', label: 'Trending Now' },
                  ] as const
                ).map((tab) => {
                  const active = filter === tab.id;
                  return (
                    <button
                      key={tab.id}
                      type="button"
                      role="tab"
                      aria-selected={active}
                      onClick={() => setFilter(tab.id)}
                      className={`px-4 py-2 rounded-sm font-label text-label-md uppercase tracking-wider transition-colors duration-200 whitespace-nowrap shrink-0 ${
                        active
                          ? 'bg-light-primary text-light-on-primary'
                          : 'text-light-on-surface-variant hover:text-light-primary'
                      }`}
                    >
                      {tab.label}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* 4-Column Product Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 items-stretch">
              {visibleProducts.map((product) => {
                const isAdded = justAddedId === product.id;
                return (
                  <article
                    key={product.id}
                    className="h-full bg-light-surface-container-lowest border border-light-outline-variant rounded-md overflow-hidden flex flex-col justify-between transition-colors duration-200 hover:border-rose-gold"
                  >
                    <div>
                      <button
                        type="button"
                        onClick={() => navigate('product', { productSlug: product.slug })}
                        className="block w-full relative aspect-[3/4] bg-light-surface-container overflow-hidden group text-left"
                        aria-label={`View ${product.fullName}`}
                      >
                        <SmartImage
                          src={product.image}
                          alt={product.fullName}
                          fallbackLabel={product.name}
                          className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
                        />
                        <span className="absolute top-3 left-3 inline-flex items-center px-2 py-1 rounded-sm bg-light-surface-variant text-light-primary uppercase tracking-wider font-label text-label-sm">
                          {product.badge}
                        </span>
                        {product.discountLabel && (
                          <span className="absolute top-3 right-3 inline-flex items-center px-2 py-1 rounded-sm bg-light-primary text-light-on-primary font-label text-label-sm uppercase tracking-wider">
                            {product.discountLabel}
                          </span>
                        )}
                      </button>

                      <header className="p-4 pb-0 flex flex-col gap-1">
                        <div className="flex items-center gap-1 text-light-secondary">
                          <Star
                            className="w-3.5 h-3.5 fill-light-secondary text-light-secondary"
                            aria-hidden="true"
                          />
                          <span className="font-body text-body-sm text-light-on-surface tabular-nums font-semibold">
                            {product.rating.toFixed(1)}
                          </span>
                          <span className="font-body text-body-sm text-light-on-surface-variant tabular-nums">
                            ({product.reviewCount})
                          </span>
                        </div>
                        <button
                          type="button"
                          onClick={() => navigate('product', { productSlug: product.slug })}
                          className="text-left hover:text-light-primary transition-colors"
                        >
                          <h3 className="font-headline text-headline-sm text-light-on-surface">
                            {product.name}
                          </h3>
                        </button>
                        <p className="font-body text-body-sm text-light-on-surface-variant">
                          {product.subtitle}
                        </p>
                      </header>
                    </div>

                    <div className="p-4 flex flex-col gap-4">
                      <div className="flex items-baseline gap-2 tabular-nums">
                        <span className="font-body text-title-md text-light-on-surface font-semibold">
                          {formatINR(product.price)}
                        </span>
                        {product.originalPrice && (
                          <span className="font-body text-body-sm text-light-on-surface-variant line-through">
                            {formatINR(product.originalPrice)}
                          </span>
                        )}
                      </div>
                      <footer>
                        <button
                          type="button"
                          onClick={() => handleAdd(product)}
                          className={`w-full py-2.5 px-4 rounded-sm uppercase tracking-wider transition-colors duration-200 font-label text-label-lg whitespace-nowrap ${
                            isAdded
                              ? 'bg-light-tertiary text-light-on-tertiary'
                              : 'bg-light-primary text-light-on-primary hover:bg-light-primary-container'
                          }`}
                        >
                          {isAdded ? 'Added to Bag' : 'Add to Bag'}
                        </button>
                      </footer>
                    </div>
                  </article>
                );
              })}
            </div>
          </div>
        </section>

        {/* Editorial Story Teaser */}
        <section className="max-w-7xl mx-auto px-4 md:px-6 py-8 lg:py-16">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-0 items-stretch bg-light-surface-container-low border border-light-outline-variant rounded-md overflow-hidden">
            <div className="lg:col-span-6 h-72 sm:h-96 lg:h-auto bg-light-surface-container">
              <SmartImage
                src={IMAGES.aboutAtelier}
                alt="Zariya Beauty Botanical Atelier with Kashmiri saffron and rose petals"
                fallbackLabel="Zariya Botanical Atelier"
                className="w-full h-full object-cover"
              />
            </div>
            <div className="lg:col-span-6 p-6 md:p-8 flex flex-col justify-center items-start gap-4">
              <span className="font-label text-label-md uppercase tracking-widest text-light-secondary">
                Indian Botanical Heritage
              </span>
              <h2 className="font-headline text-display-md-mobile md:text-display-md text-light-on-surface text-balance">
                Born in Mumbai, Formulated with Precision.
              </h2>
              <p className="font-body text-body-lg text-light-on-surface-variant max-w-prose text-pretty">
                Every Zariya formula marries single-origin Kashmiri saffron, Kannauj Damascus rose, and clinical peptides to deliver unmistakable luminosity across every Indian skin tone.
              </p>
              <button
                type="button"
                onClick={() => navigate('story')}
                className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-sm border border-light-primary text-light-primary bg-light-surface-container-lowest uppercase tracking-wider transition-colors duration-200 hover:bg-blush-pink font-label text-label-lg whitespace-nowrap"
              >
                Read Our Story
              </button>
            </div>
          </div>
        </section>
      </main>

      <SiteFooter />
    </div>
  );
};
