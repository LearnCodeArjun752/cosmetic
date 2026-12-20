import React, { createContext, useContext, useEffect, useMemo, useState } from 'react';
import { PRODUCTS, Product } from '../data/products';

export type RoutePage = 'home' | 'product' | 'bag' | 'story' | 'account';

export interface BagItem {
  productId: string;
  variantId: string;
  variantLabel: string;
  unitPrice: number;
  quantity: number;
}

export interface OrderRecord {
  id: string;
  date: string;
  items: BagItem[];
  subtotal: number;
  discount: number;
  total: number;
  paymentMethod: string;
  shippingCity: string;
}

export interface MemberProfile {
  name: string;
  email: string;
  tier: string;
  points: number;
}

interface ToastState {
  message: string;
  actionLabel?: string;
  onAction?: () => void;
}

interface StoreContextValue {
  page: RoutePage;
  activeProductSlug: string;
  activeHomeAnchor: string | null;
  navigate: (page: RoutePage, options?: { productSlug?: string; anchor?: string }) => void;
  bag: BagItem[];
  bagCount: number;
  addToBag: (product: Product, variantId?: string, quantity?: number) => void;
  updateBagQuantity: (productId: string, variantId: string, delta: number) => void;
  removeFromBag: (productId: string, variantId: string) => void;
  clearBag: () => void;
  promoCode: string | null;
  applyPromoCode: (code: string) => { success: boolean; message: string };
  removePromoCode: () => void;
  subtotal: number;
  discount: number;
  total: number;
  wishlist: string[];
  toggleWishlist: (productId: string) => void;
  orders: OrderRecord[];
  placeOrder: (paymentMethod: string, shippingCity: string) => OrderRecord;
  user: MemberProfile | null;
  signIn: (email: string, name?: string) => void;
  signOut: () => void;
  newsletterJoined: boolean;
  joinNewsletter: (email: string) => void;
  searchOpen: boolean;
  setSearchOpen: (open: boolean) => void;
  toast: ToastState | null;
  dismissToast: () => void;
  getProductById: (id: string) => Product | undefined;
  getProductBySlug: (slug: string) => Product;
}

const STORAGE_KEY = 'zariya_beauty_state_v1';

const DEFAULT_BAG: BagItem[] = [
  {
    productId: 'prod-saffron-elixir',
    variantId: '30ml',
    variantLabel: '30 ml • Full Size',
    unitPrice: 3230,
    quantity: 1,
  },
  {
    productId: 'prod-lip-couture',
    variantId: 'gulabi-rosewood',
    variantLabel: 'Shade: Gulabi Rosewood • 3.5 g',
    unitPrice: 2150,
    quantity: 1,
  },
];

interface PersistedState {
  bag: BagItem[];
  promoCode: string | null;
  wishlist: string[];
  orders: OrderRecord[];
  user: MemberProfile | null;
  newsletterJoined: boolean;
}

function loadState(): PersistedState {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) {
      return {
        bag: DEFAULT_BAG,
        promoCode: 'ZARIYA10',
        wishlist: [],
        orders: [],
        user: null,
        newsletterJoined: false,
      };
    }
    const parsed = JSON.parse(raw) as Partial<PersistedState>;
    return {
      bag: Array.isArray(parsed.bag) ? parsed.bag : DEFAULT_BAG,
      promoCode: parsed.promoCode !== undefined ? parsed.promoCode : 'ZARIYA10',
      wishlist: Array.isArray(parsed.wishlist) ? parsed.wishlist : [],
      orders: Array.isArray(parsed.orders) ? parsed.orders : [],
      user: parsed.user ?? null,
      newsletterJoined: Boolean(parsed.newsletterJoined),
    };
  } catch {
    return {
      bag: DEFAULT_BAG,
      promoCode: 'ZARIYA10',
      wishlist: [],
      orders: [],
      user: null,
      newsletterJoined: false,
    };
  }
}

const VALID_PROMOS: Record<string, number> = {
  ZARIYA10: 0.1,
  PRIVE15: 0.15,
};

