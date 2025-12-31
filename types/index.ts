// =====================================================
// Product Types
// =====================================================

export interface Product {
  id: string;
  name: string;
  handle?: string;                    // For URL slugs
  price: number;
  originalPrice?: number;             // Compare at price for sales
  currency?: string;
  category: string;
  subcategory?: string;
  image: string;
  additionalImages?: string[];
  description: string;
  shortDescription?: string;
  tags: string[];
  variants?: ProductVariant[];
  inventory?: number;
  isAvailable?: boolean;
  rating?: number;
  reviews?: number;
  badge?: 'new' | 'sale' | 'hot' | 'limited';
  isNew?: boolean;
  isHot?: boolean;
  vendor?: string;
  createdAt?: Date;
}

export interface ProductVariant {
  id: string;
  name: string;
  size?: string;
  color?: string;
  colorHex?: string;
  price: number;
  inventory: number;
  sku?: string;
  image?: string;
}

// =====================================================
// Cart Types
// =====================================================

export interface CartItem extends Product {
  quantity: number;
  selectedSize?: string;
  selectedColor?: string;
  selectedVariant?: ProductVariant;
}

export interface CartState {
  items: CartItem[];
  itemCount: number;
  subtotal: number;
  shipping: number;
  tax: number;
  total: number;
}

// =====================================================
// User Types
// =====================================================

export interface User {
  id: string;
  email: string;
  firstName?: string;
  lastName?: string;
  phone?: string;
  avatar?: string;
  addresses: Address[];
  defaultAddressId?: string;
  createdAt?: Date;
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

// =====================================================
// Order Types
// =====================================================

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
  billingAddress?: Address;
  paymentMethod?: string;
  stripeSessionId?: string;
  trackingNumber?: string;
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

// =====================================================
// Collection Types
// =====================================================

export interface Collection {
  id: string;
  handle: string;
  title: string;
  description?: string;
  image?: string;
  products?: Product[];
}

// =====================================================
// Filter Types
// =====================================================

export interface ProductFilters {
  category?: string;
  subcategory?: string;
  minPrice?: number;
  maxPrice?: number;
  sizes?: string[];
  colors?: string[];
  tags?: string[];
  sortBy?: 'newest' | 'price-low' | 'price-high' | 'popular' | 'rating';
  search?: string;
}

// =====================================================
// Chat Types (existing)
// =====================================================

export interface ChatMessage {
  role: 'user' | 'model';
  text: string;
  isError?: boolean;
}

// =====================================================
// Wishlist Types
// =====================================================

export interface WishlistItem {
  productId: string;
  addedAt: Date;
}

// =====================================================
// Newsletter/CRM Types
// =====================================================

export interface NewsletterSubscription {
  email: string;
  subscribedAt: Date;
  source?: string;
}
