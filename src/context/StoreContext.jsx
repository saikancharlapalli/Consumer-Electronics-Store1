import React, {
  createContext,
  useContext,
  useState,
  useEffect,
  useMemo,
  useRef,
  useCallback
} from 'react';
import {
  signInAnonymously,
  signInWithCustomToken,
  signInWithEmailAndPassword,
  createUserWithEmailAndPassword,
  signOut,
  onAuthStateChanged,
  updateProfile
} from 'firebase/auth';
import {
  collection,
  doc,
  setDoc,
  addDoc,
  updateDoc,
  deleteDoc,
  onSnapshot,
  getDocs,
  writeBatch
} from 'firebase/firestore';
import {
  auth,
  db,
  appId,
  initialAuthToken,
  geminiApiKey,
  isFirebaseConfigured
} from '../firebase/config';
import { INITIAL_PRODUCTS, CATEGORIES } from '../data/catalog';
import { INTERFACE_THEMES } from '../styles/themes';

const StoreContext = createContext(null);

const matchesProductQuery = (product, query) => {
  const trimmed = String(query || '').trim().toLowerCase();
  if (!trimmed) return true;

  const tokens = trimmed.split(/\s+/).filter(Boolean);
  const haystack = [
    product.name,
    product.sku,
    product.category,
    product.categoryLabel,
    product.badge,
    product.description,
    ...(product.colorNames || []),
    ...(product.variants || []),
    ...(product.specs || []).flatMap((s) => [s.label, s.value])
  ]
    .filter(Boolean)
    .join(' ')
    .toLowerCase();

  return tokens.every((token) => haystack.includes(token));
};

const LOCAL_USERS_KEY = 'aether_local_users_v1';
const LOCAL_SESSION_KEY = 'aether_local_session_v1';
const LOCAL_PRODUCTS_KEY = 'krishna_local_products_v2';
const LOCAL_REVIEWS_KEY = 'aether_local_reviews_v1';
const LOCAL_ALL_ORDERS_KEY = 'krishna_local_all_orders_v1';
export const ORDER_STATUS_STAGES = [
  'Order Confirmed',
  'Preparing Shipment',
  'Shipped — In Transit',
  'Delivered'
];
const SYNCED_IMAGE_SKUS = ['AETH-CAM4K', 'AETH-CAM2', 'AETH-PENX', 'AETH-CAM3I'];

const syncLocalProductImages = (list) => {
  let changed = false;
  const next = list.map((item) => {
    if (!SYNCED_IMAGE_SKUS.includes(item.sku)) return item;
    const seed = INITIAL_PRODUCTS.find((p) => p.sku === item.sku);
    if (seed && item.image !== seed.image) {
      changed = true;
      return { ...item, image: seed.image };
    }
    return item;
  });
  if (changed) {
    safeWriteStorage(LOCAL_PRODUCTS_KEY, next);
  }
  return next;
};

const DEFAULT_ADMIN_EMAIL = (
  import.meta.env.VITE_ADMIN_EMAIL || 'Admin@gmail.com'
)
  .trim()
  .toLowerCase();
const DEFAULT_ADMIN_PASS = import.meta.env.VITE_ADMIN_PASS || 'admin@123';
const ADMIN_EMAILS = (
  import.meta.env.VITE_ADMIN_EMAILS || DEFAULT_ADMIN_EMAIL
)
  .split(',')
  .map((s) => s.trim().toLowerCase())
  .filter(Boolean);

const getLocalUserDataKey = (uid, segment) =>
  `aether_local_user_${uid}_${segment}_v1`;

const safeReadStorage = (key, fallback) => {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch {
    return fallback;
  }
};

const safeWriteStorage = (key, value) => {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // Ignore storage quota errors
  }
};

const normalizePath = (rawPath) => {
  if (!rawPath) return '/';
  const cleaned = rawPath.split('?')[0].replace(/\/+$/, '') || '/';
  return cleaned.startsWith('/') ? cleaned : `/${cleaned}`;
};

const DEFAULT_ADMIN_FORM = {
  name: '',
  category: 'audio',
  price: 299,
  oldPrice: 349,
  stock: 15,
  badge: 'NEW ARRIVAL',
  badgeType: 'cyan',
  image:
    'https://images.unsplash.com/photo-1546435770-a3e426bf472b?auto=format&fit=crop&w=800&q=80',
  description:
    'Precision consumer electronics built with durable materials, clean ergonomics, and reliable all-day performance.',
  spec1Label: 'Build',
  spec1Value: 'Anodized Aluminum',
  spec2Label: 'Battery',
  spec2Value: '48 Hours'
};

