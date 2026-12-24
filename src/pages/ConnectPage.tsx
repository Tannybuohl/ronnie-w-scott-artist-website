import { useEffect, useRef, useState, type FormEvent } from 'react';
import { ArrowUpRight, Check, Mail, Minus, Plus, ShoppingBag, Trash2 } from 'lucide-react';
import {
  ARTIST_INFO,
  FEATURED_EP,
  SINGLES_CATALOG,
  STREAMING_CHANNELS,
  type ShopItem,
} from '../data/artistData';
import { PlatformIcon } from '../components/PlatformIcon';
import { useGsapReveal } from '../hooks/useGsapReveal';

interface CartEntry {
  item: ShopItem;
  quantity: number;
}

const CART_STORAGE_KEY = 'ronnie-w-scott-cart-v1';
// Carts saved before the Hometown/MS merge used these two ids.
const LEGACY_CART_IDS: Record<string, string> = {
  'single-hometown': 'single-hometown-ms',
  'single-ms': 'single-hometown-ms',
};

function loadStoredCart(): CartEntry[] {
  if (typeof window === 'undefined') return [];
  try {
    const raw = window.localStorage.getItem(CART_STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw) as { id: string; quantity: number }[];
    if (!Array.isArray(parsed)) return [];
    const catalog = [FEATURED_EP, ...SINGLES_CATALOG];
    const byId = new Map<string, CartEntry>();
    for (const entry of parsed) {
      const id = LEGACY_CART_IDS[entry.id] ?? entry.id;
      const item = catalog.find((c) => c.id === id);
      const quantity = Math.floor(Number(entry.quantity));
      if (!item || !Number.isFinite(quantity) || quantity <= 0) continue;
      const existing = byId.get(id);
      if (existing) existing.quantity += quantity;
      else byId.set(id, { item, quantity });
    }
    return [...byId.values()];
  } catch {
    return [];
  }
}

