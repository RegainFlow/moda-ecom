import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { Heart, Minus, Plus, ChevronLeft, ChevronRight, Star, Truck, RefreshCw, Shield } from 'lucide-react';
import { products } from '../data/products';
import { useCart } from '../context/CartContext';
import { useWishlist } from '../context/WishlistContext';

const ProductPage: React.FC = () => {
    const { id } = useParams<{ id: string }>();
    const [quantity, setQuantity] = useState(1);
    const [selectedSize, setSelectedSize] = useState<string>('');
    const [activeImageIndex, setActiveImageIndex] = useState(0);
    const { addItem } = useCart();
    const { isInWishlist, toggleWishlist } = useWishlist();

    const product = products.find(p => p.id === id);
    const isWishlisted = product ? isInWishlist(product.id) : false;

    const sizes = ['XS', 'S', 'M', 'L', 'XL', 'XXL'];

    // Get all images
    const allImages = product ? [product.image, ...(product.additionalImages || [])] : [];

    // Related products (same category)
    const relatedProducts = product
        ? products.filter(p => p.category === product.category && p.id !== product.id).slice(0, 4)
        : [];

    useEffect(() => {
        window.scrollTo(0, 0);
    }, [id]);

    if (!product) {
        return (
            <div className="min-h-screen bg-bg-primary flex items-center justify-center">
                <div className="text-center">
                    <h1 className="text-2xl font-bold text-white mb-4">Product not found</h1>
                    <Link to="/shop" className="text-accent hover:underline">
                        Back to Shop
                    </Link>
                </div>
            </div>
        );
    }

    const handleAddToCart = () => {
        if (!selectedSize && product.category !== 'Accessories') {
            alert('Please select a size');
            return;
        }
        addItem(product, quantity, selectedSize);
    };

    return (
        <div className="min-h-screen bg-bg-primary pb-20">
            {/* Breadcrumb */}
            <div className="max-w-8xl mx-auto px-4 md:px-8 py-4">
                <nav className="flex items-center gap-2 text-sm text-zinc-400">
                    <Link to="/" className="hover:text-white transition-colors">Home</Link>
                    <span>/</span>
                    <Link to="/shop" className="hover:text-white transition-colors">Shop</Link>
                    <span>/</span>
                    <Link to={`/shop/${product.category.toLowerCase()}`} className="hover:text-white transition-colors">
                        {product.category}
                    </Link>
                    <span>/</span>
                    <span className="text-white truncate max-w-[200px]">{product.name}</span>
                </nav>
            </div>

            {/* Product Section */}
            <div className="max-w-8xl mx-auto px-4 md:px-8">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
                    {/* Image Gallery */}
                    <div className="space-y-4">
                        {/* Main Image */}
                        <div className="relative aspect-square rounded-2xl overflow-hidden bg-bg-secondary">
                            <img
                                src={allImages[activeImageIndex]}
                                alt={product.name}
                                className="w-full h-full object-cover"
                            />

                            {/* Navigation Arrows */}
                            {allImages.length > 1 && (
                                <>
                                    <button
                                        onClick={() => setActiveImageIndex(prev => prev === 0 ? allImages.length - 1 : prev - 1)}
                                        className="absolute left-4 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-black/50 text-white flex items-center justify-center hover:bg-black/70 transition-colors"
                                    >
                                        <ChevronLeft className="w-5 h-5" />
                                    </button>
                                    <button
                                        onClick={() => setActiveImageIndex(prev => prev === allImages.length - 1 ? 0 : prev + 1)}
                                        className="absolute right-4 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-black/50 text-white flex items-center justify-center hover:bg-black/70 transition-colors"
                                    >
                                        <ChevronRight className="w-5 h-5" />
                                    </button>
                                </>
                            )}

                            {/* Badge */}
                            {product.badge && (
                                <span className={`absolute top-4 left-4 px-3 py-1 text-xs font-bold uppercase rounded ${product.badge === 'new' ? 'bg-accent text-black' :
                                        product.badge === 'hot' ? 'bg-red-500 text-white' :
                                            product.badge === 'sale' ? 'bg-green-500 text-white' :
                                                'bg-white/20 text-white'
                                    }`}>
                                    {product.badge}
                                </span>
                            )}
                        </div>

                        {/* Thumbnails */}
                        {allImages.length > 1 && (
                            <div className="flex gap-4 overflow-x-auto pb-2">
                                {allImages.map((img, index) => (
                                    <button
                                        key={index}
                                        onClick={() => setActiveImageIndex(index)}
                                        className={`flex-shrink-0 w-20 h-20 rounded-lg overflow-hidden border-2 transition-colors ${activeImageIndex === index ? 'border-accent' : 'border-transparent'
                                            }`}
                                    >
                                        <img src={img} alt="" className="w-full h-full object-cover" />
                                    </button>
                                ))}
                            </div>
                        )}
                    </div>

                    {/* Product Details */}
                    <div className="lg:py-8">
                        {/* Vendor */}
                        {product.vendor && (
                            <p className="text-sm text-zinc-400 mb-2">{product.vendor}</p>
                        )}

                        {/* Title */}
                        <h1 className="text-3xl md:text-4xl font-bold text-white mb-4">{product.name}</h1>

                        {/* Rating */}
                        {product.rating && (
                            <div className="flex items-center gap-2 mb-6">
                                <div className="flex items-center gap-0.5">
                                    {[...Array(5)].map((_, i) => (
                                        <Star
                                            key={i}
                                            className={`w-4 h-4 ${i < Math.floor(product.rating!) ? 'fill-yellow-400 text-yellow-400' : 'text-zinc-600'}`}
                                        />
                                    ))}
                                </div>
                                <span className="text-sm text-zinc-400">
                                    {product.rating} ({product.reviews} reviews)
                                </span>
                            </div>
                        )}

                        {/* Price */}
                        <div className="flex items-center gap-4 mb-8">
                            <span className="text-3xl font-bold text-white">${product.price}</span>
                            {product.originalPrice && (
                                <>
                                    <span className="text-xl text-zinc-500 line-through">${product.originalPrice}</span>
                                    <span className="px-2 py-1 bg-green-500/20 text-green-400 text-sm font-medium rounded">
                                        {Math.round((1 - product.price / product.originalPrice) * 100)}% OFF
                                    </span>
                                </>
                            )}
                        </div>

                        {/* Description */}
                        <p className="text-zinc-400 leading-relaxed mb-8">{product.description}</p>

                        {/* Size Selector */}
                        {product.category !== 'Accessories' && (
                            <div className="mb-8">
                                <div className="flex items-center justify-between mb-3">
                                    <h3 className="text-sm font-semibold text-white">Size</h3>
                                    <button className="text-sm text-accent hover:underline">Size Guide</button>
                                </div>
                                <div className="flex flex-wrap gap-2">
                                    {sizes.map((size) => (
                                        <button
                                            key={size}
                                            onClick={() => setSelectedSize(size)}
                                            className={`w-14 h-12 rounded-lg border font-medium transition-all ${selectedSize === size
                                                    ? 'bg-accent border-accent text-black'
                                                    : 'bg-white/5 border-white/10 text-white hover:border-white/30'
                                                }`}
                                        >
                                            {size}
                                        </button>
                                    ))}
                                </div>
                            </div>
                        )}

                        {/* Quantity & Actions */}
                        <div className="flex flex-wrap items-center gap-4 mb-8">
                            {/* Quantity */}
                            <div className="flex items-center gap-1 h-14 px-2 bg-bg-secondary border border-white/10 rounded-lg">
                                <button
                                    onClick={() => setQuantity(Math.max(1, quantity - 1))}
                                    className="p-2 text-zinc-400 hover:text-white transition-colors"
                                >
                                    <Minus className="w-4 h-4" />
                                </button>
                                <span className="w-12 text-center font-medium text-white">{quantity}</span>
                                <button
                                    onClick={() => setQuantity(quantity + 1)}
                                    className="p-2 text-zinc-400 hover:text-white transition-colors"
                                >
                                    <Plus className="w-4 h-4" />
                                </button>
                            </div>

                            {/* Add to Cart */}
                            <button
                                onClick={handleAddToCart}
                                className="flex-1 h-14 bg-accent hover:bg-accent-hover text-black font-semibold rounded-lg transition-all shadow-lg shadow-accent/20 flex items-center justify-center gap-2"
                            >
                                <span className="material-symbols-outlined !text-[20px]">shopping_bag</span>
                                Add to Cart - ${(product.price * quantity).toFixed(2)}
                            </button>

                            {/* Wishlist */}
                            <button
                                onClick={() => toggleWishlist(product)}
                                className={`w-14 h-14 rounded-lg border flex items-center justify-center transition-all ${isWishlisted
                                        ? 'bg-red-500/20 border-red-500/50 text-red-400'
                                        : 'bg-white/5 border-white/10 text-zinc-400 hover:text-white hover:border-white/30'
                                    }`}
                            >
                                <Heart className={`w-5 h-5 ${isWishlisted ? 'fill-current' : ''}`} />
                            </button>
                        </div>

                        {/* Trust Badges */}
                        <div className="grid grid-cols-3 gap-4 py-6 border-t border-white/5">
                            <div className="text-center">
                                <Truck className="w-6 h-6 text-accent mx-auto mb-2" />
                                <p className="text-xs text-zinc-400">Free Shipping</p>
                            </div>
                            <div className="text-center">
                                <RefreshCw className="w-6 h-6 text-accent mx-auto mb-2" />
                                <p className="text-xs text-zinc-400">30-Day Returns</p>
                            </div>
                            <div className="text-center">
                                <Shield className="w-6 h-6 text-accent mx-auto mb-2" />
                                <p className="text-xs text-zinc-400">Secure Checkout</p>
                            </div>
                        </div>

                        {/* Tags */}
                        {product.tags && product.tags.length > 0 && (
                            <div className="pt-6 border-t border-white/5">
                                <p className="text-sm text-zinc-500 mb-2">Tags:</p>
                                <div className="flex flex-wrap gap-2">
                                    {product.tags.map((tag) => (
                                        <Link
                                            key={tag}
                                            to={`/shop?tag=${tag}`}
                                            className="px-3 py-1 bg-white/5 hover:bg-white/10 text-zinc-400 text-xs rounded-full transition-colors"
                                        >
                                            {tag}
                                        </Link>
                                    ))}
                                </div>
                            </div>
                        )}
                    </div>
                </div>
            </div>

            {/* Related Products */}
            {relatedProducts.length > 0 && (
                <div className="max-w-8xl mx-auto px-4 md:px-8 mt-20">
                    <h2 className="text-2xl font-bold text-white mb-8">You May Also Like</h2>
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
                        {relatedProducts.map((p) => (
                            <Link key={p.id} to={`/product/${p.id}`} className="group">
                                <div className="aspect-square rounded-xl overflow-hidden bg-bg-secondary mb-3">
                                    <img
                                        src={p.image}
                                        alt={p.name}
                                        className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                                    />
                                </div>
                                <h3 className="font-medium text-white truncate group-hover:text-accent transition-colors">
                                    {p.name}
                                </h3>
                                <p className="text-lg font-semibold text-white">${p.price}</p>
                            </Link>
                        ))}
                    </div>
                </div>
            )}
        </div>
    );
};

export default ProductPage;
