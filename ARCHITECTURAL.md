# ARCHITECTURAL.md - Ecommerce Clothing Platform Architecture

> Technical architecture for a modern, scalable ecommerce clothing platform with placeholder integrations for Shopify, Stripe, and PostgreSQL.

---

## Overview

This document outlines the frontend architecture and integration strategy for the TRIVU-inspired ecommerce platform. The system is designed to be modular, with clear separation between UI components, state management, and external service integrations.

```
┌─────────────────────────────────────────────────────────────────┐
│                        Client Browser                            │
└─────────────────────────────────────────────────────────────────┘
                                │
                                ▼
┌─────────────────────────────────────────────────────────────────┐
│                      React Application                           │
│  ┌─────────────┐  ┌─────────────┐  ┌─────────────────────────┐  │
│  │   Pages     │  │ Components  │  │ Context Providers       │  │
│  │  ────────   │  │  ────────   │  │  ────────────────────   │  │
│  │  Home       │  │  Navbar     │  │  CartContext            │  │
│  │  Shop       │  │  ProductCard│  │  UserContext            │  │
│  │  Product    │  │  CartDrawer │  │  WishlistContext        │  │
│  │  Cart       │  │  Footer     │  │  FilterContext          │  │
│  │  Checkout   │  │  Hero       │  │                         │  │
│  │  Account    │  │  ...        │  │                         │  │
│  └─────────────┘  └─────────────┘  └─────────────────────────┘  │
│                                │                                  │
│                                ▼                                  │
│  ┌───────────────────────────────────────────────────────────┐   │
│  │                    Service Layer                           │   │
│  │  ┌──────────────┐ ┌──────────────┐ ┌───────────────────┐  │   │
│  │  │ shopifyApi   │ │ stripeApi    │ │ databaseApi       │  │   │
│  │  │ ──────────── │ │ ──────────── │ │ ───────────────── │  │   │
│  │  │ products     │ │ checkout     │ │ users             │  │   │
│  │  │ collections  │ │ payments     │ │ orders            │  │   │
│  │  │ variants     │ │ subscriptions│ │ wishlist          │  │   │
│  │  └──────────────┘ └──────────────┘ └───────────────────┘  │   │
│  └───────────────────────────────────────────────────────────┘   │
└─────────────────────────────────────────────────────────────────┘
                                │
                                ▼
┌─────────────────────────────────────────────────────────────────┐
│                    External Services (Future)                    │
│  ┌──────────────┐  ┌──────────────┐  ┌───────────────────────┐  │
│  │   Shopify    │  │   Stripe     │  │  PostgreSQL / CRM     │  │
│  │  Storefront  │  │   Payments   │  │     Database          │  │
│  └──────────────┘  └──────────────┘  └───────────────────────┘  │
└─────────────────────────────────────────────────────────────────┘
```

---

## Tech Stack

| Layer | Technology | Purpose |
|-------|-----------|---------|
| **Framework** | React 19 | UI components and state |
| **Build Tool** | Vite | Fast development and bundling |
| **Styling** | Tailwind CSS | Utility-first styling |
| **Routing** | React Router v6 | Client-side navigation |
| **State** | React Context + Hooks | Global state management |
| **Icons** | Lucide React | Modern icon library |
| **Types** | TypeScript | Type safety |

### Future Integrations (Placeholders)
| Service | Purpose | SDK/API |
|---------|---------|---------|
| **Shopify** | Product catalog, inventory | Storefront API (GraphQL) |
| **Stripe** | Payments, subscriptions | Stripe.js + Elements |
| **PostgreSQL** | User data, orders, CRM | REST API / Prisma |

---

## Directory Structure

```
ecom-clothing/
├── index.html                 # Entry HTML
├── index.tsx                  # React root
├── App.tsx                    # Main app with routing
│
├── pages/                     # Page components (routes)
│   ├── HomePage.tsx
│   ├── ShopPage.tsx
│   ├── ProductPage.tsx
│   ├── CartPage.tsx
│   ├── CheckoutPage.tsx
│   ├── AboutPage.tsx
│   ├── ContactPage.tsx
│   └── AccountPage.tsx
│
├── components/                # Reusable UI components
│   ├── layout/               
│   │   ├── Navbar.tsx
│   │   ├── Footer.tsx
│   │   ├── MobileNav.tsx
│   │   └── Layout.tsx
│   │
│   ├── product/
│   │   ├── ProductCard.tsx
│   │   ├── ProductGrid.tsx
│   │   ├── ProductGallery.tsx
│   │   ├── ProductFilters.tsx
│   │   └── QuickView.tsx
│   │
│   ├── home/
│   │   ├── Hero.tsx
│   │   ├── FeaturedCollections.tsx
│   │   ├── CategoryShowcase.tsx
│   │   ├── PopularItems.tsx
│   │   └── BrandStory.tsx
│   │
│   ├── cart/
│   │   ├── CartDrawer.tsx
│   │   ├── CartItem.tsx
│   │   └── CartSummary.tsx
│   │
│   └── ui/
│       ├── Button.tsx
│       ├── Badge.tsx
│       ├── Input.tsx
│       └── Modal.tsx
│
├── context/                   # React Context providers
│   ├── CartContext.tsx
│   ├── UserContext.tsx
│   ├── WishlistContext.tsx
│   └── FilterContext.tsx
│
├── services/                  # API service layer
│   ├── shopifyService.ts     # Shopify API placeholder
│   ├── stripeService.ts      # Stripe API placeholder
│   ├── databaseService.ts    # Database API placeholder
│   └── aiService.ts          # Gemini AI (existing)
│
├── hooks/                     # Custom React hooks
│   ├── useCart.ts
│   ├── useProducts.ts
│   ├── useWishlist.ts
│   └── useLocalStorage.ts
│
├── data/                      # Static/mock data
│   └── products.ts
│
├── types/                     # TypeScript types
│   ├── index.ts
│   ├── product.ts
│   ├── cart.ts
│   ├── order.ts
│   └── user.ts
│
├── styles/                    # Global styles
│   └── index.css
│
└── utils/                     # Utility functions
    ├── formatters.ts
    └── validators.ts
```

