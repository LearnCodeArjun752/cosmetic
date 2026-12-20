import React, { useState } from 'react';
import {
  ArrowLeft,
  CheckCircle2,
  Lock,
  Minus,
  Plus,
  ShoppingBag,
  Trash2,
} from 'lucide-react';
import { SmartImage } from '../components/SmartImage';
import { OrderRecord, useStore } from '../context/StoreContext';
import { formatINR } from '../data/products';

type PaymentMethod = 'UPI / QR' | 'Credit / Debit Card' | 'Cash on Delivery';

export const BagCheckoutPage: React.FC = () => {
  const {
    navigate,
    bag,
    bagCount,
    updateBagQuantity,
    removeFromBag,
    promoCode,
    applyPromoCode,
    removePromoCode,
    subtotal,
    discount,
    total,
    placeOrder,
    getProductById,
  } = useStore();

  const [fullName, setFullName] = useState('Ananya Sharma');
  const [mobile, setMobile] = useState('+91 98204 55120');
  const [address, setAddress] = useState('14B, Pali Hill Residences, Bandra West');
  const [city, setCity] = useState('Mumbai, Maharashtra');
  const [pinCode, setPinCode] = useState('400050');
  const [paymentMethod, setPaymentMethod] = useState<PaymentMethod>('UPI / QR');
  const [promoInput, setPromoInput] = useState(promoCode ?? 'ZARIYA10');
  const [promoFeedback, setPromoFeedback] = useState<{
    type: 'success' | 'error';
    message: string;
  } | null>(
    promoCode
      ? {
          type: 'success',
          message: `Code ${promoCode} applied (${promoCode === 'PRIVE15' ? '15%' : '10%'} Privé welcome savings)`,
        }
      : null
  );
  const [formError, setFormError] = useState<string | null>(null);
  const [confirmedOrder, setConfirmedOrder] = useState<OrderRecord | null>(null);

  const handleApplyPromo = (e: React.FormEvent) => {
    e.preventDefault();
    const res = applyPromoCode(promoInput);
    setPromoFeedback({
      type: res.success ? 'success' : 'error',
      message: res.message,
    });
  };

  const handleCompleteOrder = () => {
    if (bag.length === 0) return;
    if (!fullName.trim() || !mobile.trim() || !address.trim() || !city.trim() || !pinCode.trim()) {
      setFormError('Please complete all delivery details before placing your order.');
      return;
    }
    setFormError(null);
    const record = placeOrder(paymentMethod, city.trim());
    setConfirmedOrder(record);
  };

  return (
    <div className="min-h-screen flex flex-col bg-light-surface text-light-on-surface">
      {/* Focused Checkout Header */}
      <header className="bg-light-surface border-b border-light-outline-variant">
        <div className="max-w-7xl mx-auto px-4 md:px-6 h-16 md:h-20 flex items-center justify-between gap-4">
          <button
            type="button"
            onClick={() => navigate('home')}
            className="inline-flex items-center gap-1.5 font-label text-label-md uppercase tracking-wider text-light-on-surface hover:text-light-primary transition-colors whitespace-nowrap shrink-0"
          >
            <ArrowLeft className="w-4 h-4" strokeWidth={1.6} aria-hidden="true" />
            <span>Continue Shopping</span>
          </button>

          <button
            type="button"
            onClick={() => navigate('home')}
            className="flex flex-col items-center shrink-0"
            aria-label="Zariya Beauty home"
          >
            <span className="font-display text-headline-md tracking-widest text-light-primary uppercase">
              ZARIYA
            </span>
          </button>

          <div className="inline-flex items-center gap-1.5 text-light-on-surface-variant font-label text-label-sm uppercase tracking-wider shrink-0">
            <Lock className="w-4 h-4 text-light-secondary" strokeWidth={1.6} aria-hidden="true" />
            <span className="hidden sm:inline whitespace-nowrap">
              256-Bit Encrypted Checkout
            </span>
          </div>
        </div>
      </header>

      <main className="flex-1 max-w-7xl w-full mx-auto px-4 md:px-6 py-8">
        <div className="mb-8">
          <span className="font-label text-label-md uppercase tracking-widest text-light-secondary">
            Your Selection
          </span>
          <h1 className="font-display text-display-md-mobile md:text-display-md text-light-on-surface">
            Shopping Bag &amp; Checkout
          </h1>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left Column: Bag Items + Shipping & Payment */}
          <div className="lg:col-span-7 flex flex-col gap-8">
            {/* Shopping Bag Items */}
            <section className="bg-light-surface-container-lowest border border-light-outline-variant rounded-md p-6 flex flex-col gap-6">
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-light-outline-variant pb-4">
                <h2 className="font-headline text-headline-sm text-light-on-surface">
                  Items in Bag ({bagCount})
                </h2>
                <span className="font-label text-label-sm uppercase tracking-wider text-light-secondary">
                  Complimentary Gift Wrap Included
                </span>
              </div>

              {bag.length === 0 ? (
                <div className="py-10 flex flex-col items-center justify-center text-center gap-4">
                  <ShoppingBag
                    className="w-10 h-10 text-light-outline"
                    strokeWidth={1.3}
                    aria-hidden="true"
                  />
                  <div className="flex flex-col gap-1">
                    <p className="font-headline text-headline-sm text-light-on-surface">
                      {confirmedOrder
                        ? `Order #${confirmedOrder.id} is confirmed`
                        : 'Your shopping bag is currently empty'}
                    </p>
                    <p className="font-body text-body-md text-light-on-surface-variant">
                      {confirmedOrder
                        ? `Thank you for shopping with Zariya Beauty. Your parcel will ship to ${confirmedOrder.shippingCity}.`
                        : 'Explore our Kashmiri saffron elixirs and couture matte lipsticks.'}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => navigate('home', { anchor: 'bestsellers' })}
                    className="px-6 py-3 rounded-sm bg-light-primary text-light-on-primary font-label text-label-lg uppercase tracking-wider hover:bg-light-primary-container transition-colors"
                  >
                    Explore Collection
                  </button>
                </div>
              ) : (
                <div className="flex flex-col divide-y divide-light-outline-variant">
                  {bag.map((item, idx) => {
                    const product = getProductById(item.productId);
                    if (!product) return null;
                    return (
                      <div
                        key={`${item.productId}-${item.variantId}`}
                        className={`flex flex-col sm:flex-row gap-4 ${
                          idx === 0 ? 'pb-4' : idx === bag.length - 1 ? 'pt-4' : 'py-4'
                        }`}
                      >
                        <button
                          type="button"
                          onClick={() => navigate('product', { productSlug: product.slug })}
                          className="shrink-0 w-24 h-32 rounded-sm overflow-hidden bg-light-surface-container"
                          aria-label={`View ${product.fullName}`}
                        >
                          <SmartImage
                            src={product.image}
                            alt={product.fullName}
                            fallbackLabel={product.name}
                            className="w-full h-full object-cover"
                          />
                        </button>

                        <div className="flex-1 flex flex-col justify-between gap-2">
                          <div className="flex items-start justify-between gap-4">
                            <div>
                              <button
                                type="button"
                                onClick={() =>
                                  navigate('product', { productSlug: product.slug })
                                }
                                className="text-left hover:text-light-primary transition-colors"
                              >
                                <h3 className="font-headline text-title-lg text-light-on-surface">
                                  {product.fullName}
                                </h3>
                              </button>
                              <p className="font-body text-body-sm text-light-on-surface-variant">
                                {item.variantLabel}
                              </p>
                            </div>
                            <span className="font-body text-title-md font-semibold text-light-on-surface tabular-nums shrink-0">
                              {formatINR(item.unitPrice * item.quantity)}
                            </span>
                          </div>

                          <div className="flex items-center justify-between">
                            <div className="inline-flex items-center border border-light-outline-variant rounded-sm px-1 h-9 gap-2">
                              <button
                                type="button"
                                onClick={() =>
                                  updateBagQuantity(item.productId, item.variantId, -1)
                                }
                                aria-label={`Decrease quantity of ${product.fullName}`}
                                className="w-7 h-7 inline-flex items-center justify-center text-light-on-surface hover:text-light-primary"
                              >
                                <Minus className="w-3.5 h-3.5" strokeWidth={1.75} aria-hidden="true" />
                              </button>
                              <span className="font-body text-body-md font-semibold tabular-nums min-w-[1.25rem] text-center">
                                {item.quantity}
                              </span>
                              <button
                                type="button"
                                onClick={() =>
                                  updateBagQuantity(item.productId, item.variantId, 1)
                                }
                                aria-label={`Increase quantity of ${product.fullName}`}
                                className="w-7 h-7 inline-flex items-center justify-center text-light-on-surface hover:text-light-primary"
                              >
                                <Plus className="w-3.5 h-3.5" strokeWidth={1.75} aria-hidden="true" />
                              </button>
                            </div>

                            <button
                              type="button"
                              onClick={() => removeFromBag(item.productId, item.variantId)}
                              className="inline-flex items-center gap-1 font-label text-label-sm uppercase tracking-wider text-light-on-surface-variant hover:text-light-error transition-colors"
                            >
                              <Trash2 className="w-3.5 h-3.5" strokeWidth={1.6} aria-hidden="true" />
                              <span>Remove</span>
                            </button>
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}
            </section>

            {/* Shipping & Payment Form */}
            <section className="bg-light-surface-container-lowest border border-light-outline-variant rounded-md p-6 flex flex-col gap-6">
              <h2 className="font-headline text-headline-sm text-light-on-surface">
                Delivery &amp; Payment Details
              </h2>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <label className="flex flex-col gap-1">
                  <span className="font-label text-label-md text-light-on-surface uppercase tracking-wider">
                    Full name
                  </span>
                  <input
                    type="text"
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    className="w-full px-4 py-2.5 rounded-sm border border-light-outline-variant bg-light-surface-container-lowest text-body-md text-light-on-surface focus:outline-none focus:border-light-primary focus:ring-1 focus:ring-light-primary"
                  />
                </label>

                <label className="flex flex-col gap-1">
                  <span className="font-label text-label-md text-light-on-surface uppercase tracking-wider">
                    Mobile number
                  </span>
                  <input
                    type="tel"
                    value={mobile}
                    onChange={(e) => setMobile(e.target.value)}
                    className="w-full px-4 py-2.5 rounded-sm border border-light-outline-variant bg-light-surface-container-lowest text-body-md text-light-on-surface tabular-nums focus:outline-none focus:border-light-primary focus:ring-1 focus:ring-light-primary"
                  />
                </label>

                <label className="sm:col-span-2 flex flex-col gap-1">
                  <span className="font-label text-label-md text-light-on-surface uppercase tracking-wider">
                    Street address &amp; landmark
                  </span>
                  <input
                    type="text"
                    value={address}
                    onChange={(e) => setAddress(e.target.value)}
                    className="w-full px-4 py-2.5 rounded-sm border border-light-outline-variant bg-light-surface-container-lowest text-body-md text-light-on-surface focus:outline-none focus:border-light-primary focus:ring-1 focus:ring-light-primary"
                  />
                </label>

                <label className="flex flex-col gap-1">
                  <span className="font-label text-label-md text-light-on-surface uppercase tracking-wider">
                    City
                  </span>
                  <input
                    type="text"
                    value={city}
                    onChange={(e) => setCity(e.target.value)}
                    className="w-full px-4 py-2.5 rounded-sm border border-light-outline-variant bg-light-surface-container-lowest text-body-md text-light-on-surface focus:outline-none focus:border-light-primary focus:ring-1 focus:ring-light-primary"
                  />
                </label>

                <label className="flex flex-col gap-1">
                  <span className="font-label text-label-md text-light-on-surface uppercase tracking-wider">
                    PIN Code
                  </span>
                  <input
                    type="text"
                    inputMode="numeric"
                    value={pinCode}
                    onChange={(e) => setPinCode(e.target.value)}
                    className="w-full px-4 py-2.5 rounded-sm border border-light-outline-variant bg-light-surface-container-lowest text-body-md text-light-on-surface tabular-nums focus:outline-none focus:border-light-primary focus:ring-1 focus:ring-light-primary"
                  />
                </label>
              </div>

              {/* Payment Method Selector */}
              <div className="flex flex-col gap-2 pt-2 border-t border-light-outline-variant">
                <span className="font-label text-label-md uppercase tracking-wider text-light-on-surface">
                  Payment Method
                </span>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                  {(['UPI / QR', 'Credit / Debit Card', 'Cash on Delivery'] as const).map(
                    (method) => {
                      const active = paymentMethod === method;
                      return (
                        <button
                          key={method}
                          type="button"
                          onClick={() => setPaymentMethod(method)}
                          aria-pressed={active}
                          className={`px-4 py-3 rounded-sm font-label text-label-md uppercase tracking-wider transition-colors whitespace-nowrap ${
                            active
                              ? 'border-2 border-light-primary bg-blush-pink text-light-primary'
                              : 'border border-light-outline-variant bg-light-surface-container-lowest text-light-on-surface hover:border-rose-gold'
                          }`}
                        >
                          {method}
                        </button>
                      );
                    }
                  )}
                </div>
              </div>

              {formError && (
                <p className="font-body text-body-sm text-light-error" role="alert">
                  {formError}
                </p>
              )}
            </section>
          </div>

          {/* Right Column: Sticky Order Summary */}
          <aside className="lg:col-span-5 bg-light-surface-container-low border border-light-outline-variant rounded-md p-6 flex flex-col gap-6 lg:sticky lg:top-8">
            <h2 className="font-headline text-headline-sm text-light-on-surface">
              Order Summary
            </h2>

            {/* Promo Code */}
            <form className="flex gap-2" onSubmit={handleApplyPromo}>
              <input
                type="text"
                value={promoInput}
                onChange={(e) => setPromoInput(e.target.value)}
                aria-label="Promo code"
                placeholder="Enter promo code"
                className="flex-1 min-w-0 px-4 py-2.5 rounded-sm border border-light-outline-variant bg-light-surface-container-lowest font-mono text-mono-md text-light-on-surface uppercase focus:outline-none focus:border-light-primary"
              />
              <button
                type="submit"
                className="px-4 py-2.5 rounded-sm border border-light-primary text-light-primary font-label text-label-md uppercase tracking-wider hover:bg-blush-pink transition-colors whitespace-nowrap shrink-0"
              >
                Apply
              </button>
            </form>

            {promoFeedback && (
              <div className="flex items-start justify-between gap-2">
                <p
                  className={`font-body text-body-sm flex items-center gap-1.5 ${
                    promoFeedback.type === 'success'
                      ? 'text-light-tertiary'
                      : 'text-light-error'
                  }`}
                >
                  {promoFeedback.type === 'success' && (
                    <CheckCircle2 className="w-4 h-4 shrink-0" strokeWidth={1.75} aria-hidden="true" />
                  )}
                  <span>{promoFeedback.message}</span>
                </p>
                {promoCode && promoFeedback.type === 'success' && (
                  <button
                    type="button"
                    onClick={() => {
                      removePromoCode();
                      setPromoInput('');
                      setPromoFeedback(null);
                    }}
                    className="font-label text-label-sm uppercase tracking-wider text-light-on-surface-variant hover:text-light-error shrink-0"
                  >
                    Remove
                  </button>
                )}
              </div>
            )}

            {/* Totals */}
            <div className="flex flex-col gap-2 pt-4 border-t border-light-outline-variant font-body text-body-md tabular-nums">
              <div className="flex justify-between">
                <span className="text-light-on-surface-variant">Subtotal</span>
                <span className="text-light-on-surface font-semibold">
                  {formatINR(subtotal)}
                </span>
              </div>
              {discount > 0 && promoCode && (
                <div className="flex justify-between">
                  <span className="text-light-on-surface-variant">
                    Privé Savings ({promoCode})
                  </span>
                  <span className="text-light-tertiary font-semibold">
                    -{formatINR(discount)}
                  </span>
                </div>
              )}
              <div className="flex justify-between">
                <span className="text-light-on-surface-variant">
                  Express Shipping &amp; Gift Wrap
                </span>
                <span className="text-light-on-surface font-semibold">Complimentary</span>
              </div>
              {subtotal >= 3500 && (
                <div className="flex justify-between">
                  <span className="text-light-on-surface-variant">
                    Kashmiri Saffron Mini Elixir
                  </span>
                  <span className="text-light-tertiary font-semibold">Included Free</span>
                </div>
              )}
              <div className="flex justify-between pt-4 border-t border-light-outline-variant font-headline text-headline-sm text-light-on-surface">
                <span>Total (Incl. GST)</span>
                <span>{formatINR(total)}</span>
              </div>
            </div>

            <button
              type="button"
              onClick={handleCompleteOrder}
              disabled={bag.length === 0}
              className="w-full py-3.5 px-6 rounded-sm bg-light-primary text-light-on-primary uppercase tracking-wider transition-colors duration-200 hover:bg-light-primary-container font-label text-label-lg disabled:opacity-50 disabled:cursor-not-allowed tabular-nums"
            >
              {bag.length === 0 ? 'Bag is Empty' : `Complete Order ${formatINR(total)}`}
            </button>

            {confirmedOrder && (
              <div
                role="status"
                className="p-4 rounded-sm bg-blush-pink text-light-primary font-body text-body-md text-center"
              >
                Order #{confirmedOrder.id} confirmed. Dispatch details sent to your WhatsApp &amp; email.
              </div>
            )}

            <div className="flex items-center justify-center gap-4 text-light-on-surface-variant font-body text-body-sm">
              <span>UPI</span>
              <span aria-hidden="true">•</span>
              <span>Visa / Mastercard</span>
              <span aria-hidden="true">•</span>
              <span>RuPay</span>
            </div>
          </aside>
        </div>
      </main>
    </div>
  );
};
