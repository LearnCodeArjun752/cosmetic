import React, { useState } from 'react';
import { Mail, MapPin, Phone } from 'lucide-react';
import { SiteFooter } from '../components/SiteFooter';
import { SiteHeader } from '../components/SiteHeader';
import { SmartImage } from '../components/SmartImage';
import { BOUTIQUES, IMAGES } from '../data/products';

export const HeritageConciergePage: React.FC = () => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [topic, setTopic] = useState('Shade Matching & Skincare Routine');
  const [message, setMessage] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    setName('');
    setEmail('');
    setMessage('');
  };

  return (
    <div className="min-h-screen flex flex-col bg-light-surface text-light-on-surface">
      <SiteHeader activeNav="story" showBackOnMobile />

      <main className="flex-1">
        {/* About Us Hero */}
        <section className="max-w-7xl mx-auto px-4 md:px-6 py-8 lg:py-16">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-5 flex flex-col gap-4">
              <span className="font-label text-label-md uppercase tracking-widest text-light-secondary">
                The House of Zariya
              </span>
              <h1 className="font-display text-display-lg-mobile lg:text-display-lg text-light-on-surface text-balance">
                Indian Botanicals, Global Couture.
              </h1>
              <p className="font-body text-body-lg text-light-on-surface-variant max-w-prose text-pretty">
                Founded in Mumbai in 2022, Zariya Beauty bridges centuries-old Indian apothecary rituals with Parisian formulation science—creating luminous skincare and velvet pigments calibrated for warm, olive, and deep complexions.
              </p>
            </div>
            <div className="lg:col-span-7 rounded-md overflow-hidden border border-light-outline-variant h-72 sm:h-96 bg-light-surface-container">
              <SmartImage
                src={IMAGES.aboutAtelier}
                alt="Zariya Beauty Botanical Atelier"
                fallbackLabel="Zariya Atelier"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </section>

        {/* Flagship Boutiques & Contact Concierge */}
        <section
          id="concierge"
          className="bg-light-surface-container-low border-t border-light-outline-variant py-8 lg:py-16 scroll-mt-20"
        >
          <div className="max-w-7xl mx-auto px-4 md:px-6 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* Left: Flagship Boutiques */}
            <div className="lg:col-span-5 flex flex-col gap-6">
              <div className="flex flex-col gap-1">
                <span className="font-label text-label-md uppercase tracking-widest text-light-secondary">
                  Visit Our Ateliers
                </span>
                <h2 className="font-headline text-display-md-mobile md:text-display-md text-light-on-surface">
                  Boutiques &amp; Concierge
                </h2>
              </div>

              {BOUTIQUES.map((boutique) => (
                <article
                  key={boutique.id}
                  className="bg-light-surface-container-lowest border border-light-outline-variant rounded-md p-6 flex flex-col gap-2"
                >
                  <header className="flex items-center gap-2">
                    <MapPin
                      className="w-5 h-5 text-light-primary shrink-0"
                      strokeWidth={1.6}
                      aria-hidden="true"
                    />
                    <h3 className="font-headline text-headline-sm text-light-on-surface">
                      {boutique.name}
                    </h3>
                  </header>
                  <p className="font-body text-body-md text-light-on-surface-variant">
                    {boutique.address}
                  </p>
                </article>
              ))}

              <div className="flex flex-col gap-2 font-body text-body-md text-light-on-surface-variant">
                <div className="flex items-center gap-2">
                  <Phone
                    className="w-4 h-4 text-light-secondary shrink-0"
                    strokeWidth={1.6}
                    aria-hidden="true"
                  />
                  <span className="tabular-nums">+91 22 4890 2100</span>
                </div>
                <div className="flex items-center gap-2">
                  <Mail
                    className="w-4 h-4 text-light-secondary shrink-0"
                    strokeWidth={1.6}
                    aria-hidden="true"
                  />
                  <span>concierge@zariyabeauty.in</span>
                </div>
              </div>
            </div>

            {/* Right: Contact Form */}
            <div className="lg:col-span-7 bg-light-surface-container-lowest border border-light-outline-variant rounded-md p-6 md:p-8 flex flex-col gap-6">
              <div>
                <h3 className="font-headline text-headline-md text-light-on-surface">
                  Book a Shade Consultation or Message Us
                </h3>
                <p className="font-body text-body-md text-light-on-surface-variant">
                  Our beauty advisors respond within 4 business hours.
                </p>
              </div>

              <form className="flex flex-col gap-4" onSubmit={handleSubmit}>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <label className="flex flex-col gap-1">
                    <span className="font-label text-label-md text-light-on-surface uppercase tracking-wider">
                      Your name
                    </span>
                    <input
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Priya Nair"
                      className="w-full px-4 py-2.5 rounded-sm border border-light-outline-variant bg-light-surface-container-lowest text-body-md text-light-on-surface focus:outline-none focus:border-light-primary focus:ring-1 focus:ring-light-primary"
                    />
                  </label>

                  <label className="flex flex-col gap-1">
                    <span className="font-label text-label-md text-light-on-surface uppercase tracking-wider">
                      Email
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
                        placeholder="priya@example.in"
                        inputMode="email"
                        className="w-full pl-10 pr-4 py-2.5 rounded-sm border border-light-outline-variant bg-light-surface-container-lowest text-body-md text-light-on-surface focus:outline-none focus:border-light-primary focus:ring-1 focus:ring-light-primary"
                      />
                    </div>
                  </label>
                </div>

                <label className="flex flex-col gap-1">
                  <span className="font-label text-label-md text-light-on-surface uppercase tracking-wider">
                    Inquiry Topic
                  </span>
                  <select
                    value={topic}
                    onChange={(e) => setTopic(e.target.value)}
                    className="w-full px-4 py-2.5 rounded-sm border border-light-outline-variant bg-light-surface-container-lowest text-body-md text-light-on-surface focus:outline-none focus:border-light-primary focus:ring-1 focus:ring-light-primary"
                  >
                    <option>Shade Matching &amp; Skincare Routine</option>
                    <option>Order &amp; Delivery Support</option>
                    <option>Bridal &amp; Atelier Appointments</option>
                    <option>Press &amp; Partnerships</option>
                  </select>
                </label>

                <label className="flex flex-col gap-1">
                  <span className="font-label text-label-md text-light-on-surface uppercase tracking-wider">
                    Message
                  </span>
                  <textarea
                    rows={4}
                    required
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Tell us about your skin tone, concerns, or order reference..."
                    className="w-full px-4 py-2.5 rounded-sm border border-light-outline-variant bg-light-surface-container-lowest text-body-md text-light-on-surface focus:outline-none focus:border-light-primary focus:ring-1 focus:ring-light-primary"
                  />
                </label>

                <button
                  type="submit"
                  className="self-start px-8 py-3.5 rounded-sm bg-light-primary text-light-on-primary uppercase tracking-wider transition-colors duration-200 hover:bg-light-primary-container font-label text-label-lg"
                >
                  Send Message
                </button>

                {submitted && (
                  <p
                    role="status"
                    className="p-4 rounded-sm bg-blush-pink text-light-primary font-body text-body-md"
                  >
                    Thank you. Our Mumbai concierge team has received your note and will reply shortly.
                  </p>
                )}
              </form>
            </div>
          </div>
        </section>
      </main>

      <SiteFooter compact />
    </div>
  );
};
