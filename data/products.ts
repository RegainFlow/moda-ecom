import { Product } from '../types/index';

export const products: Product[] = [
  // =====================================================
  // TOPS
  // =====================================================
  {
    id: '1',
    name: 'Essential Oversized Tee',
    handle: 'essential-oversized-tee',
    price: 35,
    originalPrice: 48,
    category: 'Tops',
    subcategory: 'T-Shirts',
    image: 'https://images.unsplash.com/photo-1583743814966-8936f5b7be1a?q=80&w=1200&auto=format&fit=crop',
    additionalImages: [
      'https://images.unsplash.com/photo-1576566588028-4147f3842f27?q=80&w=1200&auto=format&fit=crop'
    ],
    description: 'Heavyweight cotton structure with a boxy fit. The perfect foundation for any streetwear outfit.',
    shortDescription: 'Boxy fit heavyweight cotton tee',
    tags: ['streetwear', 'beige', 'cotton', 'essential', 'men'],
    rating: 4.8,
    reviews: 124,
    isHot: true,
    badge: 'hot',
    vendor: 'MODA Essentials'
  },
  {
    id: '2',
    name: 'Noir Cotton Crewneck',
    handle: 'noir-cotton-crewneck',
    price: 55,
    category: 'Tops',
    subcategory: 'Sweatshirts',
    image: 'https://images.unsplash.com/photo-1618354691373-d851c5c3a990?q=80&w=1200&auto=format&fit=crop',
    description: 'Minimalist branding on premium loopback french terry cotton. Ultra-soft interior.',
    shortDescription: 'Premium french terry crewneck',
    tags: ['black', 'minimal', 'sweatshirt', 'unisex'],
    rating: 4.5,
    reviews: 210,
    vendor: 'MODA Premium'
  },
  {
    id: '3',
    name: 'Vintage Logo Hoodie',
    handle: 'vintage-logo-hoodie',
    price: 89,
    originalPrice: 110,
    category: 'Tops',
    subcategory: 'Hoodies',
    image: 'https://images.unsplash.com/photo-1556821840-3a63f95609a7?q=80&w=1200&auto=format&fit=crop',
    description: 'Washed-out vintage aesthetic with embroidered logo. Heavy 450gsm fleece construction.',
    shortDescription: 'Heavyweight vintage hoodie',
    tags: ['hoodie', 'vintage', 'logo', 'unisex', 'streetwear'],
    rating: 4.9,
    reviews: 89,
    isNew: true,
    badge: 'new',
    vendor: 'MODA Archive'
  },
  {
    id: '4',
    name: 'Tech Mesh Tank',
    handle: 'tech-mesh-tank',
    price: 42,
    category: 'Tops',
    subcategory: 'Tank Tops',
    image: 'https://images.unsplash.com/photo-1534368959876-26bf04f2c947?q=80&w=1200&auto=format&fit=crop',
    description: 'Performance mesh construction with moisture-wicking technology. Perfect for training.',
    shortDescription: 'Breathable performance tank',
    tags: ['tank', 'sport', 'mesh', 'training', 'men'],
    rating: 4.6,
    reviews: 67,
    vendor: 'MODA Sport'
  },

  // =====================================================
  // FOOTWEAR
  // =====================================================
  {
    id: '5',
    name: 'Retro Runner V2',
    handle: 'retro-runner-v2',
    price: 89,
    category: 'Footwear',
    subcategory: 'Sneakers',
    image: 'https://images.unsplash.com/photo-1606107557195-0e29a4b5b4aa?q=80&w=1200&auto=format&fit=crop',
    description: 'Inspired by 90s track aesthetics, rebuilt with modern comfort technology. EVA midsole with gel cushioning.',
    shortDescription: '90s-inspired training sneakers',
    tags: ['sneakers', 'sport', 'green', 'retro', 'unisex'],
    rating: 4.9,
    reviews: 189,
    isNew: true,
    badge: 'new',
    vendor: 'MODA Athletics'
  },
  {
    id: '6',
    name: 'Urban Combat Boot',
    handle: 'urban-combat-boot',
    price: 165,
    category: 'Footwear',
    subcategory: 'Boots',
    image: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?q=80&w=1200&auto=format&fit=crop',
    description: 'Military-inspired silhouette with modern materials. Waterproof leather upper, Vibram outsole.',
    shortDescription: 'Waterproof combat boots',
    tags: ['boots', 'combat', 'military', 'waterproof', 'men'],
    rating: 4.7,
    reviews: 56,
    vendor: 'MODA Tactical'
  },
  {
    id: '7',
    name: 'Cloud Runner White',
    handle: 'cloud-runner-white',
    price: 129,
    category: 'Footwear',
    subcategory: 'Sneakers',
    image: 'https://images.unsplash.com/photo-1600185365926-3a2ce3cdb9eb?q=80&w=1200&auto=format&fit=crop',
    description: 'Ultra-lightweight running shoe with CloudTech sole. Premium leather and mesh upper.',
    shortDescription: 'Lightweight performance runners',
    tags: ['sneakers', 'running', 'white', 'sport', 'unisex'],
    rating: 4.8,
    reviews: 234,
    isHot: true,
    badge: 'hot',
    vendor: 'MODA Athletics'
  },

  // =====================================================
  // OUTERWEAR
  // =====================================================
  {
    id: '8',
    name: 'Vintage Wash Denim',
    handle: 'vintage-wash-denim',
    price: 120,
    category: 'Outerwear',
    subcategory: 'Jackets',
    image: 'https://images.unsplash.com/photo-1576871337622-98d48d1cf531?q=80&w=1200&auto=format&fit=crop',
    description: 'Hand-distressed denim jacket featuring custom hardware and a relaxed silhouette.',
    shortDescription: 'Distressed denim jacket',
    tags: ['denim', 'vintage', 'layering', 'unisex'],
    rating: 4.7,
    reviews: 156,
    vendor: 'MODA Denim'
  },
  {
    id: '9',
    name: 'Urban Tech Parka',
    handle: 'urban-tech-parka',
    price: 145,
    originalPrice: 189,
    category: 'Outerwear',
    subcategory: 'Parkas',
    image: 'https://images.unsplash.com/photo-1591047139829-d91aecb6caea?q=80&w=1200&auto=format&fit=crop',
    description: 'Water-resistant shell with modular pockets. Designed for the modern metropolitan commuter.',
    shortDescription: 'Water-resistant urban parka',
    tags: ['techwear', 'jacket', 'utility', 'parka', 'men'],
    rating: 4.9,
    reviews: 142,
    isHot: true,
    badge: 'sale',
    vendor: 'MODA Techwear'
  },
  {
    id: '10',
    name: 'Bomber MA-1',
    handle: 'bomber-ma1',
    price: 159,
    category: 'Outerwear',
    subcategory: 'Jackets',
    image: 'https://images.unsplash.com/photo-1551028719-00167b16eac5?q=80&w=1200&auto=format&fit=crop',
    description: 'Classic MA-1 flight jacket with satin shell and orange lining. Ribbed collar, cuffs, and hem.',
    shortDescription: 'Classic flight jacket',
    tags: ['bomber', 'military', 'flight', 'men', 'classic'],
    rating: 4.8,
    reviews: 98,
    vendor: 'MODA Classics'
  },

  // =====================================================
  // BOTTOMS
  // =====================================================
  {
    id: '11',
    name: 'Cargo Tech Pants',
    handle: 'cargo-tech-pants',
    price: 98,
    category: 'Bottoms',
    subcategory: 'Pants',
    image: 'https://images.unsplash.com/photo-1624378439575-d8705ad7ae80?q=80&w=1200&auto=format&fit=crop',
    description: 'Functional cargo pants with water-resistant DWR finish. Articulated knees for mobility.',
    shortDescription: 'Technical cargo pants',
    tags: ['cargo', 'techwear', 'utility', 'men', 'pants'],
    rating: 4.6,
    reviews: 87,
    isNew: true,
    badge: 'new',
    vendor: 'MODA Techwear'
  },
  {
    id: '12',
    name: 'Relaxed Joggers',
    handle: 'relaxed-joggers',
    price: 65,
    category: 'Bottoms',
    subcategory: 'Joggers',
    image: 'https://images.unsplash.com/photo-1552902865-b72c031ac5ea?q=80&w=1200&auto=format&fit=crop',
    description: 'Ultra-soft cotton blend joggers with tapered leg. Elastic waist with adjustable drawcord.',
    shortDescription: 'Soft tapered joggers',
    tags: ['joggers', 'comfort', 'cotton', 'unisex', 'casual'],
    rating: 4.7,
    reviews: 312,
    vendor: 'MODA Essentials'
  },
  {
    id: '13',
    name: 'Slim Fit Chinos',
    handle: 'slim-fit-chinos',
    price: 75,
    category: 'Bottoms',
    subcategory: 'Pants',
    image: 'https://images.unsplash.com/photo-1473966968600-fa801b869a1a?q=80&w=1200&auto=format&fit=crop',
    description: 'Modern slim fit chinos with stretch cotton. Versatile style for street to office.',
    shortDescription: 'Stretch cotton chinos',
    tags: ['chinos', 'slim', 'classic', 'men', 'stretch'],
    rating: 4.5,
    reviews: 178,
    vendor: 'MODA Classics'
  },

  // =====================================================
  // ACCESSORIES
  // =====================================================
  {
    id: '14',
    name: 'Commuter Backpack',
    handle: 'commuter-backpack',
    price: 89,
    category: 'Accessories',
    subcategory: 'Bags',
    image: 'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?q=80&w=1200&auto=format&fit=crop',
    description: 'Sleek leather construction with dedicated laptop compartment and anti-theft features.',
    shortDescription: 'Leather laptop backpack',
    tags: ['bag', 'accessory', 'leather', 'laptop', 'commute'],
    rating: 4.6,
    reviews: 178,
    vendor: 'MODA Accessories'
  },
  {
    id: '15',
    name: 'Sport Duffle Bag',
    handle: 'sport-duffle-bag',
    price: 75,
    category: 'Accessories',
    subcategory: 'Bags',
    image: 'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?q=80&w=1200&auto=format&fit=crop',
    description: 'Durable nylon duffle with separate shoe compartment. Perfect for gym or weekend trips.',
    shortDescription: 'Gym and travel duffle',
    tags: ['bag', 'duffle', 'sport', 'gym', 'unisex'],
    rating: 4.7,
    reviews: 134,
    vendor: 'MODA Sport'
  },
  {
    id: '16',
    name: 'Classic Snapback',
    handle: 'classic-snapback',
    price: 35,
    category: 'Accessories',
    subcategory: 'Hats',
    image: 'https://images.unsplash.com/photo-1588850561407-ed78c282e89b?q=80&w=1200&auto=format&fit=crop',
    description: 'Six-panel snapback with flat brim and embroidered logo. Adjustable strap.',
    shortDescription: 'Embroidered snapback cap',
    tags: ['hat', 'snapback', 'streetwear', 'unisex', 'cap'],
    rating: 4.4,
    reviews: 267,
    vendor: 'MODA Essentials'
  },
  {
    id: '17',
    name: 'Leather Belt',
    handle: 'leather-belt',
    price: 55,
    category: 'Accessories',
    subcategory: 'Belts',
    image: 'https://images.unsplash.com/photo-1624222247344-550fb60583dc?q=80&w=1200&auto=format&fit=crop',
    description: 'Full-grain Italian leather belt with brushed metal buckle. 35mm width.',
    shortDescription: 'Italian leather belt',
    tags: ['belt', 'leather', 'accessory', 'classic', 'men'],
    rating: 4.8,
    reviews: 89,
    vendor: 'MODA Classics'
  },

  // =====================================================
  // WOMEN'S COLLECTION
  // =====================================================
  {
    id: '18',
    name: 'Cropped Hoodie',
    handle: 'cropped-hoodie',
    price: 68,
    category: 'Tops',
    subcategory: 'Hoodies',
    image: 'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?q=80&w=1200&auto=format&fit=crop',
    description: 'Trendy cropped hoodie with raw hem finish. Relaxed fit with dropped shoulders.',
    shortDescription: 'Cropped raw hem hoodie',
    tags: ['hoodie', 'cropped', 'women', 'streetwear', 'raw'],
    rating: 4.7,
    reviews: 145,
    isNew: true,
    badge: 'new',
    vendor: 'MODA Women'
  },
  {
    id: '19',
    name: 'High-Rise Leggings',
    handle: 'high-rise-leggings',
    price: 58,
    category: 'Bottoms',
    subcategory: 'Leggings',
    image: 'https://images.unsplash.com/photo-1506629082955-511b1aa562c8?q=80&w=1200&auto=format&fit=crop',
    description: 'High-waisted compression leggings with moisture-wicking fabric. Hidden waistband pocket.',
    shortDescription: 'Performance compression leggings',
    tags: ['leggings', 'sport', 'women', 'athleisure', 'high-rise'],
    rating: 4.9,
    reviews: 423,
    isHot: true,
    badge: 'hot',
    vendor: 'MODA Athletics'
  },
  {
    id: '20',
    name: 'Sports Bra - Core',
    handle: 'sports-bra-core',
    price: 45,
    category: 'Tops',
    subcategory: 'Sports Bras',
    image: 'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?q=80&w=1200&auto=format&fit=crop',
    description: 'Medium-support sports bra with racerback design. Breathable mesh panels.',
    shortDescription: 'Medium support sports bra',
    tags: ['sports-bra', 'sport', 'women', 'training', 'support'],
    rating: 4.6,
    reviews: 287,
    vendor: 'MODA Athletics'
  }
];

// Category data for navigation
export const categories = [
  { name: 'All', handle: 'all', count: products.length },
  { name: 'Tops', handle: 'tops', count: products.filter(p => p.category === 'Tops').length },
  { name: 'Bottoms', handle: 'bottoms', count: products.filter(p => p.category === 'Bottoms').length },
  { name: 'Outerwear', handle: 'outerwear', count: products.filter(p => p.category === 'Outerwear').length },
  { name: 'Footwear', handle: 'footwear', count: products.filter(p => p.category === 'Footwear').length },
  { name: 'Accessories', handle: 'accessories', count: products.filter(p => p.category === 'Accessories').length },
];

// Collection data for homepage
export const collections = [
  {
    id: 'men',
    name: 'Men Collection',
    handle: 'men',
    description: 'Streetwear essentials for the modern man',
    image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=800&auto=format&fit=crop'
  },
  {
    id: 'women',
    name: 'Women Collection',
    handle: 'women',
    description: 'Bold styles for the fearless woman',
    image: 'https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?q=80&w=800&auto=format&fit=crop'
  },
  {
    id: 'accessories',
    name: 'Accessories',
    handle: 'accessories',
    description: 'Complete your look',
    image: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?q=80&w=800&auto=format&fit=crop'
  }
];

export default products;