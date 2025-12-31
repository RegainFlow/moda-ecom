import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { User, Package, Heart, MapPin, LogOut, Eye, EyeOff } from 'lucide-react';
import { useUser } from '../context/UserContext';
import { useWishlist } from '../context/WishlistContext';

// Tab types
type AccountTab = 'profile' | 'orders' | 'wishlist' | 'addresses';

const AccountPage: React.FC = () => {
    const { user, isAuthenticated, login, register, logout, isLoading } = useUser();
    const { items: wishlistItems, removeFromWishlist } = useWishlist();
    const [activeTab, setActiveTab] = useState<AccountTab>('profile');
    const [isLoginMode, setIsLoginMode] = useState(true);
    const [showPassword, setShowPassword] = useState(false);
    const [formData, setFormData] = useState({
        email: '',
        password: '',
        firstName: '',
        lastName: '',
    });

    const handleAuth = async (e: React.FormEvent) => {
        e.preventDefault();
        if (isLoginMode) {
            await login(formData.email, formData.password);
        } else {
            await register(formData.email, formData.password, formData.firstName, formData.lastName);
        }
    };

    // Mock orders for demo
    const mockOrders = [
        { id: 'MODA-12345678', date: '2024-12-20', status: 'Delivered', total: 234.00, items: 3 },
        { id: 'MODA-12345679', date: '2024-12-15', status: 'Shipped', total: 89.00, items: 1 },
    ];

    const tabs = [
        { id: 'profile' as AccountTab, label: 'Profile', icon: User },
        { id: 'orders' as AccountTab, label: 'Orders', icon: Package },
        { id: 'wishlist' as AccountTab, label: 'Wishlist', icon: Heart },
        { id: 'addresses' as AccountTab, label: 'Addresses', icon: MapPin },
    ];

    // Not authenticated - show login/register form
    if (!isAuthenticated) {
        return (
            <div className="min-h-screen bg-bg-primary flex items-center justify-center py-12 px-4">
                <div className="w-full max-w-md">
                    <div className="text-center mb-8">
                        <h1 className="text-3xl font-bold text-white mb-2">
                            {isLoginMode ? 'Welcome Back' : 'Create Account'}
                        </h1>
                        <p className="text-zinc-400">
                            {isLoginMode ? 'Sign in to your MODA account' : 'Join the MODA community'}
                        </p>
                    </div>

                    <div className="bg-bg-secondary rounded-xl border border-white/5 p-6 md:p-8">
                        <form onSubmit={handleAuth} className="space-y-5">
                            {!isLoginMode && (
                                <div className="grid grid-cols-2 gap-4">
                                    <div>
                                        <label className="text-sm text-zinc-400 mb-2 block">First Name</label>
                                        <input
                                            type="text"
                                            required={!isLoginMode}
                                            value={formData.firstName}
                                            onChange={(e) => setFormData({ ...formData, firstName: e.target.value })}
                                            className="w-full h-12 px-4 rounded-lg bg-bg-primary border border-white/10 text-white placeholder-zinc-500 focus:border-accent focus:ring-1 focus:ring-accent outline-none"
                                        />
                                    </div>
                                    <div>
                                        <label className="text-sm text-zinc-400 mb-2 block">Last Name</label>
                                        <input
                                            type="text"
                                            required={!isLoginMode}
                                            value={formData.lastName}
                                            onChange={(e) => setFormData({ ...formData, lastName: e.target.value })}
                                            className="w-full h-12 px-4 rounded-lg bg-bg-primary border border-white/10 text-white placeholder-zinc-500 focus:border-accent focus:ring-1 focus:ring-accent outline-none"
                                        />
                                    </div>
                                </div>
                            )}

                            <div>
                                <label className="text-sm text-zinc-400 mb-2 block">Email</label>
                                <input
                                    type="email"
                                    required
                                    value={formData.email}
                                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                                    className="w-full h-12 px-4 rounded-lg bg-bg-primary border border-white/10 text-white placeholder-zinc-500 focus:border-accent focus:ring-1 focus:ring-accent outline-none"
                                    placeholder="your@email.com"
                                />
                            </div>

                            <div>
                                <label className="text-sm text-zinc-400 mb-2 block">Password</label>
                                <div className="relative">
                                    <input
                                        type={showPassword ? 'text' : 'password'}
                                        required
                                        value={formData.password}
                                        onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                                        className="w-full h-12 px-4 pr-12 rounded-lg bg-bg-primary border border-white/10 text-white placeholder-zinc-500 focus:border-accent focus:ring-1 focus:ring-accent outline-none"
                                        placeholder="••••••••"
                                    />
                                    <button
                                        type="button"
                                        onClick={() => setShowPassword(!showPassword)}
                                        className="absolute right-4 top-1/2 -translate-y-1/2 text-zinc-400 hover:text-white"
                                    >
                                        {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                                    </button>
                                </div>
                            </div>

                            {isLoginMode && (
                                <div className="flex justify-end">
                                    <button type="button" className="text-sm text-accent hover:underline">
                                        Forgot password?
                                    </button>
                                </div>
                            )}

                            <button
                                type="submit"
                                disabled={isLoading}
                                className="w-full h-12 bg-accent hover:bg-accent-hover disabled:bg-accent/50 text-black font-semibold rounded-lg transition-colors flex items-center justify-center gap-2"
                            >
                                {isLoading ? (
                                    <>
                                        <span className="animate-spin material-symbols-outlined !text-[18px]">progress_activity</span>
                                        {isLoginMode ? 'Signing in...' : 'Creating account...'}
                                    </>
                                ) : (
                                    isLoginMode ? 'Sign In' : 'Create Account'
                                )}
                            </button>
                        </form>

                        <div className="mt-6 text-center">
                            <p className="text-zinc-400 text-sm">
                                {isLoginMode ? "Don't have an account? " : 'Already have an account? '}
                                <button
                                    onClick={() => setIsLoginMode(!isLoginMode)}
                                    className="text-accent hover:underline"
                                >
                                    {isLoginMode ? 'Sign up' : 'Sign in'}
                                </button>
                            </p>
                        </div>

                        {/* Demo Notice */}
                        <div className="mt-6 p-4 bg-accent/10 border border-accent/30 rounded-lg">
                            <p className="text-xs text-accent font-medium mb-1">Demo Mode</p>
                            <p className="text-xs text-zinc-400">
                                Enter any email and password to access the account dashboard.
                            </p>
                        </div>
                    </div>
                </div>
            </div>
        );
    }

    // Authenticated - show account dashboard
    return (
        <div className="min-h-screen bg-bg-primary pb-20">
            {/* Header */}
            <div className="bg-bg-secondary border-b border-white/5">
                <div className="max-w-6xl mx-auto px-4 md:px-8 py-8">
                    <h1 className="text-3xl font-bold text-white">My Account</h1>
                    <p className="text-zinc-400 mt-1">Welcome back, {user?.firstName || 'there'}!</p>
                </div>
            </div>

            <div className="max-w-6xl mx-auto px-4 md:px-8 py-8">
                <div className="flex flex-col md:flex-row gap-8">
                    {/* Sidebar */}
                    <div className="w-full md:w-64 flex-shrink-0">
                        <nav className="bg-bg-secondary rounded-xl border border-white/5 p-2">
                            {tabs.map((tab) => (
                                <button
                                    key={tab.id}
                                    onClick={() => setActiveTab(tab.id)}
                                    className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-colors ${activeTab === tab.id
                                            ? 'bg-accent/20 text-accent'
                                            : 'text-zinc-400 hover:text-white hover:bg-white/5'
                                        }`}
                                >
                                    <tab.icon className="w-5 h-5" />
                                    {tab.label}
                                </button>
                            ))}
                            <hr className="my-2 border-white/5" />
                            <button
                                onClick={logout}
                                className="w-full flex items-center gap-3 px-4 py-3 rounded-lg text-zinc-400 hover:text-red-400 hover:bg-red-500/10 transition-colors"
                            >
                                <LogOut className="w-5 h-5" />
                                Sign Out
                            </button>
                        </nav>
                    </div>

                    {/* Content */}
                    <div className="flex-1">
                        {/* Profile Tab */}
                        {activeTab === 'profile' && (
                            <div className="bg-bg-secondary rounded-xl border border-white/5 p-6">
                                <h2 className="text-xl font-semibold text-white mb-6">Profile Information</h2>
                                <div className="space-y-4">
                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                        <div>
                                            <label className="text-sm text-zinc-400 mb-2 block">First Name</label>
                                            <input
                                                type="text"
                                                defaultValue={user?.firstName}
                                                className="w-full h-12 px-4 rounded-lg bg-bg-primary border border-white/10 text-white focus:border-accent focus:ring-1 focus:ring-accent outline-none"
                                            />
                                        </div>
                                        <div>
                                            <label className="text-sm text-zinc-400 mb-2 block">Last Name</label>
                                            <input
                                                type="text"
                                                defaultValue={user?.lastName}
                                                className="w-full h-12 px-4 rounded-lg bg-bg-primary border border-white/10 text-white focus:border-accent focus:ring-1 focus:ring-accent outline-none"
                                            />
                                        </div>
                                    </div>
                                    <div>
                                        <label className="text-sm text-zinc-400 mb-2 block">Email</label>
                                        <input
                                            type="email"
                                            defaultValue={user?.email}
                                            className="w-full h-12 px-4 rounded-lg bg-bg-primary border border-white/10 text-white focus:border-accent focus:ring-1 focus:ring-accent outline-none"
                                        />
                                    </div>
                                    <button className="h-11 px-6 bg-accent hover:bg-accent-hover text-black font-semibold rounded-lg transition-colors">
                                        Save Changes
                                    </button>
                                </div>
                            </div>
                        )}

                        {/* Orders Tab */}
                        {activeTab === 'orders' && (
                            <div className="bg-bg-secondary rounded-xl border border-white/5 p-6">
                                <h2 className="text-xl font-semibold text-white mb-6">Order History</h2>
                                {mockOrders.length > 0 ? (
                                    <div className="space-y-4">
                                        {mockOrders.map((order) => (
                                            <div key={order.id} className="flex items-center justify-between p-4 bg-bg-primary rounded-lg border border-white/5">
                                                <div>
                                                    <p className="font-medium text-white">{order.id}</p>
                                                    <p className="text-sm text-zinc-400">{order.date} • {order.items} items</p>
                                                </div>
                                                <div className="text-right">
                                                    <p className="font-semibold text-white">${order.total.toFixed(2)}</p>
                                                    <span className={`text-xs px-2 py-1 rounded ${order.status === 'Delivered' ? 'bg-green-500/20 text-green-400' : 'bg-blue-500/20 text-blue-400'
                                                        }`}>
                                                        {order.status}
                                                    </span>
                                                </div>
                                            </div>
                                        ))}
                                    </div>
                                ) : (
                                    <p className="text-zinc-400 text-center py-8">No orders yet.</p>
                                )}
                            </div>
                        )}

                        {/* Wishlist Tab */}
                        {activeTab === 'wishlist' && (
                            <div className="bg-bg-secondary rounded-xl border border-white/5 p-6">
                                <h2 className="text-xl font-semibold text-white mb-6">My Wishlist</h2>
                                {wishlistItems.length > 0 ? (
                                    <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                                        {wishlistItems.map((item) => (
                                            <div key={item.id} className="group relative">
                                                <Link to={`/product/${item.id}`} className="block aspect-square rounded-lg overflow-hidden bg-bg-primary">
                                                    <img src={item.image} alt={item.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform" />
                                                </Link>
                                                <button
                                                    onClick={() => removeFromWishlist(item.id)}
                                                    className="absolute top-2 right-2 w-8 h-8 rounded-full bg-red-500 text-white flex items-center justify-center text-sm"
                                                >
                                                    ×
                                                </button>
                                                <p className="mt-2 font-medium text-white truncate">{item.name}</p>
                                                <p className="text-accent font-semibold">${item.price}</p>
                                            </div>
                                        ))}
                                    </div>
                                ) : (
                                    <div className="text-center py-8">
                                        <p className="text-zinc-400 mb-4">Your wishlist is empty.</p>
                                        <Link to="/shop" className="text-accent hover:underline">Browse products</Link>
                                    </div>
                                )}
                            </div>
                        )}

                        {/* Addresses Tab */}
                        {activeTab === 'addresses' && (
                            <div className="bg-bg-secondary rounded-xl border border-white/5 p-6">
                                <h2 className="text-xl font-semibold text-white mb-6">Saved Addresses</h2>
                                <div className="text-center py-8">
                                    <p className="text-zinc-400 mb-4">No saved addresses.</p>
                                    <button className="px-6 py-3 bg-accent hover:bg-accent-hover text-black font-semibold rounded-lg transition-colors">
                                        Add Address
                                    </button>
                                </div>
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
};

export default AccountPage;
