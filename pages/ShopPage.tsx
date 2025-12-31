import React, { useState, useMemo } from 'react';
import { Link, useParams, useSearchParams } from 'react-router-dom';
import { Filter, Grid, List, ChevronDown, Heart, X } from 'lucide-react';
import { products, categories } from '../data/products';
import { useCart } from '../context/CartContext';
import { useWishlist } from '../context/WishlistContext';
import { Product } from '../types/index';

// =====================================================
// Product Card Component
// =====================================================
interface ProductCardProps {
    product: Product;
    view?: 'grid' | 'list';
}

const ProductCard: React.FC<ProductCardProps> = ({ product, view = 'grid' }) => {
    const { addItem } = useCart();
    const { isInWishlist, toggleWishlist } = useWishlist();
    const isWishlisted = isInWishlist(product.id);

    if (view === 'list') {
        return (
            <div className="flex gap-6 p-4 bg-bg-secondary rounded-xl border border-white/5 group">
                <Link to={`/product/${product.id}`} className="w-48 h-48 flex-shrink-0 rounded-lg overflow-hidden">
                    <img
                        src={product.image}
                        alt={product.name}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                </Link>
                <div className="flex-1 flex flex-col justify-between py-2">
                    <div>
                        <Link to={`/product/${product.id}`}>
                            <h3 className="text-lg font-medium text-white hover:text-accent transition-colors">
                                {product.name}
                            </h3>
                        </Link>
                        <p className="text-sm text-zinc-400 mt-1">{product.category}</p>
                        <p className="text-sm text-zinc-500 mt-3 line-clamp-2">{product.description}</p>
                    </div>
                    <div className="flex items-center justify-between">
                        <div className="flex items-center gap-3">
                            <span className="text-xl font-bold text-white">${product.price}</span>
                            {product.originalPrice && (
                                <span className="text-sm text-zinc-500 line-through">${product.originalPrice}</span>
                            )}
                        </div>
                        <div className="flex gap-2">
                            <button
                                onClick={() => toggleWishlist(product)}
                                className={`p-2 rounded-lg border transition-colors ${isWishlisted
                                        ? 'bg-red-500/20 border-red-500/50 text-red-400'
                                        : 'bg-white/5 border-white/10 text-zinc-400 hover:text-white'
                                    }`}
                            >
                                <Heart className={`w-5 h-5 ${isWishlisted ? 'fill-current' : ''}`} />
                            </button>
                            <button
                                onClick={() => addItem(product)}
                                className="px-4 py-2 bg-accent hover:bg-accent-hover text-black font-medium rounded-lg transition-colors"
                            >
                                Add to Cart
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        );
    }

    return (
        <div className="group relative">
            {/* Image Container */}
            <div className="relative aspect-square rounded-xl overflow-hidden bg-bg-secondary border border-white/5 mb-4">
                {/* Badge */}
                {product.badge && (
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
                            : 'bg-black/40 text-white hover:bg-white hover:text-black opacity-0 group-hover:opacity-100'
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
                        className="w-full h-11 bg-white text-black font-semibold rounded-lg shadow-xl hover:bg-accent transition-colors"
                    >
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
// ShopPage Component
// =====================================================
const ShopPage: React.FC = () => {
    const { category } = useParams<{ category?: string }>();
    const [searchParams, setSearchParams] = useSearchParams();
    const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');
    const [isFilterOpen, setIsFilterOpen] = useState(false);
    const [selectedCategories, setSelectedCategories] = useState<string[]>([]);
    const [priceRange, setPriceRange] = useState<[number, number]>([0, 500]);
    const [sortBy, setSortBy] = useState('newest');

    // Filter products based on URL params and local state
    const filteredProducts = useMemo(() => {
        let result = [...products];

        // Filter by URL category
        if (category) {
            result = result.filter(p =>
                p.category.toLowerCase() === category.toLowerCase() ||
                p.tags.includes(category.toLowerCase())
            );
        }

        // Filter by selected categories
        if (selectedCategories.length > 0) {
            result = result.filter(p =>
                selectedCategories.includes(p.category.toLowerCase())
            );
        }

        // Filter by price range
        result = result.filter(p => p.price >= priceRange[0] && p.price <= priceRange[1]);

        // Sort
        switch (sortBy) {
            case 'price-low':
                result.sort((a, b) => a.price - b.price);
                break;
            case 'price-high':
                result.sort((a, b) => b.price - a.price);
                break;
            case 'popular':
                result.sort((a, b) => (b.reviews || 0) - (a.reviews || 0));
                break;
            case 'rating':
                result.sort((a, b) => (b.rating || 0) - (a.rating || 0));
                break;
            case 'newest':
            default:
                result.sort((a, b) => (b.isNew ? 1 : 0) - (a.isNew ? 1 : 0));
        }

        return result;
    }, [category, selectedCategories, priceRange, sortBy]);

    const pageTitle = category
        ? category.charAt(0).toUpperCase() + category.slice(1)
        : 'All Products';

    return (
        <div className="min-h-screen bg-bg-primary pb-20">
            {/* Page Header */}
            <div className="bg-bg-secondary border-b border-white/5">
                <div className="max-w-8xl mx-auto px-4 md:px-8 py-8">
                    <nav className="flex items-center gap-2 text-sm text-zinc-400 mb-4">
                        <Link to="/" className="hover:text-white transition-colors">Home</Link>
                        <span>/</span>
                        <span className="text-white">Shop</span>
                        {category && (
                            <>
                                <span>/</span>
                                <span className="text-white">{pageTitle}</span>
                            </>
                        )}
                    </nav>
                    <h1 className="text-3xl md:text-4xl font-bold text-white">{pageTitle}</h1>
                    <p className="text-zinc-400 mt-2">{filteredProducts.length} products</p>
                </div>
            </div>

            <div className="max-w-8xl mx-auto px-4 md:px-8 py-8">
                {/* Toolbar */}
                <div className="flex items-center justify-between gap-4 mb-8">
                    {/* Filter Toggle (Mobile) */}
                    <button
                        onClick={() => setIsFilterOpen(true)}
                        className="lg:hidden flex items-center gap-2 px-4 py-2 bg-white/5 rounded-lg border border-white/10 text-white"
                    >
                        <Filter className="w-4 h-4" />
                        Filters
                    </button>

                    <div className="hidden lg:block" />

                    {/* Right Actions */}
                    <div className="flex items-center gap-4">
                        {/* Sort Dropdown */}
                        <div className="relative">
                            <select
                                value={sortBy}
                                onChange={(e) => setSortBy(e.target.value)}
                                className="appearance-none bg-white/5 border border-white/10 rounded-lg px-4 py-2 pr-10 text-sm text-white focus:outline-none focus:ring-1 focus:ring-accent cursor-pointer"
                            >
                                <option value="newest">Newest</option>
                                <option value="popular">Most Popular</option>
                                <option value="rating">Highest Rated</option>
                                <option value="price-low">Price: Low to High</option>
                                <option value="price-high">Price: High to Low</option>
                            </select>
                            <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-zinc-400 pointer-events-none" />
                        </div>

                        {/* View Mode Toggle */}
                        <div className="hidden md:flex items-center gap-1 bg-white/5 rounded-lg p-1 border border-white/10">
                            <button
                                onClick={() => setViewMode('grid')}
                                className={`p-2 rounded transition-colors ${viewMode === 'grid' ? 'bg-white/10 text-white' : 'text-zinc-400 hover:text-white'
                                    }`}
                            >
                                <Grid className="w-4 h-4" />
                            </button>
                            <button
                                onClick={() => setViewMode('list')}
                                className={`p-2 rounded transition-colors ${viewMode === 'list' ? 'bg-white/10 text-white' : 'text-zinc-400 hover:text-white'
                                    }`}
                            >
                                <List className="w-4 h-4" />
                            </button>
                        </div>
                    </div>
                </div>

                <div className="flex gap-8">
                    {/* Sidebar Filters (Desktop) */}
                    <aside className="hidden lg:block w-64 flex-shrink-0">
                        <div className="sticky top-24 space-y-8">
                            {/* Categories */}
                            <div>
                                <h4 className="text-white font-semibold mb-4">Categories</h4>
                                <ul className="space-y-2">
                                    {categories.map((cat) => (
                                        <li key={cat.handle}>
                                            <label className="flex items-center gap-3 cursor-pointer group">
                                                <input
                                                    type="checkbox"
                                                    checked={selectedCategories.includes(cat.handle)}
                                                    onChange={(e) => {
                                                        if (e.target.checked) {
                                                            setSelectedCategories([...selectedCategories, cat.handle]);
                                                        } else {
                                                            setSelectedCategories(selectedCategories.filter(c => c !== cat.handle));
                                                        }
                                                    }}
                                                    className="w-4 h-4 rounded border-white/20 bg-white/5 text-accent focus:ring-accent"
                                                />
                                                <span className="text-sm text-zinc-400 group-hover:text-white transition-colors">
                                                    {cat.name}
                                                </span>
                                                <span className="text-xs text-zinc-600 ml-auto">({cat.count})</span>
                                            </label>
                                        </li>
                                    ))}
                                </ul>
                            </div>

                            {/* Price Range */}
                            <div>
                                <h4 className="text-white font-semibold mb-4">Price Range</h4>
                                <div className="space-y-4">
                                    <input
                                        type="range"
                                        min="0"
                                        max="500"
                                        value={priceRange[1]}
                                        onChange={(e) => setPriceRange([priceRange[0], parseInt(e.target.value)])}
                                        className="w-full accent-accent"
                                    />
                                    <div className="flex items-center justify-between text-sm">
                                        <span className="text-zinc-400">${priceRange[0]}</span>
                                        <span className="text-white font-medium">${priceRange[1]}</span>
                                    </div>
                                </div>
                            </div>

                            {/* Clear Filters */}
                            {(selectedCategories.length > 0 || priceRange[1] < 500) && (
                                <button
                                    onClick={() => {
                                        setSelectedCategories([]);
                                        setPriceRange([0, 500]);
                                    }}
                                    className="text-sm text-accent hover:underline"
                                >
                                    Clear all filters
                                </button>
                            )}
                        </div>
                    </aside>

                    {/* Product Grid */}
                    <div className="flex-1">
                        {filteredProducts.length === 0 ? (
                            <div className="text-center py-20">
                                <div className="w-16 h-16 rounded-full bg-white/5 flex items-center justify-center mx-auto mb-4">
                                    <span className="material-symbols-outlined !text-[32px] text-zinc-600">
                                        search_off
                                    </span>
                                </div>
                                <h3 className="text-lg font-medium text-white mb-2">No products found</h3>
                                <p className="text-zinc-400">Try adjusting your filters</p>
                            </div>
                        ) : viewMode === 'grid' ? (
                            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                                {filteredProducts.map((product) => (
                                    <ProductCard key={product.id} product={product} view="grid" />
                                ))}
                            </div>
                        ) : (
                            <div className="space-y-4">
                                {filteredProducts.map((product) => (
                                    <ProductCard key={product.id} product={product} view="list" />
                                ))}
                            </div>
                        )}
                    </div>
                </div>
            </div>

            {/* Mobile Filter Drawer */}
            <div
                className={`fixed inset-0 z-[60] lg:hidden transition-opacity duration-300 ${isFilterOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'
                    }`}
            >
                <div className="absolute inset-0 bg-black/80 backdrop-blur-sm" onClick={() => setIsFilterOpen(false)} />
                <div
                    className={`absolute inset-y-0 left-0 w-80 max-w-[calc(100%-3rem)] bg-bg-secondary border-r border-white/5 transform transition-transform duration-300 ${isFilterOpen ? 'translate-x-0' : '-translate-x-full'
                        }`}
                >
                    <div className="flex items-center justify-between p-4 border-b border-white/5">
                        <h3 className="text-lg font-semibold text-white">Filters</h3>
                        <button onClick={() => setIsFilterOpen(false)} className="p-2 text-zinc-400 hover:text-white">
                            <X className="w-5 h-5" />
                        </button>
                    </div>
                    <div className="p-4 space-y-6">
                        {/* Categories */}
                        <div>
                            <h4 className="text-white font-semibold mb-3">Categories</h4>
                            <ul className="space-y-2">
                                {categories.map((cat) => (
                                    <li key={cat.handle}>
                                        <label className="flex items-center gap-3 cursor-pointer">
                                            <input
                                                type="checkbox"
                                                checked={selectedCategories.includes(cat.handle)}
                                                onChange={(e) => {
                                                    if (e.target.checked) {
                                                        setSelectedCategories([...selectedCategories, cat.handle]);
                                                    } else {
                                                        setSelectedCategories(selectedCategories.filter(c => c !== cat.handle));
                                                    }
                                                }}
                                                className="w-4 h-4 rounded border-white/20 bg-white/5 text-accent focus:ring-accent"
                                            />
                                            <span className="text-sm text-zinc-300">{cat.name}</span>
                                        </label>
                                    </li>
                                ))}
                            </ul>
                        </div>
                    </div>
                    <div className="absolute bottom-0 left-0 right-0 p-4 border-t border-white/5">
                        <button
                            onClick={() => setIsFilterOpen(false)}
                            className="w-full h-11 bg-accent hover:bg-accent-hover text-black font-semibold rounded-lg"
                        >
                            Apply Filters
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default ShopPage;