const StoreContext = createContext<StoreContextValue | null>(null);

export const StoreProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const initial = useMemo(() => loadState(), []);

  const [page, setPage] = useState<RoutePage>('home');
  const [activeProductSlug, setActiveProductSlug] = useState<string>(PRODUCTS[0].slug);
  const [activeHomeAnchor, setActiveHomeAnchor] = useState<string | null>(null);
  const [bag, setBag] = useState<BagItem[]>(initial.bag);
  const [promoCode, setPromoCode] = useState<string | null>(initial.promoCode);
  const [wishlist, setWishlist] = useState<string[]>(initial.wishlist);
  const [orders, setOrders] = useState<OrderRecord[]>(initial.orders);
  const [user, setUser] = useState<MemberProfile | null>(initial.user);
  const [newsletterJoined, setNewsletterJoined] = useState<boolean>(initial.newsletterJoined);
  const [searchOpen, setSearchOpen] = useState(false);
  const [toast, setToast] = useState<ToastState | null>(null);

  useEffect(() => {
    try {
      const payload: PersistedState = {
        bag,
        promoCode,
        wishlist,
        orders,
        user,
        newsletterJoined,
      };
      localStorage.setItem(STORAGE_KEY, JSON.stringify(payload));
    } catch {
      // ignore storage quota failures
    }
  }, [bag, promoCode, wishlist, orders, user, newsletterJoined]);

  useEffect(() => {
    if (!toast) return;
    const timer = window.setTimeout(() => setToast(null), 3200);
    return () => window.clearTimeout(timer);
  }, [toast]);

  const showToast = (next: ToastState) => {
    setToast(next);
  };

  const navigate = (
    nextPage: RoutePage,
    options?: { productSlug?: string; anchor?: string }
  ) => {
    setSearchOpen(false);
    if (options?.productSlug) {
      setActiveProductSlug(options.productSlug);
    }
    setPage(nextPage);

    if (nextPage === 'home' && options?.anchor) {
      setActiveHomeAnchor(options.anchor);
      window.setTimeout(() => {
        const el = document.getElementById(options.anchor!);
        if (el) {
          el.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      }, 60);
    } else if (nextPage === 'story' && options?.anchor) {
      setActiveHomeAnchor(null);
      window.setTimeout(() => {
        const el = document.getElementById(options.anchor!);
        if (el) {
          el.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      }, 60);
    } else {
      setActiveHomeAnchor(null);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const addToBag = (product: Product, variantId?: string, quantity = 1) => {
    const variant = product.variants.find((v) => v.id === variantId) ?? product.variants[0];
    setBag((prev) => {
      const idx = prev.findIndex(
        (item) => item.productId === product.id && item.variantId === variant.id
      );
      if (idx >= 0) {
        const updated = [...prev];
        updated[idx] = {
          ...updated[idx],
          quantity: updated[idx].quantity + quantity,
        };
        return updated;
      }
      return [
        ...prev,
        {
          productId: product.id,
          variantId: variant.id,
          variantLabel: variant.shortLabel,
          unitPrice: variant.price,
          quantity,
        },
      ];
    });
    showToast({
      message: `${product.name} added to your bag`,
      actionLabel: 'View Bag',
      onAction: () => navigate('bag'),
    });
  };

  const updateBagQuantity = (productId: string, variantId: string, delta: number) => {
    setBag((prev) =>
      prev
        .map((item) => {
          if (item.productId === productId && item.variantId === variantId) {
            return { ...item, quantity: item.quantity + delta };
          }
          return item;
        })
        .filter((item) => item.quantity > 0)
    );
  };

  const removeFromBag = (productId: string, variantId: string) => {
    setBag((prev) =>
      prev.filter((item) => !(item.productId === productId && item.variantId === variantId))
    );
  };

  const clearBag = () => setBag([]);

  const applyPromoCode = (rawCode: string): { success: boolean; message: string } => {
    const code = rawCode.trim().toUpperCase();
    if (!code) {
      return { success: false, message: 'Please enter a promo code.' };
    }
    if (VALID_PROMOS[code]) {
      setPromoCode(code);
      const pct = Math.round(VALID_PROMOS[code] * 100);
      return {
        success: true,
        message: `Code ${code} applied (${pct}% Privé welcome savings)`,
      };
    }
    return {
      success: false,
      message: 'Code not recognized. Try ZARIYA10 or PRIVE15.',
    };
  };

  const removePromoCode = () => setPromoCode(null);

  const subtotal = useMemo(
    () => bag.reduce((sum, item) => sum + item.unitPrice * item.quantity, 0),
    [bag]
  );

  const discount = useMemo(() => {
    if (!promoCode || !VALID_PROMOS[promoCode]) return 0;
    return Math.round(subtotal * VALID_PROMOS[promoCode]);
  }, [promoCode, subtotal]);

  const total = Math.max(0, subtotal - discount);

  const bagCount = useMemo(
    () => bag.reduce((sum, item) => sum + item.quantity, 0),
    [bag]
  );

  const toggleWishlist = (productId: string) => {
    const prod = PRODUCTS.find((p) => p.id === productId);
    setWishlist((prev) => {
      const exists = prev.includes(productId);
      if (exists) {
        if (prod) {
          showToast({ message: `Removed ${prod.name} from wishlist` });
        }
        return prev.filter((id) => id !== productId);
      }
      if (prod) {
        showToast({ message: `Saved ${prod.name} to wishlist` });
      }
      return [...prev, productId];
    });
  };

  const placeOrder = (paymentMethod: string, shippingCity: string): OrderRecord => {
    const num = 88412 + orders.length;
    const record: OrderRecord = {
      id: `ZRY-${num}`,
      date: new Date().toLocaleDateString('en-IN', {
        day: 'numeric',
        month: 'short',
        year: 'numeric',
      }),
      items: [...bag],
      subtotal,
      discount,
      total,
      paymentMethod,
      shippingCity,
    };
    setOrders((prev) => [record, ...prev]);
    if (user) {
      setUser({
        ...user,
        points: user.points + Math.round(total / 10),
      });
    }
    setBag([]);
    return record;
  };

  const signIn = (email: string, name?: string) => {
    const cleanedEmail = email.trim().toLowerCase();
    const fallbackName = cleanedEmail
      .split('@')[0]
      .replace(/[._-]/g, ' ')
      .replace(/\b\w/g, (ch) => ch.toUpperCase());
    setUser({
      name: name?.trim() || fallbackName || 'Ananya Sharma',
      email: cleanedEmail,
      tier: 'Rose-Gold Privé',
      points: 1240,
    });
  };

  const signOut = () => {
    setUser(null);
    showToast({ message: 'Signed out of Zariya Privé' });
  };

  const joinNewsletter = () => {
    setNewsletterJoined(true);
    showToast({ message: 'Welcome to the Zariya Privé list. Use code ZARIYA10 at checkout.' });
  };

  const getProductById = (id: string) => PRODUCTS.find((p) => p.id === id);

  const getProductBySlug = (slug: string) =>
    PRODUCTS.find((p) => p.slug === slug) ?? PRODUCTS[0];

  const value: StoreContextValue = {
    page,
    activeProductSlug,
    activeHomeAnchor,
    navigate,
    bag,
    bagCount,
    addToBag,
    updateBagQuantity,
    removeFromBag,
    clearBag,
    promoCode,
    applyPromoCode,
    removePromoCode,
    subtotal,
    discount,
    total,
    wishlist,
    toggleWishlist,
    orders,
    placeOrder,
    user,
    signIn,
    signOut,
    newsletterJoined,
    joinNewsletter,
    searchOpen,
    setSearchOpen,
    toast,
    dismissToast: () => setToast(null),
    getProductById,
    getProductBySlug,
  };

  return <StoreContext.Provider value={value}>{children}</StoreContext.Provider>;
};

export const useStore = (): StoreContextValue => {
  const ctx = useContext(StoreContext);
  if (!ctx) {
    throw new Error('useStore must be used inside StoreProvider');
  }
  return ctx;
};