---

## Routing Structure

```tsx
<Routes>
  <Route path="/" element={<Layout />}>
    <Route index element={<HomePage />} />
    <Route path="shop" element={<ShopPage />} />
    <Route path="shop/:category" element={<ShopPage />} />
    <Route path="product/:id" element={<ProductPage />} />
    <Route path="cart" element={<CartPage />} />
    <Route path="checkout" element={<CheckoutPage />} />
    <Route path="about" element={<AboutPage />} />
    <Route path="contact" element={<ContactPage />} />
    <Route path="account" element={<AccountPage />} />
    <Route path="*" element={<NotFoundPage />} />
  </Route>
</Routes>
```

---

## State Management

### Cart Context
```typescript
interface CartContextType {
  items: CartItem[];
  addItem: (product: Product, quantity?: number) => void;
  removeItem: (id: string) => void;
  updateQuantity: (id: string, quantity: number) => void;
  clearCart: () => void;
  itemCount: number;
  subtotal: number;
}
```

### User Context (Placeholder for Auth)
```typescript
interface UserContextType {
  user: User | null;
  isAuthenticated: boolean;
  login: (email: string, password: string) => Promise<void>;
  logout: () => void;
  register: (data: RegisterData) => Promise<void>;
  // Placeholder for Shopify Customer API
}
```

### Wishlist Context
```typescript
interface WishlistContextType {
  items: Product[];
  addToWishlist: (product: Product) => void;
  removeFromWishlist: (id: string) => void;
  isInWishlist: (id: string) => boolean;
}
```

---

## Integration Placeholders

### Shopify Storefront API

```typescript
// services/shopifyService.ts

// PLACEHOLDER: Replace with actual Shopify Storefront API
const SHOPIFY_DOMAIN = 'your-store.myshopify.com';
const STOREFRONT_TOKEN = 'your-storefront-access-token';

export const shopifyService = {
  // Fetch all products
  async getProducts(first: number = 20): Promise<Product[]> {
    // TODO: Implement GraphQL query to Shopify Storefront API
    // Example query:
    // query { products(first: $first) { edges { node { id title description priceRange { minVariantPrice { amount } } images { edges { node { url } } } } } } }
    
    // For now, return mock data
    return mockProducts;
  },

  // Fetch single product
  async getProduct(id: string): Promise<Product | null> {
    // TODO: Fetch from Shopify by product handle or ID
    return mockProducts.find(p => p.id === id) || null;
  },

  // Fetch collection
  async getCollection(handle: string): Promise<Collection> {
    // TODO: Fetch collection and its products from Shopify
    return { handle, products: mockProducts };
  },

  // Search products
  async searchProducts(query: string): Promise<Product[]> {
    // TODO: Use Shopify search API
    return mockProducts.filter(p => 
      p.name.toLowerCase().includes(query.toLowerCase())
    );
  }
};
```

### Stripe Payments

```typescript
// services/stripeService.ts

// PLACEHOLDER: Replace with actual Stripe integration
const STRIPE_PUBLISHABLE_KEY = 'pk_test_your_key';

export const stripeService = {
  // Create checkout session
  async createCheckoutSession(cart: CartItem[]): Promise<string> {
    // TODO: Call your backend to create Stripe Checkout Session
    // Backend should call stripe.checkout.sessions.create()
    
    // Return session URL or ID
    return 'mock_session_id';
  },

  // Initialize Stripe Elements for embedded checkout
  async initializeElements(): Promise<void> {
    // TODO: Load Stripe.js and initialize Elements
    // const stripe = await loadStripe(STRIPE_PUBLISHABLE_KEY);
  },

  // Handle payment completion
  async handlePaymentSuccess(sessionId: string): Promise<Order> {
    // TODO: Verify payment and create order
    return { id: 'order_' + Date.now(), status: 'paid' };
  }
};
```