export function ConnectPage() {
  const pageRef = useRef<HTMLDivElement>(null);
  useGsapReveal(pageRef);

  const [selectedNotice, setSelectedNotice] = useState<string | null>(null);
  const [cart, setCart] = useState<CartEntry[]>(loadStoredCart);

  useEffect(() => {
    try {
      window.localStorage.setItem(
        CART_STORAGE_KEY,
        JSON.stringify(cart.map((entry) => ({ id: entry.item.id, quantity: entry.quantity }))),
      );
    } catch {
      // Storage unavailable (private mode etc.) — cart still works in-page.
    }
  }, [cart]);

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [submittedNote, setSubmittedNote] = useState<{
    name: string;
    email: string;
    message: string;
  } | null>(null);

  const [newsletterEmail, setNewsletterEmail] = useState('');
  const [newsletterNote, setNewsletterNote] = useState<string | null>(null);

  const handleNewsletterSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const addr = newsletterEmail.trim();
    if (!addr) return;
    const body = `Hello Ronnie,\n\nPlease add me to your newsletter mailing list.\n\nMy email: ${addr}\n\nThank you!`;
    window.location.href = `mailto:${ARTIST_INFO.emails[0]}?subject=${encodeURIComponent(
      'Newsletter Signup — Ronnie W. Scott',
    )}&body=${encodeURIComponent(body)}`;
    setNewsletterNote(
      'Your email app should open with the signup ready to send to Ronnie — just press send there to finish joining.',
    );
    setNewsletterEmail('');
  };

  const handleSelectShopItem = (item: ShopItem) => {
    setSelectedNotice(
      `Selected: ${item.title} (${item.priceLabel}) — email ronniewscott@ronniewscottmusic.com to complete your order.`,
    );
    setCart((prev) => {
      const existing = prev.find((entry) => entry.item.id === item.id);
      if (existing) {
        return prev.map((entry) =>
          entry.item.id === item.id ? { ...entry, quantity: entry.quantity + 1 } : entry,
        );
      }
      return [...prev, { item, quantity: 1 }];
    });
  };

  const updateQuantity = (id: string, delta: number) => {
    setCart((prev) =>
      prev
        .map((entry) =>
          entry.item.id === id ? { ...entry, quantity: entry.quantity + delta } : entry,
        )
        .filter((entry) => entry.quantity > 0),
    );
  };

  const cartTotal = cart.reduce((sum, entry) => sum + entry.item.price * entry.quantity, 0);

  const buildOrderMailto = () => {
    const lines = cart.map(
      (entry) =>
        `- ${entry.item.title} x${entry.quantity} ($${(entry.item.price * entry.quantity).toFixed(2)})`,
    );
    const body = `Hello Ronnie,\n\nI would like to order the following recordings:\n${lines.join('\n')}\n\nEstimated Total: $${cartTotal.toFixed(2)}\n\nThank you!`;
    return `mailto:${ARTIST_INFO.emails[0]}?subject=${encodeURIComponent(
      'Music Order Request — Ronnie W. Scott',
    )}&body=${encodeURIComponent(body)}`;
  };

  const handleFormSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !message.trim()) return;
    setSubmittedNote({
      name: name.trim(),
      email: email.trim(),
      message: message.trim(),
    });
    setName('');
    setEmail('');
    setMessage('');
  };

  return (
    <div ref={pageRef}>
      {/* Page Header */}
      <section className="border-b border-[rgba(217,180,95,0.25)] bg-gradient-to-br from-[#2b1f14] via-[#3a2a1c] to-[#4a3524]">
        <div
          data-gsap="section-reveal"
          className="max-w-[1200px] mx-auto px-page-margin py-section flex flex-col gap-gutter-md"
        >
          <span className="hero-kicker">Stream, Shop &amp; Reach Out</span>
          <h1 className="inner-hero-title text-balance">Connect with Ronnie</h1>
          <p className="hero-sub text-pretty">
            Follow Ronnie W. Scott on official streaming channels, order his EP or digital singles, or send a note directly.
          </p>
        </div>
      </section>

      {/* Streaming & Official Socials */}
      <section className="border-b border-[var(--line)] bg-[var(--cream-2)]">
        <div className="max-w-[1200px] mx-auto px-page-margin py-section flex flex-col gap-gutter-lg">
          <div data-gsap="section-reveal" className="flex flex-col">
            <span className="eyebrow">Official Links</span>
            <h2 className="section-heading">Streaming &amp; Facebook</h2>
            <div className="section-rule" aria-hidden="true" />
          </div>

          <div data-gsap="stagger-group" className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {STREAMING_CHANNELS.map((channel) => (
              <a
                key={channel.id}
                data-gsap="stagger-item"
                href={channel.url}
                target="_blank"
                rel="noopener noreferrer"
                className="bg-[var(--card)] hover:bg-[var(--beige)]/50 border border-[var(--line)] rounded-md p-gutter-lg flex items-center justify-between gap-4 transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--red)]"
              >
                <div className="flex items-center gap-3.5 min-w-0">
                  <span className="inline-flex items-center justify-center w-10 h-10 shrink-0 rounded bg-[var(--cream-2)] border border-[var(--line)] text-[var(--red)]">
                    <PlatformIcon platform={channel.iconKey} size={20} />
                  </span>
                  <div className="flex flex-col gap-1 min-w-0">
                    <span className="card-meta">{channel.connectBadge}</span>
                    <h3 className="stream-card-h3 tabular-nums">{channel.connectTitle}</h3>
                  </div>
                </div>
                <ArrowUpRight className="w-5 h-5 text-[var(--red)] shrink-0" aria-hidden="true" />
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* Shop Section */}
      <section id="shop" className="scroll-mt-24 border-b border-[var(--line)] bg-[var(--cream)]">
        <div className="max-w-[1200px] mx-auto px-page-margin py-section flex flex-col gap-gutter-xl">
          <div data-gsap="section-reveal" className="flex flex-col">
            <span className="eyebrow">Music Store</span>
            <h2 className="section-heading">Shop EP &amp; Singles</h2>
            <div className="section-rule" aria-hidden="true" />
          </div>

          {/* Featured EP */}
          <article
            data-gsap="section-reveal"
            className="bg-[var(--card)] border border-[var(--line)] rounded-md p-gutter-lg flex flex-col md:flex-row md:items-center justify-between gap-6"
          >
            {FEATURED_EP.imageUrl && (
              <img
                src={FEATURED_EP.imageUrl}
                alt={FEATURED_EP.imageAlt ?? ''}
                className="w-36 h-36 md:w-44 md:h-44 object-cover rounded border border-[var(--line)] shrink-0"
                loading="lazy"
              />
            )}
            <div className="flex flex-col gap-1 flex-1">
              <span className="card-meta tabular-nums">{FEATURED_EP.subtitle}</span>
              <h3 className="card-h3">{FEATURED_EP.title}</h3>
              <p className="text-[var(--brown-soft)]">{FEATURED_EP.description}</p>
            </div>
            <div className="flex items-center gap-6">
              <span className="card-price tabular-nums whitespace-nowrap">
                {FEATURED_EP.priceLabel}
              </span>
              <button
                type="button"
                onClick={() => handleSelectShopItem(FEATURED_EP)}
                className="btn-type inline-flex items-center justify-center gap-2 bg-[var(--red)] text-white hover:bg-[var(--red-dark)] px-gutter-lg py-3 rounded transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--red)] focus-visible:ring-offset-2"
              >
                Order EP
              </button>
            </div>
          </article>

          {/* Singles ($0.99 each) */}
          <div className="flex flex-col gap-gutter-md">
            <h3 data-gsap="section-reveal" className="card-h3">
              Singles — $0.99 each
            </h3>
            <div data-gsap="stagger-group" className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {SINGLES_CATALOG.map((single) => (
                <div
                  key={single.id}
                  data-gsap="stagger-item"
                  className="bg-[var(--card)] border border-[var(--line)] rounded p-gutter-md flex h-full flex-col gap-4"
                >
                  <div className="relative flex aspect-square w-full items-center justify-center overflow-hidden rounded-sm border border-[var(--line)] bg-[var(--beige)]/60">
                    {single.imageUrl ? (
                      <img
                        src={single.imageUrl}
                        alt={single.imageAlt ?? ''}
                        className={`h-full w-full ${
                          single.imageFit === 'contain' ? 'object-contain' : 'object-cover'
                        }`}
                        style={
                          single.imagePosition
                            ? { objectPosition: single.imagePosition }
                            : undefined
                        }
                        loading="lazy"
                      />
                    ) : (
                      <span
                        aria-hidden="true"
                        className="font-display text-5xl text-[var(--brown-soft)]/50"
                      >
                        ♪
                      </span>
                    )}
                    {single.listenUrl && (
                      <a
                        href={single.listenUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`Listen to ${single.title} on SoundCloud`}
                        className="absolute inset-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[var(--red)]"
                      />
                    )}
                  </div>
                  <h3 className="shop-item-h3 mt-auto">
                    {single.listenUrl ? (
                      <a
                        href={single.listenUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="hover:text-[var(--red)] hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--red)]"
                      >
                        {single.title}
                      </a>
                    ) : (
                      single.title
                    )}
                  </h3>
                  <div className="flex items-center justify-between gap-2">
                    <span className="card-price tabular-nums">{single.priceLabel}</span>
                    <button
                      type="button"
                      onClick={() => handleSelectShopItem(single)}
                      className="btn-type bg-[var(--cream)] hover:bg-[var(--beige)] border border-[var(--line)] text-[var(--brown)] px-4 py-2 rounded-sm transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--red)]"
                    >
                      Buy Single
                    </button>
                  </div>
                </div>
              ))}
            </div>

            {selectedNotice && (
              <p className="text-[0.92rem] text-[var(--red)] pt-2" role="status">
                {selectedNotice}
              </p>
            )}

            {cart.length > 0 && (
              <div className="mt-4 bg-[var(--card)] border border-[var(--line)] rounded-md p-gutter-lg flex flex-col gap-4">
                <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[var(--line)] pb-3">
                  <div className="flex items-center gap-2">
                    <ShoppingBag className="w-4 h-4 text-[var(--red)]" aria-hidden="true" />
                    <h4 className="card-h3">Order Selection</h4>
                  </div>
                  <button
                    type="button"
                    onClick={() => {
                      setCart([]);
                      setSelectedNotice(null);
                    }}
                    className="btn-type inline-flex items-center gap-1.5 text-[var(--brown-soft)] hover:text-[var(--red)] transition-colors duration-150"
                  >
                    <Trash2 className="w-4 h-4" aria-hidden="true" />
                    <span>Clear Selection</span>
                  </button>
                </div>

                <ul className="flex flex-col divide-y divide-[var(--line)]">
                  {cart.map((entry) => (
                    <li
                      key={entry.item.id}
                      className="py-2.5 flex flex-wrap items-center justify-between gap-4"
                    >
                      <span className="font-bold text-[var(--brown)]">
                        {entry.item.title}
                      </span>
                      <div className="flex items-center gap-4">
                        <div className="flex items-center gap-2">
                          <button
                            type="button"
                            onClick={() => updateQuantity(entry.item.id, -1)}
                            aria-label={`Decrease quantity of ${entry.item.title}`}
                            className="w-8 h-8 inline-flex items-center justify-center border border-[var(--line)] rounded-sm bg-[var(--cream)] hover:bg-[var(--beige)] text-[var(--brown)]"
                          >
                            <Minus className="w-3.5 h-3.5" aria-hidden="true" />
                          </button>
                          <span className="font-bold text-[var(--brown)] tabular-nums w-6 text-center">
                            {entry.quantity}
                          </span>
                          <button
                            type="button"
                            onClick={() => updateQuantity(entry.item.id, 1)}
                            aria-label={`Increase quantity of ${entry.item.title}`}
                            className="w-8 h-8 inline-flex items-center justify-center border border-[var(--line)] rounded-sm bg-[var(--cream)] hover:bg-[var(--beige)] text-[var(--brown)]"
                          >
                            <Plus className="w-3.5 h-3.5" aria-hidden="true" />
                          </button>
                        </div>
                        <span className="card-price tabular-nums w-20 text-right">
                          ${(entry.item.price * entry.quantity).toFixed(2)}
                        </span>
                      </div>
                    </li>
                  ))}
                </ul>

                <div className="flex flex-wrap items-center justify-between gap-4 border-t border-[var(--line)] pt-4">
                  <div className="flex items-baseline gap-2">
                    <span className="text-[var(--brown-soft)]">Subtotal:</span>
                    <span className="card-price tabular-nums">
                      ${cartTotal.toFixed(2)}
                    </span>
                  </div>
                  <a
                    href={buildOrderMailto()}
                    className="btn-type inline-flex items-center justify-center gap-2 bg-[var(--red)] text-white hover:bg-[var(--red-dark)] px-gutter-lg py-2.5 rounded transition-colors duration-150 whitespace-nowrap"
                  >
                    <Mail className="w-4 h-4" aria-hidden="true" />
                    <span>Email Order to Ronnie</span>
                  </a>
                </div>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Newsletter Signup */}
      <section id="newsletter" className="scroll-mt-24 border-b border-[var(--line)] bg-[var(--cream)]">
        <div
          data-gsap="section-reveal"
          className="max-w-[1200px] mx-auto px-page-margin py-section flex flex-col gap-gutter-md"
        >
          <div className="flex flex-col">
            <span className="eyebrow">Stay in the Loop</span>
            <h2 className="section-heading">Join Ronnie's Newsletter</h2>
            <div className="section-rule" aria-hidden="true" />
            <p className="section-intro text-pretty">
              New songs, releases and news from Greensboro — straight to your inbox.
            </p>
          </div>
          <form
            onSubmit={handleNewsletterSubmit}
            className="bg-[var(--card)] border border-[var(--line)] rounded-md p-gutter-lg flex flex-col sm:flex-row gap-3 sm:items-end"
          >
            <label className="flex flex-col gap-1.5 flex-1">
              <span className="font-bold text-[0.9rem] text-[var(--brown)]">Email Address</span>
              <div className="relative flex items-center">
                <Mail
                  className="w-4 h-4 absolute left-3 text-[var(--brown-soft)] pointer-events-none"
                  aria-hidden="true"
                />
                <input
                  type="email"
                  required
                  value={newsletterEmail}
                  onChange={(e) => setNewsletterEmail(e.target.value)}
                  placeholder="you@domain.com"
                  inputMode="email"
                  className="w-full bg-[var(--cream)]/40 text-[var(--ink)] placeholder-[var(--brown-soft)]/70 border border-[var(--line)] rounded-sm pl-10 pr-3 py-2.5 focus:border-[var(--red)] focus:ring-1 focus:ring-[var(--red)] focus:outline-none"
                />
              </div>
            </label>
            <button
              type="submit"
              className="btn-type inline-flex items-center justify-center gap-2 bg-[var(--red)] text-white hover:bg-[var(--red-dark)] px-gutter-lg py-3 rounded transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--red)] focus-visible:ring-offset-2"
            >
              <Mail className="w-4 h-4" aria-hidden="true" />
              <span>Sign Up by Email</span>
            </button>
          </form>
          {newsletterNote && (
            <p className="text-[0.92rem] text-[var(--red)]" role="status">
              {newsletterNote}
            </p>
          )}
        </div>
      </section>

      {/* Contact Form & Direct Emails */}
      <section className="bg-[var(--cream-2)]">
        <div
          data-gsap="section-reveal"
          className="max-w-[1200px] mx-auto px-page-margin py-section grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl"
        >
          <div className="lg:col-span-5 flex flex-col gap-gutter-lg">
            <div className="flex flex-col">
              <span className="eyebrow">Get in Touch</span>
              <h2 className="section-heading">Direct Contact</h2>
              <div className="section-rule" aria-hidden="true" />
              <p className="section-intro text-pretty">
                For music inquiries, Nashville publishing, or listener notes, reach out directly by email or use the contact form.
              </p>
            </div>
            <div className="bg-[var(--card)] border border-[var(--line)] rounded-md p-gutter-lg flex flex-col gap-3">
              <span className="card-meta">Email Addresses</span>
              {ARTIST_INFO.emails.map((addr) => (
                <a
                  key={addr}
                  href={`mailto:${addr}`}
                  className="font-bold text-[var(--red)] hover:text-[var(--red-dark)] hover:underline break-all"
                >
                  {addr}
                </a>
              ))}
            </div>
          </div>

          <form
            onSubmit={handleFormSubmit}
            className="lg:col-span-7 bg-[var(--card)] border border-[var(--line)] rounded-md p-gutter-lg flex flex-col gap-gutter-md"
          >
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-md">
              <label className="flex flex-col gap-1.5">
                <span className="font-bold text-[0.9rem] text-[var(--brown)]">Your Name</span>
                <input
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Enter your name"
                  className="w-full bg-[var(--cream)]/40 text-[var(--ink)] placeholder-[var(--brown-soft)]/70 border border-[var(--line)] rounded-sm px-3 py-2.5 focus:border-[var(--red)] focus:ring-1 focus:ring-[var(--red)] focus:outline-none"
                />
              </label>

              <label className="flex flex-col gap-1.5">
                <span className="font-bold text-[0.9rem] text-[var(--brown)]">
                  Email Address
                </span>
                <div className="relative flex items-center">
                  <Mail
                    className="w-4 h-4 absolute left-3 text-[var(--brown-soft)] pointer-events-none"
                    aria-hidden="true"
                  />
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@domain.com"
                    inputMode="email"
                    className="w-full bg-[var(--cream)]/40 text-[var(--ink)] placeholder-[var(--brown-soft)]/70 border border-[var(--line)] rounded-sm pl-10 pr-3 py-2.5 focus:border-[var(--red)] focus:ring-1 focus:ring-[var(--red)] focus:outline-none"
                  />
                </div>
              </label>
            </div>

            <label className="flex flex-col gap-1.5">
              <span className="font-bold text-[0.9rem] text-[var(--brown)]">Message</span>
              <textarea
                rows={4}
                required
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Write your message to Ronnie W. Scott..."
                className="w-full bg-[var(--cream)]/40 text-[var(--ink)] placeholder-[var(--brown-soft)]/70 border border-[var(--line)] rounded-sm px-3 py-2.5 focus:border-[var(--red)] focus:ring-1 focus:ring-[var(--red)] focus:outline-none"
              />
            </label>

            <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
              <button
                type="submit"
                className="btn-type inline-flex items-center justify-center gap-2 bg-[var(--red)] text-white hover:bg-[var(--red-dark)] px-gutter-lg py-3 rounded transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--red)] focus-visible:ring-offset-2"
              >
                Send Message
              </button>

              {submittedNote && (
                <div
                  role="status"
                  className="flex flex-wrap items-center gap-3 text-[0.9rem] text-[var(--red)]"
                >
                  <span className="inline-flex items-center gap-1.5">
                    <Check className="w-4 h-4 shrink-0" aria-hidden="true" />
                    Thank you, {submittedNote.name}! Your message has been prepared for Ronnie W. Scott.
                  </span>
                  <a
                    href={`mailto:${ARTIST_INFO.emails[0]}?subject=${encodeURIComponent(
                      `Message from ${submittedNote.name}`,
                    )}&body=${encodeURIComponent(
                      `From: ${submittedNote.name} (${submittedNote.email})\n\n${submittedNote.message}`,
                    )}`}
                    className="btn-type underline hover:text-[var(--red-dark)] whitespace-nowrap"
                  >
                    Open in Email App
                  </a>
                </div>
              )}
            </div>
          </form>
        </div>
      </section>
    </div>
  );
}
