import React from 'react';
import { Link } from 'react-router-dom';

const Footer: React.FC = () => {
    const currentYear = new Date().getFullYear();

    const shopLinks = [
        { name: 'New Arrivals', href: '/shop?sort=newest' },
        { name: 'Best Sellers', href: '/shop?sort=popular' },
        { name: 'Men\'s Collection', href: '/shop/men' },
        { name: 'Women\'s Collection', href: '/shop/women' },
        { name: 'Sale', href: '/shop/sale' },
    ];

    const supportLinks = [
        { name: 'Help Center', href: '/contact' },
        { name: 'Shipping & Returns', href: '/shipping' },
        { name: 'Size Guide', href: '/size-guide' },
        { name: 'Contact Us', href: '/contact' },
    ];

    const companyLinks = [
        { name: 'About Us', href: '/about' },
        { name: 'Careers', href: '/careers' },
        { name: 'Press', href: '/press' },
    ];

    return (
        <footer className="bg-bg-secondary text-zinc-400 border-t border-white/5">
            {/* Main Footer */}
            <div className="max-w-8xl mx-auto px-4 md:px-8 py-16">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
                    {/* Brand Column */}
                    <div className="lg:col-span-1">
                        <Link to="/" className="flex items-center gap-2 mb-6">
                            <div className="w-8 h-8 rounded-lg bg-accent flex items-center justify-center">
                                <span className="material-symbols-outlined text-black !text-[18px]">diamond</span>
                            </div>
                            <span className="text-xl font-bold tracking-tight text-white">MODA</span>
                        </Link>
                        <p className="text-sm leading-relaxed mb-6">
                            Future-ready streetwear sourced from the best artisans globally. Authentic, minimal, and always ahead of the curve.
                        </p>

                        {/* Social Links */}
                        <div className="flex gap-3">
                            <a
                                href="https://instagram.com"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-accent hover:text-black transition-all"
                            >
                                <span className="material-symbols-outlined !text-[18px]">photo_camera</span>
                            </a>
                            <a
                                href="https://twitter.com"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-accent hover:text-black transition-all"
                            >
                                <span className="material-symbols-outlined !text-[18px]">alternate_email</span>
                            </a>
                            <a
                                href="https://tiktok.com"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-accent hover:text-black transition-all"
                            >
                                <span className="material-symbols-outlined !text-[18px]">music_note</span>
                            </a>
                        </div>
                    </div>

                    {/* Shop Links */}
                    <div>
                        <h4 className="text-white font-semibold mb-6">Shop</h4>
                        <ul className="space-y-3">
                            {shopLinks.map((link) => (
                                <li key={link.name}>
                                    <Link
                                        to={link.href}
                                        className="text-sm hover:text-accent transition-colors"
                                    >
                                        {link.name}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Support Links */}
                    <div>
                        <h4 className="text-white font-semibold mb-6">Support</h4>
                        <ul className="space-y-3">
                            {supportLinks.map((link) => (
                                <li key={link.name}>
                                    <Link
                                        to={link.href}
                                        className="text-sm hover:text-accent transition-colors"
                                    >
                                        {link.name}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Newsletter */}
                    <div>
                        <h4 className="text-white font-semibold mb-6">Stay in the loop</h4>
                        <p className="text-sm mb-4">Subscribe for exclusive drops and early access.</p>
                        <form className="space-y-3">
                            <div className="flex gap-2">
                                <input
                                    type="email"
                                    placeholder="Email address"
                                    className="flex-1 h-11 px-4 rounded-lg bg-bg-primary border border-white/10 text-sm text-white placeholder-zinc-500 focus:border-accent focus:ring-1 focus:ring-accent outline-none transition-all"
                                />
                                <button
                                    type="submit"
                                    className="h-11 px-5 rounded-lg bg-accent hover:bg-accent-hover text-black font-semibold text-sm transition-colors"
                                >
                                    Join
                                </button>
                            </div>
                            <p className="text-xs text-zinc-500">
                                By subscribing, you agree to our Privacy Policy.
                            </p>
                        </form>
                    </div>
                </div>
            </div>

            {/* Bottom Bar */}
            <div className="border-t border-white/5">
                <div className="max-w-8xl mx-auto px-4 md:px-8 py-6">
                    <div className="flex flex-col md:flex-row justify-between items-center gap-4">
                        <p className="text-xs text-zinc-500">
                            © {currentYear} MODA Inc. All rights reserved.
                        </p>
                        <div className="flex gap-6">
                            <Link to="/privacy" className="text-xs text-zinc-500 hover:text-white transition-colors">
                                Privacy Policy
                            </Link>
                            <Link to="/terms" className="text-xs text-zinc-500 hover:text-white transition-colors">
                                Terms of Service
                            </Link>
                            <Link to="/cookies" className="text-xs text-zinc-500 hover:text-white transition-colors">
                                Cookies
                            </Link>
                        </div>
                    </div>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