### PostgreSQL / CRM Database

```typescript
// services/databaseService.ts

// PLACEHOLDER: Replace with actual database API calls
const API_BASE_URL = '/api';

export const databaseService = {
  // User management
  users: {
    async create(data: CreateUserData): Promise<User> {
      // TODO: POST /api/users
      return { id: 'user_1', ...data };
    },
    
    async update(id: string, data: UpdateUserData): Promise<User> {
      // TODO: PATCH /api/users/:id
      return { id, ...data } as User;
    },
    
    async getOrders(userId: string): Promise<Order[]> {
      // TODO: GET /api/users/:id/orders
      return [];
    }
  },

  // Order management
  orders: {
    async create(data: CreateOrderData): Promise<Order> {
      // TODO: POST /api/orders
      return { id: 'order_' + Date.now(), ...data } as Order;
    },
    
    async get(id: string): Promise<Order | null> {
      // TODO: GET /api/orders/:id
      return null;
    }
  },

  // Wishlist (if not using Shopify)
  wishlist: {
    async add(userId: string, productId: string): Promise<void> {
      // TODO: POST /api/wishlist
    },
    
    async remove(userId: string, productId: string): Promise<void> {
      // TODO: DELETE /api/wishlist/:productId
    },
    
    async get(userId: string): Promise<Product[]> {
      // TODO: GET /api/wishlist
      return [];
    }
  },

  // Newsletter / CRM
  newsletter: {
    async subscribe(email: string): Promise<void> {
      // TODO: POST /api/newsletter/subscribe
      // Could integrate with Mailchimp, Klaviyo, etc.
    }
  }
};
```

---

## Type Definitions

```typescript
// types/product.ts
export interface Product {
  id: string;
  name: string;
  handle?: string;                    // Shopify handle
  price: number;
  compareAtPrice?: number;            // Original price for sales
  currency: string;
  category: string;
  subcategory?: string;
  images: string[];
  description: string;
  shortDescription?: string;
  tags: string[];
  variants?: ProductVariant[];
  inventory?: number;                 // Stock count
  isAvailable: boolean;
  rating?: number;
  reviewCount?: number;
  badge?: 'new' | 'sale' | 'hot' | 'limited';
  createdAt?: Date;
  vendor?: string;                    // Brand name
}

export interface ProductVariant {
  id: string;
  name: string;
  size?: string;
  color?: string;
  price: number;
  inventory: number;
  sku?: string;
}

// types/cart.ts
export interface CartItem extends Product {
  quantity: number;
  selectedVariant?: ProductVariant;
}

// types/order.ts
export interface Order {
  id: string;
  userId?: string;
  items: CartItem[];
  subtotal: number;
  shipping: number;
  tax: number;
  total: number;
  status: OrderStatus;
  shippingAddress: Address;
  billingAddress: Address;
  paymentMethod?: string;
  stripeSessionId?: string;
  createdAt: Date;
  updatedAt: Date;
}

export type OrderStatus = 
  | 'pending'
  | 'paid'
  | 'processing'
  | 'shipped'
  | 'delivered'
  | 'cancelled'
  | 'refunded';

// types/user.ts
export interface User {
  id: string;
  email: string;
  firstName?: string;
  lastName?: string;
  phone?: string;
  avatar?: string;
  addresses: Address[];
  defaultAddressId?: string;
  createdAt: Date;
}

export interface Address {
  id: string;
  firstName: string;
  lastName: string;
  address1: string;
  address2?: string;
  city: string;
  state: string;
  zip: string;
  country: string;
  phone?: string;
  isDefault?: boolean;
}
```

---

## Performance Considerations

### Lazy Loading
```tsx
// Lazy load pages for better initial load
const ShopPage = lazy(() => import('./pages/ShopPage'));
const ProductPage = lazy(() => import('./pages/ProductPage'));
const CheckoutPage = lazy(() => import('./pages/CheckoutPage'));
```

### Image Optimization
- Use Shopify's image transformation API for responsive images
- Implement lazy loading with Intersection Observer
- Use WebP format with JPEG fallback

### Caching Strategy
- Cache product data in React Query / SWR
- Use localStorage for cart persistence
- Service worker for offline support (future)

---

## Security Notes

> ⚠️ **Important Security Practices**

1. **Never expose secret keys** in frontend code
2. **Stripe payments** must be handled server-side
3. **Shopify Admin API** access requires backend proxy
4. **User authentication** should use secure httpOnly cookies
5. **Input validation** on both client and server

---

## Future Enhancements

- [ ] Server-side rendering (Next.js migration)
- [ ] Internationalization (i18n)
- [ ] Advanced search with Algolia
- [ ] Real-time inventory updates
- [ ] Customer reviews system
- [ ] Loyalty/rewards program
- [ ] Size recommendation AI
- [ ] AR try-on feature
