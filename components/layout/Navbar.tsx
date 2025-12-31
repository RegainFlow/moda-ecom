import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useCart } from '../../context/CartContext';
import { useWishlist } from '../../context/WishlistContext';
import { Heart, ShoppingBag, User, Search, Menu, X } from 'lucide-react';

const Navbar: React.FC = () => {
    const [isMenuOpen, setIsMenuOpen] = React.useState(false);
    const [isSearchOpen, setIsSearchOpen] = React.useState(false);
    const { itemCount, openCart } = useCart();
    const { itemCount: wishlistCount } = useWishlist();
    const location = useLocation();

    const navLinks = [
        { name: 'Shop', href: '/shop' },
        { name: 'Men', href: '/shop/men' },
        { name: 'Women', href: '/shop/women' },
        { name: 'Accessories', href: '/shop/accessories' },
        { name: 'Sale', href: '/shop/sale', isAccent: true },
    ];

    const isActive = (href: string) => location.pathname === href;

    return (
        <>
            <header className="sticky top-0 z-50 w-full bg-bg-primary/90 backdrop-blur-lg border-b border-white/5">
                <div className="max-w-8xl mx-auto px-4 md:px-8">
                    <div className="flex items-center justify-between h-16 md:h-18">
                        {/* Mobile Menu Button */}
                        <button
                            className="lg:hidden p-2 -ml-2 text-zinc-400 hover:text-white transition-colors"
                            onClick={() => setIsMenuOpen(true)}
                        >
                            <Menu className="w-6 h-6" />
                        </button>

                        {/* Logo */}
                        <Link to="/" className="flex items-center gap-2 group">
                            <div className="w-8 h-8 rounded-lg bg-accent flex items-center justify-center shadow-lg shadow-accent/20">
                                <span className="material-symbols-outlined text-black !text-[18px]">diamond</span>
                            </div>
                            <span className="text-xl font-bold tracking-tight text-white hidden sm:block">
                                MODA
                            </span>
                        </Link>

                        {/* Desktop Navigation */}
                        <nav className="hidden lg:flex items-center gap-8">
                            {navLinks.map((link) => (
                                <Link
                                    key={link.name}
                                    to={link.href}
                                    className={`text-sm font-medium transition-colors ${link.isAccent
                                            ? 'text-accent hover:text-accent-hover'
                                            : isActive(link.href)
                                                ? 'text-white'
                                                : 'text-zinc-400 hover:text-white'
                                        }`}
                                >
                                    {link.name}
                                </Link>
                            ))}
                        </nav>

                        {/* Actions */}
                        <div className="flex items-center gap-1 md:gap-2">
                            {/* Search - Desktop */}
                            <div className="hidden lg:flex relative w-56 group">
                                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-zinc-500 group-focus-within:text-accent transition-colors" />
                                <input
                                    type="text"
                                    placeholder="Search products..."
                                    className="w-full h-10 pl-10 pr-4 rounded-lg bg-bg-secondary border border-white/5 text-sm focus:ring-1 focus:ring-accent focus:border-accent placeholder-zinc-500 text-white transition-all outline-none"
                                />
                            </div>

                            {/* Search - Mobile */}
                            <button
                                className="lg:hidden p-2 text-zinc-400 hover:text-white transition-colors"
                                onClick={() => setIsSearchOpen(!isSearchOpen)}
                            >
                                <Search className="w-5 h-5" />
                            </button>

                            {/* Wishlist */}
                            <Link
                                to="/account/wishlist"
                                className="relative p-2 text-zinc-400 hover:text-white transition-colors"
                            >
                                <Heart className="w-5 h-5" />
                                {wishlistCount > 0 && (
                                    <span className="absolute top-0.5 right-0 w-4 h-4 bg-accent text-black text-[10px] font-bold flex items-center justify-center rounded-full">
                                        {wishlistCount}
                                    </span>
                                )}
                            </Link>

                            {/* Account */}
                            <Link
                                to="/account"
                                className="p-2 text-zinc-400 hover:text-white transition-colors"
                            >
                                <User className="w-5 h-5" />
                            </Link>

                            {/* Cart */}
                            <button
                                onClick={openCart}
                                className="relative p-2 text-zinc-400 hover:text-white transition-colors"
                            >
                                <ShoppingBag className="w-5 h-5" />
                                {itemCount > 0 && (
                                    <span className="absolute top-0.5 right-0 w-4 h-4 bg-accent text-black text-[10px] font-bold flex items-center justify-center rounded-full animate-in zoom-in duration-200">
                                        {itemCount}
                                    </span>
                                )}
                            </button>
                        </div>
                    </div>

                    {/* Mobile Search */}
                    {isSearchOpen && (
                        <div className="lg:hidden pb-4 animate-fade-in">
                            <div className="relative">
                                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-zinc-500" />
                                <input
                                    type="text"
                                    placeholder="Search products..."
                                    autoFocus
                                    className="w-full h-10 pl-10 pr-4 rounded-lg bg-bg-secondary border border-white/5 text-sm focus:ring-1 focus:ring-accent focus:border-accent placeholder-zinc-500 text-white transition-all outline-none"
                                />
                            </div>
                        </div>
                    )}
                </div>
            </header>

            {/* Mobile Navigation Drawer */}
            <div
                className={`fixed inset-0 z-[60] lg:hidden transition-opacity duration-300 ${isMenuOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'
                    }`}
            >
                {/* Backdrop */}
                <div
                    className="absolute inset-0 bg-black/80 backdrop-blur-sm"
                    onClick={() => setIsMenuOpen(false)}
                />

                {/* Menu Panel */}
                <div
                    className={`absolute inset-y-0 left-0 w-80 max-w-[calc(100%-3rem)] bg-bg-secondary border-r border-white/5 transform transition-transform duration-300 ease-out ${isMenuOpen ? 'translate-x-0' : '-translate-x-full'
                        }`}
                >
                    {/* Header */}
                    <div className="flex items-center justify-between p-4 border-b border-white/5">
                        <Link to="/" className="flex items-center gap-2" onClick={() => setIsMenuOpen(false)}>
                            <div className="w-8 h-8 rounded-lg bg-accent flex items-center justify-center">
                                <span className="material-symbols-outlined text-black !text-[18px]">diamond</span>
                            </div>
                            <span className="text-xl font-bold tracking-tight text-white">MODA</span>
                        </Link>
                        <button
                            onClick={() => setIsMenuOpen(false)}
                            className="p-2 text-zinc-400 hover:text-white transition-colors"
                        >
                            <X className="w-5 h-5" />
                        </button>
                    </div>

                    {/* Navigation Links */}
                    <nav className="p-4 space-y-1">
                        {navLinks.map((link) => (
                            <Link
                                key={link.name}
                                to={link.href}
                                onClick={() => setIsMenuOpen(false)}
                                className={`block px-4 py-3 rounded-lg text-base font-medium transition-colors ${link.isAccent
                                        ? 'text-accent hover:bg-accent/10'
                                        : isActive(link.href)
                                            ? 'bg-white/5 text-white'
                                            : 'text-zinc-300 hover:bg-white/5 hover:text-white'
                                    }`}
                            >
                                {link.name}
                            </Link>
                        ))}
                    </nav>

                    {/* Footer Links */}
                    <div className="absolute bottom-0 left-0 right-0 p-4 border-t border-white/5">
                        <div className="space-y-1">
                            <Link
                                to="/about"
                                onClick={() => setIsMenuOpen(false)}
                                className="block px-4 py-2 text-sm text-zinc-400 hover:text-white transition-colors"
                            >
                                About
                            </Link>
                            <Link
                                to="/contact"
                                onClick={() => setIsMenuOpen(false)}
                                className="block px-4 py-2 text-sm text-zinc-400 hover:text-white transition-colors"
                            >
                                Contact
                            </Link>
                        </div>
                    </div>
                </div>
            </div>
        </>
    );
};

export default Navbar;