export function StoreProvider({ children }) {
  // Client-Side Route State
  const [currentPath, setCurrentPath] = useState(() =>
    typeof window !== 'undefined'
      ? normalizePath(window.location.pathname)
      : '/'
  );

  // Active Interface Theme State ('emerald' = Emerald + Charcoal + Gold default)
  const [activeThemeId, setActiveThemeId] = useState('emerald');
  const theme = INTERFACE_THEMES[activeThemeId] || INTERFACE_THEMES.emerald;

  // Authentication & Profile State
  const [user, setUser] = useState(null);
  const [userRole, setUserRole] = useState('guest');
  const [authReady, setAuthReady] = useState(false);
  const [authLoading, setAuthLoading] = useState(false);
  const [authError, setAuthError] = useState('');
  const [pendingAuthEmail, setPendingAuthEmail] = useState('');
  const [profileName, setProfileName] = useState('Guest User');
  const [profileEmail, setProfileEmail] = useState('customer@krishna.io');
  const [profileTier, setProfileTier] = useState('Standard Member');

  // Live Catalog & Storefront State
  const [products, setProducts] = useState(() => {
    if (!isFirebaseConfigured) {
      return syncLocalProductImages(
        safeReadStorage(LOCAL_PRODUCTS_KEY, INITIAL_PRODUCTS)
      );
    }
    return INITIAL_PRODUCTS;
  });
  const [loadingProducts, setLoadingProducts] = useState(false);
  const [cart, setCart] = useState([]);
  const [wishlist, setWishlist] = useState([]);
  const [orders, setOrders] = useState([]);
  const [adminOrders, setAdminOrders] = useState([]);
  const [reviews, setReviews] = useState(() => {
    if (!isFirebaseConfigured) {
      return safeReadStorage(LOCAL_REVIEWS_KEY, []);
    }
    return [];
  });

  // Filtering, Search & Sorting State
  const [currentCategory, setCurrentCategory] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [sortBy, setSortBy] = useState('featured');
  const [mobileSearchOpen, setMobileSearchOpen] = useState(false);

  // Interactive Drawers & Modals State
  const [quickViewProduct, setQuickViewProduct] = useState(null);
  const [selectedColorIdx, setSelectedColorIdx] = useState(0);
  const [selectedVariantIdx, setSelectedVariantIdx] = useState(0);
  const [cartOpen, setCartOpen] = useState(false);
  const [wishlistOpen, setWishlistOpen] = useState(false);
  const [ordersOpen, setOrdersOpen] = useState(false);
  const [accountOpen, setAccountOpen] = useState(false);
  const [adminStudioOpen, setAdminStudioOpen] = useState(false);
  const [checkoutOpen, setCheckoutOpen] = useState(false);
  const [compareOpen, setCompareOpen] = useState(false);

  // Compare Hardware List (up to 3 product IDs)
  const [compareIds, setCompareIds] = useState([]);

  // Promo Code State
  const [promoInput, setPromoInput] = useState('');
  const [promoDiscountRate, setPromoDiscountRate] = useState(0);

  // Countdown Timer State
  const [secondsLeft, setSecondsLeft] = useState(8 * 3600 + 42 * 60 + 19);

  // 3D Hero Tilt State
  const heroCardRef = useRef(null);
  const [tiltStyle, setTiltStyle] = useState({
    transform: 'rotateX(0deg) rotateY(0deg)'
  });

  // Toast Notifications State
  const [toasts, setToasts] = useState([]);

  // New Review Form State
  const [reviewRating, setReviewRating] = useState(5);
  const [reviewComment, setReviewComment] = useState('');
  const [submittingReview, setSubmittingReview] = useState(false);

  // Voice Search State
  const [isListeningVoice, setIsListeningVoice] = useState(false);
  const recognitionRef = useRef(null);

  // AI Shopping Assistant State
  const [aiAssistantOpen, setAiAssistantOpen] = useState(false);
  const [aiInput, setAiInput] = useState('');
  const [aiLoading, setAiLoading] = useState(false);
  const [aiMessages, setAiMessages] = useState([
    {
      id: 'welcome',
      role: 'assistant',
      text: 'Welcome to Krishna ElectroHub Product Assistant. Ask me to compare smartphones, security cameras, smart pens, or recommend gear within your budget.',
      recommendedSkus: ['AETH-PHN9', 'AETH-CAM4K', 'AETH-PEN2']
    }
  ]);
  const aiChatEndRef = useRef(null);

  const [editingProduct, setEditingProduct] = useState(null);
  const [adminForm, setAdminForm] = useState(DEFAULT_ADMIN_FORM);

  const [checkoutStep, setCheckoutStep] = useState(1);
  const [shippingInfo, setShippingInfo] = useState({
    fullName: 'Rahul Sharma',
    email: 'customer@krishna.io',
    address: '42 Industrial Estate, Sector 18',
    city: 'Bengaluru',
    zip: '560001',
    paymentMethod: 'Credit / Debit Card'
  });
  const [processingOrder, setProcessingOrder] = useState(false);

  // Navigation (History pushState + popstate)
  const navigate = useCallback((to) => {
    if (typeof window === 'undefined') return;
    const [rawPath, hashPart] = String(to).split('#');
    const nextPath = normalizePath(rawPath || '/');
    const fullUrl = hashPart ? `${nextPath}#${hashPart}` : nextPath;

    window.history.pushState({}, '', fullUrl);
    setCurrentPath(nextPath);
    setAuthError('');

    // Close floating overlays when switching pages
    setAccountOpen(false);
    setCartOpen(false);
    setWishlistOpen(false);
    setOrdersOpen(false);
    setAdminStudioOpen(false);
    setCheckoutOpen(false);
    setCompareOpen(false);
    setQuickViewProduct(null);

    if (hashPart) {
      setTimeout(() => {
        const el = document.getElementById(hashPart);
        if (el) {
          el.scrollIntoView({ behavior: 'smooth' });
        }
      }, 60);
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }, []);

  useEffect(() => {
    const onPopState = () => {
      setCurrentPath(normalizePath(window.location.pathname));
    };
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  // Toast notifications
  const showToast = useCallback((message, accent = 'cyan') => {
    const id = Date.now() + Math.random();
    setToasts((prev) => [...prev, { id, message, accent }]);
    setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== id));
    }, 3200);
  }, []);

  const dismissToast = useCallback((id) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  }, []);

  // Authentication initialization (Firebase or local storage fallback)
  useEffect(() => {
    if (!isFirebaseConfigured || !auth) {
      let existingSession = safeReadStorage(LOCAL_SESSION_KEY, null);
      if (!existingSession) {
        existingSession = {
          uid: `LOCAL-GUEST-${Math.random().toString(36).slice(2, 8).toUpperCase()}`,
          displayName: 'Guest User',
          email: 'guest@krishna.io',
          tier: 'Standard Member',
          role: 'guest',
          isAnonymous: true
        };
        safeWriteStorage(LOCAL_SESSION_KEY, existingSession);
      }
      const restoredRole =
        existingSession.role ||
        (existingSession.isAnonymous ? 'guest' : 'user');
      setUser(existingSession);
      setUserRole(restoredRole);
      setProfileName(existingSession.displayName || 'Guest User');
      setProfileEmail(existingSession.email || 'guest@krishna.io');
      setProfileTier(existingSession.tier || 'Standard Member');
      setAuthReady(true);
      return undefined;
    }

    const initAuth = async () => {
      try {
        if (initialAuthToken) {
          await signInWithCustomToken(auth, initialAuthToken);
        } else if (!auth.currentUser) {
          await signInAnonymously(auth);
        }
      } catch (err) {
        console.error('Auth error:', err);
      }
    };
    initAuth();

    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
      setUser(currentUser);
      if (!currentUser || currentUser.isAnonymous) {
        setUserRole('guest');
      } else if (
        ADMIN_EMAILS.includes((currentUser.email || '').toLowerCase())
      ) {
        setUserRole('admin');
      } else {
        setUserRole('user');
      }
      setAuthReady(true);
      if (currentUser?.displayName) {
        setProfileName(currentUser.displayName);
      }
      if (currentUser?.email) {
        setProfileEmail(currentUser.email);
      }
    });

    return () => unsubscribe();
  }, []);

  const isAdmin = userRole === 'admin';
  const isRegisteredUser = Boolean(user && !user.isAnonymous);

  // Catalog, cart, wishlist, orders, and reviews listeners
  useEffect(() => {
    if (!user) return;

    if (!isFirebaseConfigured || !db) {
      setProducts(
        syncLocalProductImages(
          safeReadStorage(LOCAL_PRODUCTS_KEY, INITIAL_PRODUCTS)
        )
      );
      setReviews(safeReadStorage(LOCAL_REVIEWS_KEY, []));
      setCart(safeReadStorage(getLocalUserDataKey(user.uid, 'cart'), []));
      setWishlist(
        safeReadStorage(getLocalUserDataKey(user.uid, 'wishlist'), [])
      );
      const rawUserOrders = safeReadStorage(
        getLocalUserDataKey(user.uid, 'orders'),
        []
      );
      const allStored = safeReadStorage(LOCAL_ALL_ORDERS_KEY, []);
      const allMap = new Map(allStored.map((o) => [o.id, o]));

      let userOrdersChanged = false;
      const syncedUserOrders = rawUserOrders.map((ord) => {
        const latest = allMap.get(ord.id);
        if (
          latest &&
          (latest.statusStep !== ord.statusStep || latest.status !== ord.status)
        ) {
          userOrdersChanged = true;
          return {
            ...ord,
            statusStep: latest.statusStep,
            status: latest.status
          };
        }
        return ord;
      });
      if (userOrdersChanged) {
        safeWriteStorage(
          getLocalUserDataKey(user.uid, 'orders'),
          syncedUserOrders
        );
      }
      setOrders(syncedUserOrders);

      const missingForAll = syncedUserOrders.filter((o) => !allMap.has(o.id));
      const mergedAllOrders =
        missingForAll.length > 0
          ? [...missingForAll, ...allStored].sort(
              (a, b) => (b.createdAt || 0) - (a.createdAt || 0)
            )
          : allStored;
      if (missingForAll.length > 0) {
        safeWriteStorage(LOCAL_ALL_ORDERS_KEY, mergedAllOrders);
      }
      setAdminOrders(isAdmin ? mergedAllOrders : []);
      const savedProf = safeReadStorage(
        getLocalUserDataKey(user.uid, 'profile'),
        null
      );
      if (savedProf) {
        if (savedProf.name) setProfileName(savedProf.name);
        if (savedProf.email) setProfileEmail(savedProf.email);
        if (savedProf.tier) setProfileTier(savedProf.tier);
      }
      setLoadingProducts(false);
      return undefined;
    }

    const productsCol = collection(
      db,
      'artifacts',
      appId,
      'public',
      'data',
      'products'
    );

    const seedIfEmpty = async () => {
      try {
        const snap = await getDocs(productsCol);
        if (snap.empty) {
          const batch = writeBatch(db);
          INITIAL_PRODUCTS.forEach((item) => {
            const newDocRef = doc(productsCol);
            batch.set(newDocRef, {
              ...item,
              createdAt: Date.now()
            });
          });
          await batch.commit();
        } else {
          const existingDocsBySku = new Map(
            snap.docs.map((d) => [d.data().sku, d])
          );
          const missingItems = INITIAL_PRODUCTS.filter(
            (item) => !existingDocsBySku.has(item.sku)
          );
          const imageUpdates = SYNCED_IMAGE_SKUS.map((sku) => {
            const existingDoc = existingDocsBySku.get(sku);
            const seed = INITIAL_PRODUCTS.find((p) => p.sku === sku);
            if (existingDoc && seed && existingDoc.data().image !== seed.image) {
              return { ref: existingDoc.ref, image: seed.image };
            }
            return null;
          }).filter(Boolean);

          if (missingItems.length > 0 || imageUpdates.length > 0) {
            const batch = writeBatch(db);
            missingItems.forEach((item) => {
              const newDocRef = doc(productsCol);
              batch.set(newDocRef, {
                ...item,
                createdAt: Date.now()
              });
            });
            imageUpdates.forEach((upd) => {
              batch.update(upd.ref, { image: upd.image });
            });
            await batch.commit();
          }
        }
      } catch (err) {
        console.error('Seed products error:', err);
      }
    };
    seedIfEmpty();

    const unsubProducts = onSnapshot(
      productsCol,
      (snapshot) => {
        const list = snapshot.docs.map((d) => ({
          id: d.id,
          ...d.data()
        }));
        setProducts(list);
        setLoadingProducts(false);
      },
      (error) => {
        console.error('Products snapshot error:', error);
        setLoadingProducts(false);
      }
    );

    const reviewsCol = collection(
      db,
      'artifacts',
      appId,
      'public',
      'data',
      'reviews'
    );
    const unsubReviews = onSnapshot(
      reviewsCol,
      (snapshot) => {
        const list = snapshot.docs.map((d) => ({
          id: d.id,
          ...d.data()
        }));
        list.sort((a, b) => (b.createdAt || 0) - (a.createdAt || 0));
        setReviews(list);
      },
      (error) => console.error('Reviews snapshot error:', error)
    );

    const cartCol = collection(
      db,
      'artifacts',
      appId,
      'users',
      user.uid,
      'cart'
    );
    const unsubCart = onSnapshot(
      cartCol,
      (snapshot) => {
        const list = snapshot.docs.map((d) => ({
          docId: d.id,
          ...d.data()
        }));
        setCart(list);
      },
      (error) => console.error('Cart snapshot error:', error)
    );

    const wishlistCol = collection(
      db,
      'artifacts',
      appId,
      'users',
      user.uid,
      'wishlist'
    );
    const unsubWishlist = onSnapshot(
      wishlistCol,
      (snapshot) => {
        const ids = snapshot.docs.map((d) => d.data().productId);
        setWishlist(ids);
      },
      (error) => console.error('Wishlist snapshot error:', error)
    );

    const ordersCol = collection(
      db,
      'artifacts',
      appId,
      'users',
      user.uid,
      'orders'
    );
    const unsubOrders = onSnapshot(
      ordersCol,
      (snapshot) => {
        const list = snapshot.docs.map((d) => ({
          id: d.id,
          ...d.data()
        }));
        list.sort((a, b) => (b.createdAt || 0) - (a.createdAt || 0));
        setOrders(list);
      },
      (error) => console.error('Orders snapshot error:', error)
    );

    const profileDocRef = doc(
      db,
      'artifacts',
      appId,
      'users',
      user.uid,
      'profile',
      'settings'
    );
    const unsubProfile = onSnapshot(
      profileDocRef,
      (docSnap) => {
        if (docSnap.exists()) {
          const data = docSnap.data();
          if (data.name) setProfileName(data.name);
          if (data.email) setProfileEmail(data.email);
          if (data.tier) setProfileTier(data.tier);
          if (data.role === 'admin') setUserRole('admin');
        }
      },
      (error) => console.error('Profile snapshot error:', error)
    );

    let unsubAdminOrders = () => {};
    if (isAdmin) {
      const storeOrdersCol = collection(
        db,
        'artifacts',
        appId,
        'public',
        'data',
        'orders'
      );
      unsubAdminOrders = onSnapshot(
        storeOrdersCol,
        (snapshot) => {
          const list = snapshot.docs.map((d) => ({
            id: d.id,
            ...d.data()
          }));
          list.sort((a, b) => (b.createdAt || 0) - (a.createdAt || 0));
          setAdminOrders(list);
        },
        (error) => console.error('Admin orders snapshot error:', error)
      );
    } else {
      setAdminOrders([]);
    }

    return () => {
      unsubProducts();
      unsubReviews();
      unsubCart();
      unsubWishlist();
      unsubOrders();
      unsubProfile();
      unsubAdminOrders();
    };
  }, [user, isAdmin]);

  // Register, unified User/Admin sign in, and sign out handlers
  const handleRegister = async (
    { name, email, password, tier },
    { stayInDrawer = false, onSuccess } = {}
  ) => {
    const cleanName = (name || '').trim();
    const cleanEmail = (email || '').trim().toLowerCase();
    if (!cleanName || !cleanEmail || !password || password.length < 6) {
      setAuthError('Please enter a name, valid email, and password (6+ chars).');
      return false;
    }
    if (ADMIN_EMAILS.includes(cleanEmail)) {
      setAuthError(
        'This email is reserved for Store Admin. Please use a personal email.'
      );
      return false;
    }

    setAuthLoading(true);
    setAuthError('');
    try {
      if (isFirebaseConfigured && auth) {
        const cred = await createUserWithEmailAndPassword(
          auth,
          cleanEmail,
          password
        );
        await updateProfile(cred.user, { displayName: cleanName });
        if (db) {
          await setDoc(
            doc(
              db,
              'artifacts',
              appId,
              'users',
              cred.user.uid,
              'profile',
              'settings'
            ),
            {
              name: cleanName,
              email: cleanEmail,
              tier: tier || 'Standard Member',
              role: 'user',
              updatedAt: Date.now()
            },
            { merge: true }
          );
        }
        await signOut(auth);
        await signInAnonymously(auth);
        setUserRole('guest');
        setPendingAuthEmail(cleanEmail);
        showToast(
          'Details saved! Now sign in with your registered credentials.',
          'emerald'
        );
        if (stayInDrawer) {
          onSuccess?.();
        } else {
          navigate('/login');
        }
        return true;
      }

      const existingUsers = safeReadStorage(LOCAL_USERS_KEY, []);
      if (existingUsers.some((u) => u.email === cleanEmail)) {
        setAuthError('This email is already registered. Please sign in.');
        return false;
      }

      const newUser = {
        uid: `LOCAL-USER-${Math.random().toString(36).slice(2, 8).toUpperCase()}`,
        displayName: cleanName,
        email: cleanEmail,
        password,
        tier: tier || 'Standard Member',
        role: 'user',
        isAnonymous: false,
        createdAt: Date.now()
      };

      safeWriteStorage(LOCAL_USERS_KEY, [...existingUsers, newUser]);

      if (cart.length > 0) {
        safeWriteStorage(getLocalUserDataKey(newUser.uid, 'cart'), cart);
      }
      safeWriteStorage(getLocalUserDataKey(newUser.uid, 'profile'), {
        name: cleanName,
        email: cleanEmail,
        tier: newUser.tier,
        role: 'user'
      });

      setPendingAuthEmail(cleanEmail);
      showToast(
        'Details saved! Now sign in with your email and password.',
        'emerald'
      );
      if (stayInDrawer) {
        onSuccess?.();
      } else {
        navigate('/login');
      }
      return true;
    } catch (err) {
      setAuthError(err?.message || 'Registration failed.');
      return false;
    } finally {
      setAuthLoading(false);
    }
  };

  const handleLogin = async (
    { email, password },
    { stayInDrawer = false, onSuccess, onNeedRegister } = {}
  ) => {
    const cleanEmail = (email || '').trim().toLowerCase();
    if (!cleanEmail || !password) {
      setAuthError('Please enter both email and password.');
      return false;
    }

    const isTargetAdmin = ADMIN_EMAILS.includes(cleanEmail);

    setAuthLoading(true);
    setAuthError('');
    try {
      if (isFirebaseConfigured && auth) {
        try {
          const cred = await signInWithEmailAndPassword(
            auth,
            cleanEmail,
            password
          );
          if (isTargetAdmin) {
            setUserRole('admin');
            setPendingAuthEmail('');
            showToast('Admin signed in successfully.', 'emerald');
            if (stayInDrawer) {
              onSuccess?.();
            } else {
              navigate('/');
            }
            return true;
          }
          setUserRole('user');
          setPendingAuthEmail('');
          showToast(
            `Signed in as ${cred.user.displayName || cleanEmail}`,
            'emerald'
          );
          if (stayInDrawer) {
            onSuccess?.();
          } else {
            navigate('/');
          }
          return true;
        } catch (fbErr) {
          if (!isTargetAdmin && fbErr?.code === 'auth/user-not-found') {
            setPendingAuthEmail((email || '').trim());
            setAuthError(
              'No account found for this email. Please register your details first.'
            );
            showToast(
              stayInDrawer
                ? 'Account not found. Switched to Register tab.'
                : 'Account not found. Redirecting to Register...',
              'amber'
            );
            if (stayInDrawer) {
              onNeedRegister?.();
            } else {
              navigate('/register');
            }
            return false;
          }
          throw fbErr;
        }
      }

      // Admin login through the single Sign In page
      if (isTargetAdmin) {
        if (password !== DEFAULT_ADMIN_PASS) {
          setAuthError('Incorrect admin password.');
          return false;
        }

        const adminSession = {
          uid: 'LOCAL-ADMIN-01',
          displayName: 'Store Admin',
          email: 'Admin@gmail.com',
          tier: 'Administrator',
          role: 'admin',
          isAnonymous: false
        };
        safeWriteStorage(LOCAL_SESSION_KEY, adminSession);
        setUser(adminSession);
        setUserRole('admin');
        setProfileName(adminSession.displayName);
        setProfileEmail(adminSession.email);
        setProfileTier(adminSession.tier);
        setPendingAuthEmail('');
        showToast('Admin signed in! Store controls unlocked.', 'emerald');
        if (stayInDrawer) {
          onSuccess?.();
        } else {
          navigate('/');
        }
        return true;
      }

      // User login through the same Sign In page
      const existingUsers = safeReadStorage(LOCAL_USERS_KEY, []);
      const userByEmail = existingUsers.find((u) => u.email === cleanEmail);

      if (!userByEmail) {
        setPendingAuthEmail((email || '').trim());
        setAuthError(
          'Account not found. Please enter your details below and save, then sign in.'
        );
        showToast(
          stayInDrawer
            ? 'Not registered yet. Switched to Register tab.'
            : 'Not registered yet. Redirecting to Register...',
          'amber'
        );
        if (stayInDrawer) {
          onNeedRegister?.();
        } else {
          navigate('/register');
        }
        return false;
      }

      if (userByEmail.password !== password) {
        setAuthError('Incorrect password. Please check your password and retry.');
        return false;
      }

      const sessionObj = {
        uid: userByEmail.uid,
        displayName: userByEmail.displayName,
        email: userByEmail.email,
        tier: userByEmail.tier || 'Standard Member',
        role: 'user',
        isAnonymous: false
      };
      safeWriteStorage(LOCAL_SESSION_KEY, sessionObj);

      setUser(sessionObj);
      setUserRole('user');
      setProfileName(userByEmail.displayName);
      setProfileEmail(userByEmail.email);
      setProfileTier(sessionObj.tier);
      setShippingInfo((prev) => ({
        ...prev,
        fullName: userByEmail.displayName,
        email: userByEmail.email
      }));
      setPendingAuthEmail('');

      showToast(`Welcome back, ${userByEmail.displayName}!`, 'emerald');
      if (stayInDrawer) {
        onSuccess?.();
      } else {
        navigate('/');
      }
      return true;
    } catch (err) {
      setAuthError(err?.message || 'Sign in failed.');
      return false;
    } finally {
      setAuthLoading(false);
    }
  };

  const handleAdminLogin = async ({ email, password }) => {
    return handleLogin({ email, password });
  };

  const handleAdminDemoLogin = async () => {
    return handleLogin({
      email: DEFAULT_ADMIN_EMAIL,
      password: DEFAULT_ADMIN_PASS
    });
  };

  const handleDemoLogin = async () => {
    setAuthError('');
    if (isFirebaseConfigured && auth) {
      try {
        setAuthLoading(true);
        await signInAnonymously(auth);
        setUserRole('guest');
        showToast('Signed in via guest session.', 'cyan');
        navigate('/');
        return true;
      } catch (err) {
        setAuthError(err?.message || 'Demo sign-in failed.');
        return false;
      } finally {
        setAuthLoading(false);
      }
    }

    const demoSession = {
      uid: 'LOCAL-USER-DEMO01',
      displayName: 'Rahul Sharma',
      email: 'customer@krishna.io',
      tier: 'Standard Member',
      role: 'user',
      isAnonymous: false
    };
    safeWriteStorage(LOCAL_SESSION_KEY, demoSession);
    if (cart.length > 0) {
      safeWriteStorage(getLocalUserDataKey(demoSession.uid, 'cart'), cart);
    }
    setUser(demoSession);
    setUserRole('user');
    setProfileName(demoSession.displayName);
    setProfileEmail(demoSession.email);
    setProfileTier(demoSession.tier);
    showToast('Signed in with demo customer account.', 'emerald');
    navigate('/');
    return true;
  };

  const handleLogout = async ({ stayInDrawer = false, onSuccess } = {}) => {
    setAdminStudioOpen(false);
    if (isFirebaseConfigured && auth) {
      try {
        await signOut(auth);
        await signInAnonymously(auth);
      } catch (err) {
        console.error('Sign out error:', err);
      }
      setUserRole('guest');
      showToast('Signed out.', 'slate');
      if (stayInDrawer) {
        onSuccess?.();
      } else {
        navigate('/login');
      }
      return;
    }

    const guestSession = {
      uid: `LOCAL-GUEST-${Math.random().toString(36).slice(2, 8).toUpperCase()}`,
      displayName: 'Guest User',
      email: 'guest@krishna.io',
      tier: 'Standard Member',
      role: 'guest',
      isAnonymous: true
    };
    safeWriteStorage(LOCAL_SESSION_KEY, guestSession);
    setUser(guestSession);
    setUserRole('guest');
    setProfileName(guestSession.displayName);
    setProfileEmail(guestSession.email);
    setProfileTier(guestSession.tier);
    showToast('Signed out successfully.', 'slate');
    if (stayInDrawer) {
      onSuccess?.();
    } else {
      navigate('/login');
    }
  };

  const openAdminStudio = useCallback(() => {
    if (!isAdmin) {
      showToast(
        'Admin sign-in is required to open Admin Console.',
        'amber'
      );
      navigate('/login');
      return;
    }
    setAdminStudioOpen(true);
  }, [isAdmin, navigate, showToast]);

  // Deal countdown timer
  useEffect(() => {
    const interval = setInterval(() => {
      setSecondsLeft((prev) => (prev <= 1 ? 8 * 3600 : prev - 1));
    }, 1000);
    return () => clearInterval(interval);
  }, []);

  const formattedCountdown = useMemo(() => {
    const hrs = String(Math.floor(secondsLeft / 3600)).padStart(2, '0');
    const mins = String(Math.floor((secondsLeft % 3600) / 60)).padStart(2, '0');
    const secs = String(secondsLeft % 60).padStart(2, '0');
    return { hrs, mins, secs };
  }, [secondsLeft]);

  // Search across all categories when query changes
  const handleSearchChange = useCallback((value) => {
    setSearchQuery(value);
    if (String(value || '').trim()) {
      setCurrentCategory('all');
    }
  }, []);

  // Instant product suggestions across all inventory for search preview
  const searchResultsPreview = useMemo(() => {
    if (!searchQuery.trim()) return [];
    return products.filter((p) => matchesProductQuery(p, searchQuery));
  }, [products, searchQuery]);

  // Filtered and sorted catalog
  const filteredProducts = useMemo(() => {
    let list = products.filter((p) => {
      const matchesCat =
        currentCategory === 'all' || p.category === currentCategory;
      const matchesSearch = matchesProductQuery(p, searchQuery);
      return matchesCat && matchesSearch;
    });

    if (sortBy === 'price-low') {
      list = [...list].sort((a, b) => Number(a.price) - Number(b.price));
    } else if (sortBy === 'price-high') {
      list = [...list].sort((a, b) => Number(b.price) - Number(a.price));
    } else if (sortBy === 'rating') {
      list = [...list].sort(
        (a, b) => Number(b.rating || 5) - Number(a.rating || 5)
      );
    }
    return list;
  }, [products, currentCategory, searchQuery, sortBy]);

  const flagshipProduct = useMemo(() => {
    return (
      products.find((p) => p.sku === 'AETH-SNX1') ||
      products[0] ||
      INITIAL_PRODUCTS[0]
    );
  }, [products]);

  const flashDealProduct = useMemo(() => {
    return (
      products.find((p) => p.sku === 'AETH-NBP16') ||
      products[1] ||
      INITIAL_PRODUCTS[1]
    );
  }, [products]);

  // Cart and wishlist operations
  const handleAddToCart = async (
    product,
    chosenColor = null,
    chosenVariant = null
  ) => {
    if (!user || !product) return;
    if (product.stock !== undefined && product.stock <= 0) {
      showToast(`${product.name} is currently out of stock.`, 'pink');
      return;
    }

    const productId = product.id || product.sku;
    const color =
      chosenColor || (product.colorNames && product.colorNames[0]) || 'Standard';
    const variant =
      chosenVariant || (product.variants && product.variants[0]) || 'Base Edition';

    if (!isFirebaseConfigured || !db) {
      const existingIdx = cart.findIndex(
        (item) =>
          item.productId === productId &&
          item.color === color &&
          item.variant === variant
      );
      let nextCart;
      if (existingIdx >= 0) {
        nextCart = cart.map((item, idx) =>
          idx === existingIdx ? { ...item, qty: item.qty + 1 } : item
        );
      } else {
        nextCart = [
          ...cart,
          {
            docId: `cart-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
            productId,
            name: product.name,
            price: Number(product.price),
            image: product.image,
            color,
            variant,
            qty: 1,
            addedAt: Date.now()
          }
        ];
      }
      setCart(nextCart);
      safeWriteStorage(getLocalUserDataKey(user.uid, 'cart'), nextCart);
      showToast(`Added ${product.name} to your cart`, 'cyan');
      return;
    }

    try {
      const cartCol = collection(
        db,
        'artifacts',
        appId,
        'users',
        user.uid,
        'cart'
      );
      const existing = cart.find(
        (item) =>
          item.productId === productId &&
          item.color === color &&
          item.variant === variant
      );

      if (existing) {
        const itemRef = doc(
          db,
          'artifacts',
          appId,
          'users',
          user.uid,
          'cart',
          existing.docId
        );
        await updateDoc(itemRef, { qty: existing.qty + 1 });
      } else {
        await addDoc(cartCol, {
          productId,
          name: product.name,
          price: Number(product.price),
          image: product.image,
          color,
          variant,
          qty: 1,
          addedAt: Date.now()
        });
      }

      showToast(`Added ${product.name} to your cart`, 'cyan');
    } catch (err) {
      console.error('Add to cart error:', err);
      showToast('Could not update cart. Please retry.', 'pink');
    }
  };

  const handleUpdateCartQty = async (item, delta) => {
    if (!user) return;
    const nextQty = item.qty + delta;

    if (!isFirebaseConfigured || !db) {
      const nextCart =
        nextQty <= 0
          ? cart.filter((c) => c.docId !== item.docId)
          : cart.map((c) =>
              c.docId === item.docId ? { ...c, qty: nextQty } : c
            );
      setCart(nextCart);
      safeWriteStorage(getLocalUserDataKey(user.uid, 'cart'), nextCart);
      return;
    }

    const itemRef = doc(
      db,
      'artifacts',
      appId,
      'users',
      user.uid,
      'cart',
      item.docId
    );
    if (nextQty <= 0) {
      await deleteDoc(itemRef);
    } else {
      await updateDoc(itemRef, { qty: nextQty });
    }
  };

  const handleRemoveCartItem = async (docId) => {
    if (!user) return;

    if (!isFirebaseConfigured || !db) {
      const nextCart = cart.filter((c) => c.docId !== docId);
      setCart(nextCart);
      safeWriteStorage(getLocalUserDataKey(user.uid, 'cart'), nextCart);
      return;
    }

    await deleteDoc(
      doc(db, 'artifacts', appId, 'users', user.uid, 'cart', docId)
    );
  };

  const handleToggleWishlist = async (product) => {
    if (!user || !product) return;
    const productId = product.id || product.sku;
    const isSaved = wishlist.includes(productId);

    if (!isFirebaseConfigured || !db) {
      const nextWishlist = isSaved
        ? wishlist.filter((id) => id !== productId)
        : [...wishlist, productId];
      setWishlist(nextWishlist);
      safeWriteStorage(getLocalUserDataKey(user.uid, 'wishlist'), nextWishlist);
      showToast(
        isSaved
          ? `Removed ${product.name} from wishlist`
          : `Saved ${product.name} to your wishlist`,
        isSaved ? 'slate' : 'pink'
      );
      return;
    }

    const wishDocRef = doc(
      db,
      'artifacts',
      appId,
      'users',
      user.uid,
      'wishlist',
      productId
    );

    try {
      if (isSaved) {
        await deleteDoc(wishDocRef);
        showToast(`Removed ${product.name} from wishlist`, 'slate');
      } else {
        await setDoc(wishDocRef, {
          productId,
          savedAt: Date.now()
        });
        showToast(`Saved ${product.name} to your wishlist`, 'pink');
      }
    } catch (err) {
      console.error('Wishlist error:', err);
    }
  };

  // Product comparison list (up to 3 items)
  const handleToggleCompare = (product) => {
    const productId = product.id || product.sku;
    setCompareIds((prev) => {
      if (prev.includes(productId)) {
        return prev.filter((id) => id !== productId);
      }
      if (prev.length >= 3) {
        showToast('Comparison matrix supports up to 3 devices at once.', 'amber');
        return prev;
      }
      showToast(`Added ${product.name} to comparison`, 'purple');
      return [...prev, productId];
    });
  };

  const comparedProducts = useMemo(() => {
    return compareIds
      .map((id) => products.find((p) => (p.id || p.sku) === id))
      .filter(Boolean);
  }, [compareIds, products]);

  // Quick view modal and product reviews
  const openQuickView = (product) => {
    setQuickViewProduct(product);
    setSelectedColorIdx(0);
    setSelectedVariantIdx(0);
    setReviewRating(5);
    setReviewComment('');
  };

  const activeQuickViewProduct = useMemo(() => {
    if (!quickViewProduct) return null;
    const targetId = quickViewProduct.id || quickViewProduct.sku;
    return (
      products.find((p) => (p.id || p.sku) === targetId) || quickViewProduct
    );
  }, [quickViewProduct, products]);

  const productReviews = useMemo(() => {
    if (!activeQuickViewProduct) return [];
    const targetId = activeQuickViewProduct.id || activeQuickViewProduct.sku;
    return reviews.filter((r) => r.productId === targetId);
  }, [reviews, activeQuickViewProduct]);

  const handleSubmitReview = async (e) => {
    e.preventDefault();
    if (!user || !activeQuickViewProduct || !reviewComment.trim()) return;
    setSubmittingReview(true);

    const targetId = activeQuickViewProduct.id || activeQuickViewProduct.sku;
    const currentCount = Number(activeQuickViewProduct.reviewsCount || 1);
    const currentRating = Number(activeQuickViewProduct.rating || 5);
    const newAvg = Number(
      (
        (currentRating * currentCount + Number(reviewRating)) /
        (currentCount + 1)
      ).toFixed(1)
    );

    if (!isFirebaseConfigured || !db) {
      const newRev = {
        id: `rev-${Date.now()}`,
        productId: targetId,
        productName: activeQuickViewProduct.name,
        author: profileName || 'Verified Buyer',
        rating: Number(reviewRating),
        comment: reviewComment.trim(),
        createdAt: Date.now()
      };
      const nextReviews = [newRev, ...reviews];
      const nextProducts = products.map((p) =>
        (p.id || p.sku) === targetId
          ? { ...p, rating: newAvg, reviewsCount: currentCount + 1 }
          : p
      );
      setReviews(nextReviews);
      setProducts(nextProducts);
      safeWriteStorage(LOCAL_REVIEWS_KEY, nextReviews);
      safeWriteStorage(LOCAL_PRODUCTS_KEY, nextProducts);
      setReviewComment('');
      setSubmittingReview(false);
      showToast('Review published.', 'emerald');
      return;
    }

    try {
      const reviewsCol = collection(
        db,
        'artifacts',
        appId,
        'public',
        'data',
        'reviews'
      );
      await addDoc(reviewsCol, {
        productId: targetId,
        productName: activeQuickViewProduct.name,
        author: profileName || 'Verified Buyer',
        rating: Number(reviewRating),
        comment: reviewComment.trim(),
        createdAt: Date.now()
      });

      const prodRef = doc(
        db,
        'artifacts',
        appId,
        'public',
        'data',
        'products',
        targetId
      );

      await updateDoc(prodRef, {
        rating: newAvg,
        reviewsCount: currentCount + 1
      });

      setReviewComment('');
      showToast('Review published.', 'emerald');
    } catch (err) {
      console.error('Review submit error:', err);
      showToast('Failed to submit review.', 'pink');
    } finally {
      setSubmittingReview(false);
    }
  };

  // Cart totals and checkout
  const cartTotals = useMemo(() => {
    const subtotal = cart.reduce(
      (sum, item) => sum + Number(item.price) * Number(item.qty),
      0
    );
    const totalItems = cart.reduce((sum, item) => sum + Number(item.qty), 0);
    const discount = subtotal * promoDiscountRate;
    const taxedBase = Math.max(0, subtotal - discount);
    const tax = taxedBase * 0.08;
    const shipping = subtotal >= 500 || subtotal === 0 ? 0 : 25;
    const grandTotal = taxedBase + tax + shipping;

    return {
      subtotal,
      totalItems,
      discount,
      tax,
      shipping,
      grandTotal
    };
  }, [cart, promoDiscountRate]);

  const handleApplyPromo = () => {
    const code = promoInput.trim().toUpperCase();
    if (code === 'KRISHNA15' || code === 'AETHER15') {
      setPromoDiscountRate(0.15);
      showToast(`Promo ${code} applied: 15% off.`, 'emerald');
    } else {
      showToast('Invalid promo code. Try KRISHNA15.', 'pink');
    }
  };

  const handlePlaceOrder = async (e) => {
    e.preventDefault();
    if (!user || cart.length === 0) return;
    setProcessingOrder(true);
    const orderNumber = `KRN-${Math.floor(100000 + Math.random() * 900000)}`;

    if (!isFirebaseConfigured || !db) {
      const newOrder = {
        id: `ord-${Date.now()}`,
        orderNumber,
        customerId: user.uid,
        customerName: shippingInfo.fullName || profileName,
        customerEmail: shippingInfo.email || profileEmail,
        items: cart.map((c) => ({
          productId: c.productId,
          name: c.name,
          price: c.price,
          qty: c.qty,
          color: c.color,
          variant: c.variant,
          image: c.image
        })),
        subtotal: cartTotals.subtotal,
        discount: cartTotals.discount,
        tax: cartTotals.tax,
        shipping: cartTotals.shipping,
        total: cartTotals.grandTotal,
        shippingInfo,
        status: ORDER_STATUS_STAGES[1],
        statusStep: 1,
        createdAt: Date.now()
      };

      const nextOrders = [newOrder, ...orders];
      const existingAllOrders = safeReadStorage(LOCAL_ALL_ORDERS_KEY, []);
      const nextAllOrders = [newOrder, ...existingAllOrders];
      const nextProducts = products.map((p) => {
        const boughtQty = cart
          .filter((ci) => ci.productId === (p.id || p.sku))
          .reduce((acc, ci) => acc + Number(ci.qty), 0);
        if (!boughtQty) return p;
        return {
          ...p,
          stock: Math.max(0, Number(p.stock || 0) - boughtQty)
        };
      });

      setOrders(nextOrders);
      if (isAdmin) {
        setAdminOrders(nextAllOrders);
      }
      setProducts(nextProducts);
      setCart([]);
      safeWriteStorage(getLocalUserDataKey(user.uid, 'orders'), nextOrders);
      safeWriteStorage(LOCAL_ALL_ORDERS_KEY, nextAllOrders);
      safeWriteStorage(LOCAL_PRODUCTS_KEY, nextProducts);
      safeWriteStorage(getLocalUserDataKey(user.uid, 'cart'), []);

      setPromoDiscountRate(0);
      setCheckoutOpen(false);
      setCheckoutStep(1);
      setOrdersOpen(true);
      setProcessingOrder(false);
      showToast(`Order ${orderNumber} placed successfully.`, 'emerald');
      return;
    }

    try {
      const batch = writeBatch(db);

      const ordersCol = collection(
        db,
        'artifacts',
        appId,
        'users',
        user.uid,
        'orders'
      );
      const newOrderRef = doc(ordersCol);
      const storeOrderRef = doc(
        db,
        'artifacts',
        appId,
        'public',
        'data',
        'orders',
        newOrderRef.id
      );

      const orderPayload = {
        orderNumber,
        customerId: user.uid,
        customerName: shippingInfo.fullName || profileName,
        customerEmail: shippingInfo.email || profileEmail,
        items: cart.map((c) => ({
          productId: c.productId,
          name: c.name,
          price: c.price,
          qty: c.qty,
          color: c.color,
          variant: c.variant,
          image: c.image
        })),
        subtotal: cartTotals.subtotal,
        discount: cartTotals.discount,
        tax: cartTotals.tax,
        shipping: cartTotals.shipping,
        total: cartTotals.grandTotal,
        shippingInfo,
        status: ORDER_STATUS_STAGES[1],
        statusStep: 1,
        createdAt: Date.now()
      };

      batch.set(newOrderRef, orderPayload);
      batch.set(storeOrderRef, orderPayload);

      cart.forEach((cartItem) => {
        const liveProd = products.find(
          (p) => (p.id || p.sku) === cartItem.productId
        );
        if (liveProd) {
          const prodRef = doc(
            db,
            'artifacts',
            appId,
            'public',
            'data',
            'products',
            liveProd.id
          );
          const updatedStock = Math.max(
            0,
            Number(liveProd.stock || 0) - Number(cartItem.qty)
          );
          batch.update(prodRef, { stock: updatedStock });
        }
      });

      cart.forEach((cartItem) => {
        const cartDocRef = doc(
          db,
          'artifacts',
          appId,
          'users',
          user.uid,
          'cart',
          cartItem.docId
        );
        batch.delete(cartDocRef);
      });

      await batch.commit();

      setPromoDiscountRate(0);
      setCheckoutOpen(false);
      setCheckoutStep(1);
      setOrdersOpen(true);
      showToast(`Order ${orderNumber} placed successfully.`, 'emerald');
    } catch (err) {
      console.error('Order placement error:', err);
      showToast('Error finalizing order. Please retry.', 'pink');
    } finally {
      setProcessingOrder(false);
    }
  };

  const handleUpdateOrderStatus = async (order, targetStep = null) => {
    if (!user || !isAdmin) {
      showToast('Only store admins can update order delivery status.', 'pink');
      return;
    }

    const currentStep = Number(order.statusStep ?? 1);
    const nextStep =
      targetStep !== null
        ? Math.max(0, Math.min(ORDER_STATUS_STAGES.length - 1, Number(targetStep)))
        : Math.min(ORDER_STATUS_STAGES.length - 1, currentStep + 1);
    const nextStatus = ORDER_STATUS_STAGES[nextStep];

    if (!isFirebaseConfigured || !db) {
      const patchOrder = (list) =>
        list.map((o) =>
          o.id === order.id
            ? { ...o, statusStep: nextStep, status: nextStatus }
            : o
        );

      const currentUserOrders = safeReadStorage(
        getLocalUserDataKey(user.uid, 'orders'),
        []
      );
      const updatedUserOrders = patchOrder(currentUserOrders);
      setOrders(updatedUserOrders);
      safeWriteStorage(
        getLocalUserDataKey(user.uid, 'orders'),
        updatedUserOrders
      );

      if (order.customerId && order.customerId !== user.uid) {
        const customerOrders = safeReadStorage(
          getLocalUserDataKey(order.customerId, 'orders'),
          []
        );
        safeWriteStorage(
          getLocalUserDataKey(order.customerId, 'orders'),
          patchOrder(customerOrders)
        );
      }

      const allStored = safeReadStorage(LOCAL_ALL_ORDERS_KEY, []);
      const existsInAll = allStored.some((o) => o.id === order.id);
      const nextAll = existsInAll
        ? patchOrder(allStored)
        : [{ ...order, statusStep: nextStep, status: nextStatus }, ...allStored];
      safeWriteStorage(LOCAL_ALL_ORDERS_KEY, nextAll);
      setAdminOrders(nextAll);
      showToast(`Order ${order.orderNumber} status: ${nextStatus}`, 'cyan');
      return;
    }

    try {
      const storeOrderRef = doc(
        db,
        'artifacts',
        appId,
        'public',
        'data',
        'orders',
        order.id
      );
      await setDoc(
        storeOrderRef,
        {
          statusStep: nextStep,
          status: nextStatus
        },
        { merge: true }
      );

      const ownerId = order.customerId || user.uid;
      const customerOrderRef = doc(
        db,
        'artifacts',
        appId,
        'users',
        ownerId,
        'orders',
        order.id
      );
      await setDoc(
        customerOrderRef,
        {
          statusStep: nextStep,
          status: nextStatus
        },
        { merge: true }
      );
      showToast(`Order ${order.orderNumber} status: ${nextStatus}`, 'cyan');
    } catch (err) {
      console.error('Order status update error:', err);
      showToast('Failed to update delivery status.', 'pink');
    }
  };

  const handleAdvanceOrderStatus = async (order) => {
    await handleUpdateOrderStatus(order, null);
  };

  // Admin inventory management
  const handleSaveAdminProduct = async (e) => {
    e.preventDefault();
    if (!user || !isAdmin) {
      showToast('Admin privileges required to modify inventory.', 'pink');
      return;
    }

    const catObj =
      CATEGORIES.find((c) => c.id === adminForm.category) || CATEGORIES[1];

    const payload = {
      name: adminForm.name.trim(),
      category: adminForm.category,
      categoryLabel: catObj.label,
      price: Number(adminForm.price),
      oldPrice: adminForm.oldPrice ? Number(adminForm.oldPrice) : null,
      stock: Number(adminForm.stock),
      badge: adminForm.badge.trim().toUpperCase() || 'FEATURED',
      badgeType: adminForm.badgeType,
      image:
        adminForm.image.trim() ||
        'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=800&q=80',
      description: adminForm.description.trim(),
      colors: ['#0f172a', '#06b6d4', '#e2e8f0'],
      colorNames: ['Matte Black', 'Ocean Blue', 'Silver'],
      variants: ['Standard Edition', 'Pro Bundle (+$99)'],
      specs: [
        {
          label: adminForm.spec1Label || 'Build',
          value: adminForm.spec1Value || 'Anodized Aluminum'
        },
        {
          label: adminForm.spec2Label || 'Battery',
          value: adminForm.spec2Value || '48 Hours'
        },
        { label: 'Warranty', value: '2-Year Standard' },
        { label: 'Connectivity', value: 'Bluetooth 5.4 / USB-C' }
      ]
    };

    if (!isFirebaseConfigured || !db) {
      let nextProducts;
      if (editingProduct) {
        const targetId = editingProduct.id || editingProduct.sku;
        nextProducts = products.map((p) =>
          (p.id || p.sku) === targetId ? { ...p, ...payload } : p
        );
        showToast(`Updated ${payload.name}.`, 'emerald');
      } else {
        const sku = `KRN-${Math.floor(1000 + Math.random() * 9000)}`;
        nextProducts = [
          {
            ...payload,
            id: sku,
            sku,
            rating: 5.0,
            reviewsCount: 1,
            createdAt: Date.now()
          },
          ...products
        ];
        showToast(`Added ${payload.name} to catalog.`, 'cyan');
      }
      setProducts(nextProducts);
      safeWriteStorage(LOCAL_PRODUCTS_KEY, nextProducts);
      setEditingProduct(null);
      setAdminForm(DEFAULT_ADMIN_FORM);
      return;
    }

    try {
      if (editingProduct) {
        const prodRef = doc(
          db,
          'artifacts',
          appId,
          'public',
          'data',
          'products',
          editingProduct.id
        );
        await updateDoc(prodRef, payload);
        showToast(`Updated ${payload.name}.`, 'emerald');
      } else {
        const productsCol = collection(
          db,
          'artifacts',
          appId,
          'public',
          'data',
          'products'
        );
        await addDoc(productsCol, {
          ...payload,
          sku: `KRN-${Math.floor(1000 + Math.random() * 9000)}`,
          rating: 5.0,
          reviewsCount: 1,
          createdAt: Date.now()
        });
        showToast(`Added ${payload.name} to catalog.`, 'cyan');
      }

      setEditingProduct(null);
      setAdminForm(DEFAULT_ADMIN_FORM);
    } catch (err) {
      console.error('Admin save error:', err);
      showToast('Failed to save hardware item.', 'pink');
    }
  };

  const handleEditProductClick = (product) => {
    setEditingProduct(product);
    setAdminForm({
      name: product.name,
      category: product.category,
      price: product.price,
      oldPrice: product.oldPrice || '',
      stock: product.stock ?? 10,
      badge: product.badge || 'FEATURED',
      badgeType: product.badgeType || 'cyan',
      image: product.image,
      description: product.description,
      spec1Label: product.specs?.[0]?.label || 'Build',
      spec1Value: product.specs?.[0]?.value || 'Anodized Aluminum',
      spec2Label: product.specs?.[1]?.label || 'Battery',
      spec2Value: product.specs?.[1]?.value || '48 Hours'
    });
  };

  const handleQuickStockAdjust = async (product, delta) => {
    if (!user || !isAdmin) {
      showToast('Admin privileges required.', 'pink');
      return;
    }
    const targetId = product.id || product.sku;
    const nextStock = Math.max(0, Number(product.stock || 0) + delta);

    if (!isFirebaseConfigured || !db) {
      const nextProducts = products.map((p) =>
        (p.id || p.sku) === targetId ? { ...p, stock: nextStock } : p
      );
      setProducts(nextProducts);
      safeWriteStorage(LOCAL_PRODUCTS_KEY, nextProducts);
      return;
    }

    const prodRef = doc(
      db,
      'artifacts',
      appId,
      'public',
      'data',
      'products',
      product.id
    );
    await updateDoc(prodRef, { stock: nextStock });
  };

  const handleDeleteProduct = async (product) => {
    if (!user || !isAdmin) {
      showToast('Admin privileges required.', 'pink');
      return;
    }
    const targetId = product.id || product.sku;

    if (!isFirebaseConfigured || !db) {
      const nextProducts = products.filter((p) => (p.id || p.sku) !== targetId);
      setProducts(nextProducts);
      safeWriteStorage(LOCAL_PRODUCTS_KEY, nextProducts);
      showToast(`Deleted ${product.name} from live catalog.`, 'pink');
      return;
    }

    const prodRef = doc(
      db,
      'artifacts',
      appId,
      'public',
      'data',
      'products',
      product.id
    );
    await deleteDoc(prodRef);
    showToast(`Deleted ${product.name} from live catalog.`, 'pink');
  };

  // User profile save
  const handleSaveProfile = async (e) => {
    e.preventDefault();
    if (!user) return;

    if (!isFirebaseConfigured || !db || !auth) {
      const updatedSession = {
        ...user,
        displayName: profileName,
        email: profileEmail,
        tier: profileTier
      };
      safeWriteStorage(LOCAL_SESSION_KEY, updatedSession);
      safeWriteStorage(getLocalUserDataKey(user.uid, 'profile'), {
        name: profileName,
        email: profileEmail,
        tier: profileTier,
        updatedAt: Date.now()
      });
      setUser(updatedSession);
      setShippingInfo((prev) => ({
        ...prev,
        fullName: profileName,
        email: profileEmail
      }));
      showToast('Profile saved.', 'emerald');
      setAccountOpen(false);
      return;
    }

    try {
      await updateProfile(user, { displayName: profileName });
      const profileRef = doc(
        db,
        'artifacts',
        appId,
        'users',
        user.uid,
        'profile',
        'settings'
      );
      await setDoc(
        profileRef,
        {
          name: profileName,
          email: profileEmail,
          tier: profileTier,
          updatedAt: Date.now()
        },
        { merge: true }
      );
      setShippingInfo((prev) => ({
        ...prev,
        fullName: profileName,
        email: profileEmail
      }));
      showToast('Profile saved.', 'emerald');
      setAccountOpen(false);
    } catch (err) {
      console.error('Profile save error:', err);
      showToast('Failed to update profile.', 'pink');
    }
  };

  // Hero card tilt handlers
  const handleHeroMouseMove = (e) => {
    if (!heroCardRef.current) return;
    const rect = heroCardRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const centerX = rect.width / 2;
    const centerY = rect.height / 2;
    const rotateX = ((y - centerY) / centerY) * -8;
    const rotateY = ((x - centerX) / centerX) * 8;
    setTiltStyle({
      transform: `rotateX(${rotateX}deg) rotateY(${rotateY}deg)`
    });
  };

  const handleHeroMouseLeave = () => {
    setTiltStyle({ transform: 'rotateX(0deg) rotateY(0deg)' });
  };

  // Voice search (Web Speech API)
  const handleVoiceSearch = () => {
    const SpeechRecognition =
      typeof window !== 'undefined' &&
      (window.SpeechRecognition || window.webkitSpeechRecognition);

    if (!SpeechRecognition) {
      showToast(
        'Voice recognition is not supported in this browser. Try Chrome or Edge.',
        'amber'
      );
      return;
    }

    if (isListeningVoice && recognitionRef.current) {
      recognitionRef.current.stop();
      setIsListeningVoice(false);
      return;
    }

    try {
      const recognition = new SpeechRecognition();
      recognition.lang = 'en-US';
      recognition.interimResults = false;
      recognition.maxAlternatives = 1;

      recognition.onstart = () => {
        setIsListeningVoice(true);
        showToast(
          'Listening... Speak product name (e.g., "Mobile", "CC Camera", "Pen")',
          'cyan'
        );
      };

      recognition.onresult = (event) => {
        const transcript = event.results?.[0]?.[0]?.transcript || '';
        if (transcript) {
          handleSearchChange(transcript);
          showToast(`Voice search: "${transcript}"`, 'emerald');
          if (currentPath !== '/' && currentPath !== '/catalog') {
            navigate('/#catalog');
          } else {
            const catalogEl = document.getElementById('catalog');
            if (catalogEl) {
              catalogEl.scrollIntoView({ behavior: 'smooth' });
            }
          }
        }
      };

      recognition.onerror = (event) => {
        setIsListeningVoice(false);
        if (event.error !== 'aborted') {
          showToast(
            'Voice input could not capture audio. Please try again.',
            'pink'
          );
        }
      };

      recognition.onend = () => {
        setIsListeningVoice(false);
      };

      recognitionRef.current = recognition;
      recognition.start();
    } catch (err) {
      setIsListeningVoice(false);
      showToast('Unable to access microphone.', 'pink');
    }
  };

  // Product assistant (Gemini API with local search fallback)
  useEffect(() => {
    if (aiAssistantOpen && aiChatEndRef.current) {
      aiChatEndRef.current.scrollIntoView({ behavior: 'smooth' });
    }
  }, [aiMessages, aiAssistantOpen]);

  const handleSendAiMessage = async (e, customPrompt = null) => {
    if (e) e.preventDefault();
    const promptText = (customPrompt || aiInput).trim();
    if (!promptText || aiLoading) return;

    const userMsg = {
      id: `u-${Date.now()}`,
      role: 'user',
      text: promptText
    };
    setAiMessages((prev) => [...prev, userMsg]);
    setAiInput('');
    setAiLoading(true);

    const catalogContext = products
      .map(
        (p) =>
          `SKU: ${p.sku} | Name: ${p.name} | Category: ${p.categoryLabel} | Price: $${p.price} | Stock: ${p.stock} | Specs: ${(
            p.specs || []
          )
            .map((s) => `${s.label}: ${s.value}`)
            .join(', ')}`
      )
      .join('\n');

    const systemPrompt = `You are the Krishna ElectroHub Product Assistant. Recommend real items from our inventory below based on the shopper's question. Be concise and helpful.
CATALOG:
${catalogContext}

At the end of your response, if you recommend specific items, include a single line formatted as:
RECOMMENDED_SKUS: SKU1, SKU2`;

    const apiKey = geminiApiKey;
    const apiUrl = `https://generativelanguage.googleapis.com/v1beta/models/gemini-3-flash-preview:generateContent?key=${apiKey}`;

    const payload = {
      contents: [{ parts: [{ text: promptText }] }],
      systemInstruction: {
        parts: [{ text: systemPrompt }]
      }
    };

    let responseText = '';
    const delays = [1000, 2000, 4000];

    if (apiKey) {
      for (let attempt = 0; attempt <= delays.length; attempt++) {
        try {
          const res = await fetch(apiUrl, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(payload)
          });
          if (!res.ok) throw new Error(`HTTP ${res.status}`);
          const data = await res.json();
          responseText =
            data?.candidates?.[0]?.content?.parts?.[0]?.text || '';
          if (responseText) break;
        } catch (err) {
          if (attempt < delays.length) {
            await new Promise((r) => setTimeout(r, delays[attempt]));
          }
        }
      }
    }

    if (!responseText) {
      const qLower = promptText.toLowerCase();
      const matched = products.filter(
        (p) =>
          p.name.toLowerCase().includes(qLower) ||
          p.categoryLabel.toLowerCase().includes(qLower) ||
          (qLower.includes('mobile') && p.category === 'mobiles') ||
          (qLower.includes('phone') && p.category === 'mobiles') ||
          (qLower.includes('camera') && p.category === 'security') ||
          (qLower.includes('cc') && p.category === 'security') ||
          (qLower.includes('pen') && p.category === 'pens') ||
          (qLower.includes('stylus') && p.category === 'pens') ||
          (qLower.includes('audio') && p.category === 'audio') ||
          (qLower.includes('laptop') && p.category === 'laptops') ||
          (qLower.includes('watch') && p.category === 'wearables') ||
          (qLower.includes('drone') && p.category === 'drones')
      );
      const picks =
        matched.length > 0 ? matched.slice(0, 2) : products.slice(0, 2);
      responseText = `Here are matching options from our catalog: ${picks
        .map((p) => `${p.name} ($${p.price})`)
        .join(
          ' and '
        )}.\nRECOMMENDED_SKUS: ${picks
        .map((p) => p.sku)
        .join(', ')}`;
    }

    let cleanText = responseText;
    let recommendedSkus = [];
    const skuMatch = responseText.match(/RECOMMENDED_SKUS:\s*([^\n]+)/i);
    if (skuMatch) {
      cleanText = responseText.replace(skuMatch[0], '').trim();
      recommendedSkus = skuMatch[1]
        .split(',')
        .map((s) => s.trim())
        .filter(Boolean);
    }

    setAiMessages((prev) => [
      ...prev,
      {
        id: `a-${Date.now()}`,
        role: 'assistant',
        text: cleanText,
        recommendedSkus
      }
    ]);
    setAiLoading(false);
  };

  const value = {
    currentPath,
    navigate,
    isFirebaseConfigured,
    isRegisteredUser,
    userRole,
    isAdmin,
    openAdminStudio,
    activeThemeId,
    setActiveThemeId,
    theme,
    user,
    authReady,
    authLoading,
    authError,
    setAuthError,
    pendingAuthEmail,
    setPendingAuthEmail,
    profileName,
    setProfileName,
    profileEmail,
    setProfileEmail,
    profileTier,
    setProfileTier,
    handleRegister,
    handleLogin,
    handleAdminLogin,
    handleAdminDemoLogin,
    handleDemoLogin,
    handleLogout,
    products,
    loadingProducts,
    cart,
    wishlist,
    orders,
    adminOrders,
    ORDER_STATUS_STAGES,
    reviews,
    currentCategory,
    setCurrentCategory,
    searchQuery,
    setSearchQuery,
    handleSearchChange,
    searchResultsPreview,
    sortBy,
    setSortBy,
    mobileSearchOpen,
    setMobileSearchOpen,
    quickViewProduct,
    setQuickViewProduct,
    activeQuickViewProduct,
    selectedColorIdx,
    setSelectedColorIdx,
    selectedVariantIdx,
    setSelectedVariantIdx,
    cartOpen,
    setCartOpen,
    wishlistOpen,
    setWishlistOpen,
    ordersOpen,
    setOrdersOpen,
    accountOpen,
    setAccountOpen,
    adminStudioOpen,
    setAdminStudioOpen,
    checkoutOpen,
    setCheckoutOpen,
    compareOpen,
    setCompareOpen,
    compareIds,
    setCompareIds,
    comparedProducts,
    promoInput,
    setPromoInput,
    promoDiscountRate,
    setPromoDiscountRate,
    formattedCountdown,
    heroCardRef,
    tiltStyle,
    handleHeroMouseMove,
    handleHeroMouseLeave,
    toasts,
    showToast,
    dismissToast,
    reviewRating,
    setReviewRating,
    reviewComment,
    setReviewComment,
    submittingReview,
    productReviews,
    handleSubmitReview,
    isListeningVoice,
    handleVoiceSearch,
    aiAssistantOpen,
    setAiAssistantOpen,
    aiInput,
    setAiInput,
    aiLoading,
    aiMessages,
    aiChatEndRef,
    handleSendAiMessage,
    editingProduct,
    setEditingProduct,
    adminForm,
    setAdminForm,
    checkoutStep,
    setCheckoutStep,
    shippingInfo,
    setShippingInfo,
    processingOrder,
    filteredProducts,
    flagshipProduct,
    flashDealProduct,
    cartTotals,
    handleAddToCart,
    handleUpdateCartQty,
    handleRemoveCartItem,
    handleToggleWishlist,
    handleToggleCompare,
    openQuickView,
    handleApplyPromo,
    handlePlaceOrder,
    handleUpdateOrderStatus,
    handleAdvanceOrderStatus,
    handleSaveAdminProduct,
    handleEditProductClick,
    handleQuickStockAdjust,
    handleDeleteProduct,
    handleSaveProfile
  };

  return (
    <StoreContext.Provider value={value}>{children}</StoreContext.Provider>
  );
}

export function useStore() {
  const ctx = useContext(StoreContext);
  if (!ctx) {
    throw new Error('useStore must be used inside a StoreProvider');
  }
  return ctx;
}
