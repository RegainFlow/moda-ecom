import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Heart } from 'lucide-react';
import { products, collections } from '../data/products';
import { useCart } from '../context/CartContext';
import { useWishlist } from '../context/WishlistContext';
import { Product } from '../types/index';

// =====================================================
// Hero Section
// =====================================================
const HeroSection: React.FC = () => {
    // Featured product for the hero
    const featuredProduct = products.find(p => p.badge === 'new') || products[0];

    return (
        <section className="relative w-full min-h-[600px] md:min-h-[700px] flex items-end overflow-hidden bg-bg-primary">
            {/* Background Image */}
            <div className="absolute inset-0 z-0">
                <img
                    src="https://images.unsplash.com/photo-1556906781-9a412961c28c?q=80&w=2400&auto=format&fit=crop"
                    alt="Streetwear collection"
                    className="w-full h-full object-cover opacity-60"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-bg-primary via-bg-primary/60 to-transparent" />
                <div className="absolute inset-0 bg-gradient-to-r from-bg-primary/80 to-transparent" />
            </div>

            {/* Content */}
            <div className="relative z-10 w-full max-w-8xl mx-auto px-4 md:px-8 pb-16 md:pb-24">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-end">
                    {/* Text Content */}
                    <div className="animate-fade-in-up">
                        <span className="inline-block px-4 py-1.5 rounded-full bg-accent/20 border border-accent/30 text-accent text-xs font-bold uppercase tracking-wider mb-6">
                            Next Level Games
                        </span>

                        <h1 className="font-display text-5xl md:text-7xl lg:text-8xl font-bold text-white leading-[0.9] tracking-tight mb-6">
                            <span className="block">GEAR UP.</span>
                            <span className="block text-gradient">GAME ON.</span>
                        </h1>

                        <p className="text-lg text-zinc-300 max-w-lg mb-8 leading-relaxed">
                            Get ready for the streets, for courts, fields, and beyond with fresh drops and essentials for every sport.
                        </p>

                        <div className="flex flex-wrap gap-4">
                            <Link
                                to="/shop"
                                className="inline-flex items-center gap-2 h-12 px-8 bg-accent hover:bg-accent-hover text-black font-semibold rounded-lg transition-all shadow-lg shadow-accent/20 hover:-translate-y-0.5"
                            >
                                Explore More
                                <ArrowRight className="w-4 h-4" />
                            </Link>
                            <Link
                                to="/shop/new"
                                className="inline-flex items-center gap-2 h-12 px-8 bg-white/5 hover:bg-white/10 text-white font-medium rounded-lg border border-white/10 transition-all"
                            >
                                New Arrivals
                            </Link>
                        </div>
                    </div>

                    {/* Featured Product Card */}
                    <div className="hidden lg:block animate-fade-in-up" style={{ animationDelay: '0.2s' }}>
                        <div className="relative max-w-sm ml-auto">
                            <div className="bg-bg-secondary/80 backdrop-blur-xl border border-white/10 rounded-2xl p-5 shadow-2xl">
                                <div className="relative aspect-square rounded-xl overflow-hidden mb-4">
                                    <img
                                        src={featuredProduct.image}
                                        alt={featuredProduct.name}
                                        className="w-full h-full object-cover"
                                    />
                                    {featuredProduct.badge && (
                                        <span className="absolute top-3 left-3 px-3 py-1 bg-accent text-black text-xs font-bold uppercase rounded">
                                            {featuredProduct.badge}
                                        </span>
                                    )}
                                </div>
                                <h3 className="text-lg font-semibold text-white mb-1">{featuredProduct.name}</h3>
                                <p className="text-2xl font-bold text-white">${featuredProduct.price}</p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

// =====================================================
// Collection Showcase (Men/Women/Kids)
// =====================================================
const CollectionShowcase: React.FC = () => {
    const collectionCards = [
        {
            name: 'Men Collection',
            href: '/shop/men',
            image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=800&auto=format&fit=crop',
        },
        {
            name: 'Women Collection',
            href: '/shop/women',
            image: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=800&auto=format&fit=crop',
        },
        {
            name: 'Accessories',
            href: '/shop/accessories',
            image: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?q=80&w=800&auto=format&fit=crop',
        },
    ];

    return (
        <section className="py-20 px-4 md:px-8 bg-bg-primary">
            <div className="max-w-8xl mx-auto">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    {collectionCards.map((collection) => (
                        <Link
                            key={collection.name}
                            to={collection.href}
                            className="group relative aspect-[3/4] rounded-2xl overflow-hidden bg-bg-secondary"
                        >
                            <img
                                src={collection.image}
                                alt={collection.name}
                                className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                            />
                            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />

                            <div className="absolute bottom-0 left-0 right-0 p-6">
                                <h3 className="text-xl font-semibold text-white mb-3">{collection.name}</h3>
                                <span className="inline-flex items-center gap-2 text-sm font-medium text-accent group-hover:gap-3 transition-all">
                                    Explore Items
                                    <ArrowRight className="w-4 h-4" />
                                </span>
                            </div>
                        </Link>
                    ))}
                </div>
            </div>
        </section>
    );
};

// =====================================================
// Product Card Component
// =====================================================
interface ProductCardProps {
    product: Product;
    showBadge?: boolean;
}

const ProductCard: React.FC<ProductCardProps> = ({ product, showBadge = true }) => {
    const { addItem } = useCart();
    const { isInWishlist, toggleWishlist } = useWishlist();
    const isWishlisted = isInWishlist(product.id);

    return (
        <div className="group relative">
            {/* Image Container */}
            <div className="relative aspect-square rounded-xl overflow-hidden bg-bg-secondary border border-white/5 mb-4">
                {/* Badges */}
                {showBadge && product.badge && (
                    <span className={`absolute top-3 left-3 z-10 px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider rounded ${product.badge === 'new' ? 'bg-accent text-black' :
                            product.badge === 'hot' ? 'bg-red-500 text-white' :
                                product.badge === 'sale' ? 'bg-green-500 text-white' :
                                    'bg-white/20 text-white'
                        }`}>
                        {product.badge}
                    </span>
                )}

                {/* Wishlist Button */}
                <button
                    onClick={(e) => {
                        e.preventDefault();
                        toggleWishlist(product);
                    }}
                    className={`absolute top-3 right-3 z-10 w-9 h-9 rounded-full flex items-center justify-center transition-all ${isWishlisted
                            ? 'bg-red-500 text-white'
                            : 'bg-black/40 text-white hover:bg-white hover:text-black'
                        } backdrop-blur-sm`}
                >
                    <Heart className={`w-4 h-4 ${isWishlisted ? 'fill-current' : ''}`} />
                </button>

                {/* Product Image */}
                <Link to={`/product/${product.id}`}>
                    <img
                        src={product.image}
                        alt={product.name}
                        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                    />
                </Link>

                {/* Quick Add Overlay */}
                <div className="absolute inset-x-0 bottom-0 p-4 translate-y-full group-hover:translate-y-0 transition-transform duration-300">
                    <button
                        onClick={() => addItem(product)}
                        className="w-full h-11 bg-white text-black font-semibold rounded-lg shadow-xl hover:bg-accent transition-colors flex items-center justify-center gap-2"
                    >
                        <span className="material-symbols-outlined !text-[18px]">add_shopping_cart</span>
                        Quick Add
                    </button>
                </div>
            </div>

            {/* Product Info */}
            <Link to={`/product/${product.id}`}>
                <h3 className="font-medium text-white truncate group-hover:text-accent transition-colors">
                    {product.name}
                </h3>
                <div className="flex items-center gap-2 mt-1">
                    <span className="text-lg font-semibold text-white">${product.price}</span>
                    {product.originalPrice && (
                        <span className="text-sm text-zinc-500 line-through">${product.originalPrice}</span>
                    )}
                </div>
            </Link>
        </div>
    );
};

// =====================================================
// Category Grid Section
// =====================================================
const CategoryGridSection: React.FC = () => {
    const sportsCategories = [
        'All Sports', 'Basketball', 'Cycling', 'Football', 'Golf',
        'Running', 'Swim', 'Tennis', 'Training'
    ];

    const clothingCategories = [
        'All Clothing', 'Hoodies', 'Jackets/Track Tops', 'Jerseys',
        'Pants/Tights', 'Shirts/T-shirts', 'Shorts/Bottoms', 'Skirts', 'Sports Bras'
    ];

    const featuredProducts = products.slice(0, 4);

    return (
        <section className="py-20 px-4 md:px-8 bg-bg-primary border-t border-white/5">
            <div className="max-w-8xl mx-auto">
                {/* Header */}
                <div className="flex items-center justify-between mb-12">
                    <h2 className="text-3xl md:text-4xl font-bold text-white">
                        EVERYTHING YOU NEED
                    </h2>
                    <Link
                        to="/shop"
                        className="hidden md:flex items-center gap-2 text-sm font-medium text-zinc-400 hover:text-accent transition-colors"
                    >
                        See all items
                        <ArrowRight className="w-4 h-4" />
                    </Link>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
                    {/* Category Sidebar */}
                    <div className="lg:col-span-1 space-y-8">
                        {/* Sports */}
                        <div>
                            <h4 className="text-accent font-semibold text-sm uppercase tracking-wider mb-4">
                                Sports
                            </h4>
                            <ul className="space-y-2">
                                {sportsCategories.map((cat) => (
                                    <li key={cat}>
                                        <Link
                                            to={`/shop?category=${cat.toLowerCase()}`}
                                            className="text-sm text-zinc-400 hover:text-white transition-colors"
                                        >
                                            {cat}
                                        </Link>
                                    </li>
                                ))}
                            </ul>
                        </div>

                        {/* Clothing */}
                        <div>
                            <h4 className="text-accent font-semibold text-sm uppercase tracking-wider mb-4">
                                Clothing
                            </h4>
                            <ul className="space-y-2">
                                {clothingCategories.map((cat) => (
                                    <li key={cat}>
                                        <Link
                                            to={`/shop?category=${cat.toLowerCase()}`}
                                            className="text-sm text-zinc-400 hover:text-white transition-colors"
                                        >
                                            {cat}
                                        </Link>
                                    </li>
                                ))}
                            </ul>
                        </div>

                        <Link
                            to="/shop"
                            className="text-sm text-accent hover:underline"
                        >
                            See other categories →
                        </Link>
                    </div>

                    {/* Products Grid */}
                    <div className="lg:col-span-3 grid grid-cols-2 md:grid-cols-2 gap-6">
                        {featuredProducts.map((product) => (
                            <ProductCard key={product.id} product={product} />
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
};

// =====================================================
// Popular Items Section
// =====================================================
const PopularItemsSection: React.FC = () => {
    const popularProducts = products.filter(p => p.rating && p.rating >= 4.7).slice(0, 6);

    return (
        <section className="py-20 px-4 md:px-8 bg-bg-primary border-t border-white/5">
            <div className="max-w-8xl mx-auto">
                {/* Header */}
                <div className="flex items-center justify-between mb-12">
                    <h2 className="text-3xl md:text-4xl font-bold text-white">
                        POPULAR ITEMS
                    </h2>
                    <div className="flex gap-2">
                        <button className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center text-zinc-400 hover:text-white hover:border-white/30 transition-colors">
                            <span className="material-symbols-outlined !text-[18px]">chevron_left</span>
                        </button>
                        <button className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center text-zinc-400 hover:text-white hover:border-white/30 transition-colors">
                            <span className="material-symbols-outlined !text-[18px]">chevron_right</span>
                        </button>
                    </div>
                </div>

                {/* Products Carousel */}
                <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-6 gap-6">
                    {popularProducts.map((product) => (
                        <ProductCard key={product.id} product={product} />
                    ))}
                </div>
            </div>
        </section>
    );
};

// =====================================================
// Featured Section
// =====================================================
const FeaturedSection: React.FC = () => {
    const featuredItems = [
        {
            title: 'MODA × The 99 Club',
            subtitle: 'Collection of Atheneuxor and The 99 Club for this spring.',
            image: 'https://images.unsplash.com/photo-1441986300917-64674bd600d8?q=80&w=1200&auto=format&fit=crop',
            link: '/shop/featured',
            dark: true,
        },
        {
            title: 'Dior by Clara Noyéz',
            subtitle: 'Icon sports edition, designed by Clara Noyéz.',
            image: 'https://images.unsplash.com/photo-1490481651871-ab68de25d43d?q=80&w=800&auto=format&fit=crop',
            link: '/shop/dior',
            dark: true,
        },
        {
            title: 'The Dots x Sun Society',
            subtitle: 'Collaboration between The Dots and Sun Society.',
            image: 'https://images.unsplash.com/photo-1556906781-9a412961c28c?q=80&w=800&auto=format&fit=crop',
            link: '/shop/collaboration',
            dark: false,
        },
    ];

    return (
        <section className="py-20 px-4 md:px-8 bg-bg-primary border-t border-white/5">
            <div className="max-w-8xl mx-auto">
                {/* Header */}
                <div className="flex items-center justify-between mb-12">
                    <h2 className="text-3xl md:text-4xl font-bold text-white">
                        FEATURED
                    </h2>
                    <Link
                        to="/shop/featured"
                        className="hidden md:flex items-center gap-2 text-sm font-medium text-zinc-400 hover:text-accent transition-colors"
                    >
                        See all featured
                        <ArrowRight className="w-4 h-4" />
                    </Link>
                </div>

                {/* Featured Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {featuredItems.map((item, index) => (
                        <Link
                            key={index}
                            to={item.link}
                            className={`group relative rounded-2xl overflow-hidden ${index === 0 ? 'md:col-span-2 lg:col-span-1 aspect-[4/3]' : 'aspect-square'
                                }`}
                        >
                            <img
                                src={item.image}
                                alt={item.title}
                                className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                            />
                            <div className={`absolute inset-0 ${item.dark
                                    ? 'bg-gradient-to-t from-black/80 via-black/40 to-black/20'
                                    : 'bg-gradient-to-t from-black/60 via-transparent to-transparent'
                                }`} />

                            <div className="absolute bottom-0 left-0 right-0 p-6">
                                <h3 className="text-xl font-bold text-white mb-2">{item.title}</h3>
                                <p className="text-sm text-zinc-300 mb-4">{item.subtitle}</p>
                                <span className="inline-flex items-center gap-2 px-5 py-2.5 bg-accent hover:bg-accent-hover text-black font-semibold text-sm rounded-lg transition-colors">
                                    Shop Now
                                </span>
                            </div>
                        </Link>
                    ))}
                </div>
            </div>
        </section>
    );
};

// =====================================================
// Trust Section
// =====================================================
const TrustSection: React.FC = () => {
    return (
        <section className="py-20 px-4 md:px-8 bg-bg-secondary border-t border-white/5">
            <div className="max-w-8xl mx-auto text-center">
                <span className="text-accent font-semibold text-sm uppercase tracking-wider">
                    About Us
                </span>
                <h2 className="text-3xl md:text-5xl font-bold text-white mt-4 mb-6">
                    Driven by <span className="text-accent">Passion</span>,<br />
                    Trusted by <span className="text-accent">Thousands</span>.
                </h2>
                <p className="text-zinc-400 max-w-2xl mx-auto mb-8">
                    Our curated collections span across a wide range of sports: fitness, outdoor adventures, team sports, and more. With a commitment to quality and authenticity.
                </p>
                <Link
                    to="/about"
                    className="inline-flex items-center gap-2 px-6 py-3 bg-white/5 hover:bg-white/10 text-white font-medium rounded-lg border border-white/10 transition-colors"
                >
                    Learn More About Us
                    <ArrowRight className="w-4 h-4" />
                </Link>
            </div>
        </section>
    );
};

// =====================================================
// Main HomePage Component
// =====================================================
const HomePage: React.FC = () => {
    return (
        <div>
            <HeroSection />
            <CollectionShowcase />
            <CategoryGridSection />
            <PopularItemsSection />
            <FeaturedSection />
            <TrustSection />
        </div>
    );
};

export default HomePage;
