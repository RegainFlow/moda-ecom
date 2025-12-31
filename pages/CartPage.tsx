import React from 'react';
import { Link } from 'react-router-dom';
import { Minus, Plus, Trash2, ArrowRight, ArrowLeft, ShoppingBag } from 'lucide-react';
import { useCart } from '../context/CartContext';

const CartPage: React.FC = () => {
    const { items, updateQuantity, removeItem, subtotal, clearCart } = useCart();

    const shipping = 0; // Free shipping
    const tax = subtotal * 0.0825; // Example: 8.25% tax
    const total = subtotal + shipping + tax;

    if (items.length === 0) {
        return (
            <div className="min-h-screen bg-bg-primary flex items-center justify-center">
                <div className="text-center max-w-md mx-auto px-4">
                    <div className="w-20 h-20 rounded-full bg-white/5 flex items-center justify-center mx-auto mb-6">
                        <ShoppingBag className="w-10 h-10 text-zinc-600" />
                    </div>
                    <h1 className="text-2xl font-bold text-white mb-3">Your cart is empty</h1>
                    <p className="text-zinc-400 mb-8">
                        Looks like you haven't added anything to your cart yet.
                    </p>
                    <Link
                        to="/shop"
                        className="inline-flex items-center gap-2 px-6 py-3 bg-accent hover:bg-accent-hover text-black font-semibold rounded-lg transition-colors"
                    >
                        Start Shopping
                        <ArrowRight className="w-4 h-4" />
                    </Link>
                </div>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-bg-primary pb-20">
            {/* Header */}
            <div className="bg-bg-secondary border-b border-white/5">
                <div className="max-w-8xl mx-auto px-4 md:px-8 py-8">
                    <h1 className="text-3xl md:text-4xl font-bold text-white">Shopping Cart</h1>
                    <p className="text-zinc-400 mt-2">{items.length} items</p>
                </div>
            </div>

            <div className="max-w-8xl mx-auto px-4 md:px-8 py-8">
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                    {/* Cart Items */}
                    <div className="lg:col-span-2 space-y-4">
                        {items.map((item) => (
                            <div
                                key={`${item.id}-${item.selectedSize}-${item.selectedColor}`}
                                className="flex gap-6 p-4 bg-bg-secondary rounded-xl border border-white/5"
                            >
                                {/* Image */}
                                <Link
                                    to={`/product/${item.id}`}
                                    className="w-28 h-28 flex-shrink-0 rounded-lg overflow-hidden bg-bg-primary"
                                >
                                    <img
                                        src={item.image}
                                        alt={item.name}
                                        className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
                                    />
                                </Link>

                                {/* Details */}
                                <div className="flex-1 flex flex-col justify-between min-w-0">
                                    <div>
                                        <Link
                                            to={`/product/${item.id}`}
                                            className="font-medium text-white hover:text-accent transition-colors"
                                        >
                                            {item.name}
                                        </Link>
                                        <p className="text-sm text-zinc-400 mt-0.5">
                                            {item.category}
                                            {item.selectedSize && ` • Size: ${item.selectedSize}`}
                                        </p>
                                        <p className="text-lg font-semibold text-white mt-2">
                                            ${item.price.toFixed(2)}
                                        </p>
                                    </div>

                                    <div className="flex items-center justify-between mt-4">
                                        {/* Quantity Controls */}
                                        <div className="flex items-center gap-1 bg-bg-primary border border-white/10 rounded-lg">
                                            <button
                                                onClick={() => updateQuantity(item.id, item.quantity - 1)}
                                                className="p-2 text-zinc-400 hover:text-white transition-colors"
                                            >
                                                <Minus className="w-4 h-4" />
                                            </button>
                                            <span className="w-10 text-center font-medium text-white">
                                                {item.quantity}
                                            </span>
                                            <button
                                                onClick={() => updateQuantity(item.id, item.quantity + 1)}
                                                className="p-2 text-zinc-400 hover:text-white transition-colors"
                                            >
                                                <Plus className="w-4 h-4" />
                                            </button>
                                        </div>

                                        {/* Subtotal & Remove */}
                                        <div className="flex items-center gap-4">
                                            <span className="text-lg font-semibold text-white">
                                                ${(item.price * item.quantity).toFixed(2)}
                                            </span>
                                            <button
                                                onClick={() => removeItem(item.id)}
                                                className="p-2 text-zinc-500 hover:text-red-500 transition-colors"
                                            >
                                                <Trash2 className="w-5 h-5" />
                                            </button>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        ))}

                        {/* Continue Shopping */}
                        <div className="pt-4 flex justify-between items-center">
                            <Link
                                to="/shop"
                                className="flex items-center gap-2 text-zinc-400 hover:text-white transition-colors"
                            >
                                <ArrowLeft className="w-4 h-4" />
                                Continue Shopping
                            </Link>
                            <button
                                onClick={clearCart}
                                className="text-sm text-zinc-500 hover:text-red-400 transition-colors"
                            >
                                Clear Cart
                            </button>
                        </div>
                    </div>

                    {/* Order Summary */}
                    <div className="lg:col-span-1">
                        <div className="sticky top-24 bg-bg-secondary rounded-xl border border-white/5 p-6">
                            <h2 className="text-lg font-semibold text-white mb-6">Order Summary</h2>

                            {/* Promo Code */}
                            <div className="mb-6">
                                <label className="text-sm text-zinc-400 mb-2 block">Promo Code</label>
                                <div className="flex gap-2">
                                    <input
                                        type="text"
                                        placeholder="Enter code"
                                        className="flex-1 h-11 px-4 rounded-lg bg-bg-primary border border-white/10 text-sm text-white placeholder-zinc-500 focus:border-accent focus:ring-1 focus:ring-accent outline-none"
                                    />
                                    <button className="h-11 px-4 bg-white/5 hover:bg-white/10 border border-white/10 text-white font-medium rounded-lg transition-colors">
                                        Apply
                                    </button>
                                </div>
                            </div>

                            {/* Summary Lines */}
                            <div className="space-y-3 pb-6 border-b border-white/5">
                                <div className="flex justify-between text-sm">
                                    <span className="text-zinc-400">Subtotal</span>
                                    <span className="text-white font-medium">${subtotal.toFixed(2)}</span>
                                </div>
                                <div className="flex justify-between text-sm">
                                    <span className="text-zinc-400">Shipping</span>
                                    <span className="text-green-400 font-medium">Free</span>
                                </div>
                                <div className="flex justify-between text-sm">
                                    <span className="text-zinc-400">Estimated Tax</span>
                                    <span className="text-white font-medium">${tax.toFixed(2)}</span>
                                </div>
                            </div>

                            {/* Total */}
                            <div className="flex justify-between py-6">
                                <span className="text-lg font-semibold text-white">Total</span>
                                <span className="text-2xl font-bold text-white">${total.toFixed(2)}</span>
                            </div>

                            {/* Checkout Button */}
                            <Link
                                to="/checkout"
                                className="flex w-full items-center justify-center gap-2 h-14 bg-accent hover:bg-accent-hover text-black font-semibold rounded-lg transition-all shadow-lg shadow-accent/20"
                            >
                                Proceed to Checkout
                                <ArrowRight className="w-4 h-4" />
                            </Link>

                            {/* Trust Badges */}
                            <div className="flex items-center justify-center gap-4 mt-6 text-zinc-500">
                                <span className="material-symbols-outlined !text-[20px]">lock</span>
                                <span className="text-xs">Secure SSL Checkout</span>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default CartPage;
