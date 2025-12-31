import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, CreditCard, Lock, Check } from 'lucide-react';
import { useCart } from '../context/CartContext';

const CheckoutPage: React.FC = () => {
    const { items, subtotal, clearCart } = useCart();
    const [step, setStep] = useState<'shipping' | 'payment' | 'success'>('shipping');
    const [isProcessing, setIsProcessing] = useState(false);

    const [shippingData, setShippingData] = useState({
        email: '',
        firstName: '',
        lastName: '',
        address: '',
        apartment: '',
        city: '',
        state: '',
        zip: '',
        phone: '',
    });

    const shipping = 0;
    const tax = subtotal * 0.0825;
    const total = subtotal + shipping + tax;

    const handleShippingSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        setStep('payment');
    };

    const handlePaymentSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setIsProcessing(true);

        // PLACEHOLDER: Stripe integration would go here
        // In production, call stripeService.createCheckoutSession()
        await new Promise(resolve => setTimeout(resolve, 2000));

        clearCart();
        setIsProcessing(false);
        setStep('success');
    };

    if (items.length === 0 && step !== 'success') {
        return (
            <div className="min-h-screen bg-bg-primary flex items-center justify-center">
                <div className="text-center max-w-md mx-auto px-4">
                    <h1 className="text-2xl font-bold text-white mb-3">Your cart is empty</h1>
                    <p className="text-zinc-400 mb-8">Add some items before checking out.</p>
                    <Link
                        to="/shop"
                        className="inline-flex items-center gap-2 px-6 py-3 bg-accent hover:bg-accent-hover text-black font-semibold rounded-lg transition-colors"
                    >
                        Continue Shopping
                    </Link>
                </div>
            </div>
        );
    }

    // Success State
    if (step === 'success') {
        return (
            <div className="min-h-screen bg-bg-primary flex items-center justify-center">
                <div className="text-center max-w-md mx-auto px-4">
                    <div className="w-20 h-20 rounded-full bg-green-500/20 flex items-center justify-center mx-auto mb-6">
                        <Check className="w-10 h-10 text-green-400" />
                    </div>
                    <h1 className="text-3xl font-bold text-white mb-3">Order Confirmed!</h1>
                    <p className="text-zinc-400 mb-2">Thank you for your purchase.</p>
                    <p className="text-zinc-500 text-sm mb-8">
                        Order #MODA-{Date.now().toString().slice(-8)}<br />
                        You'll receive a confirmation email shortly.
                    </p>
                    <div className="space-y-3">
                        <Link
                            to="/shop"
                            className="flex items-center justify-center gap-2 w-full px-6 py-3 bg-accent hover:bg-accent-hover text-black font-semibold rounded-lg transition-colors"
                        >
                            Continue Shopping
                        </Link>
                        <Link
                            to="/account"
                            className="flex items-center justify-center w-full px-6 py-3 bg-white/5 hover:bg-white/10 text-white font-medium rounded-lg border border-white/10 transition-colors"
                        >
                            View Orders
                        </Link>
                    </div>
                </div>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-bg-primary pb-20">
            {/* Header */}
            <div className="bg-bg-secondary border-b border-white/5">
                <div className="max-w-6xl mx-auto px-4 md:px-8 py-6">
                    <Link
                        to="/cart"
                        className="flex items-center gap-2 text-zinc-400 hover:text-white transition-colors mb-4"
                    >
                        <ArrowLeft className="w-4 h-4" />
                        Back to Cart
                    </Link>
                    <h1 className="text-2xl md:text-3xl font-bold text-white">Checkout</h1>

                    {/* Progress Steps */}
                    <div className="flex items-center gap-4 mt-6">
                        <div className="flex items-center gap-2">
                            <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-medium ${step === 'shipping' ? 'bg-accent text-black' : 'bg-green-500 text-white'
                                }`}>
                                {step === 'shipping' ? '1' : <Check className="w-4 h-4" />}
                            </div>
                            <span className="text-sm text-white">Shipping</span>
                        </div>
                        <div className="flex-1 h-px bg-white/10" />
                        <div className="flex items-center gap-2">
                            <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-medium ${step === 'payment' ? 'bg-accent text-black' : 'bg-white/10 text-zinc-400'
                                }`}>
                                2
                            </div>
                            <span className={`text-sm ${step === 'payment' ? 'text-white' : 'text-zinc-500'}`}>Payment</span>
                        </div>
                    </div>
                </div>
            </div>

            <div className="max-w-6xl mx-auto px-4 md:px-8 py-8">
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                    {/* Forms */}
                    <div className="lg:col-span-2">
                        {/* Shipping Form */}
                        {step === 'shipping' && (
                            <form onSubmit={handleShippingSubmit} className="space-y-6">
                                <div className="bg-bg-secondary rounded-xl border border-white/5 p-6">
                                    <h2 className="text-lg font-semibold text-white mb-6">Contact Information</h2>
                                    <input
                                        type="email"
                                        required
                                        placeholder="Email address"
                                        value={shippingData.email}
                                        onChange={(e) => setShippingData({ ...shippingData, email: e.target.value })}
                                        className="w-full h-12 px-4 rounded-lg bg-bg-primary border border-white/10 text-white placeholder-zinc-500 focus:border-accent focus:ring-1 focus:ring-accent outline-none"
                                    />
                                </div>

                                <div className="bg-bg-secondary rounded-xl border border-white/5 p-6">
                                    <h2 className="text-lg font-semibold text-white mb-6">Shipping Address</h2>
                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                        <input
                                            type="text"
                                            required
                                            placeholder="First name"
                                            value={shippingData.firstName}
                                            onChange={(e) => setShippingData({ ...shippingData, firstName: e.target.value })}
                                            className="h-12 px-4 rounded-lg bg-bg-primary border border-white/10 text-white placeholder-zinc-500 focus:border-accent focus:ring-1 focus:ring-accent outline-none"
                                        />
                                        <input
                                            type="text"
                                            required
                                            placeholder="Last name"
                                            value={shippingData.lastName}
                                            onChange={(e) => setShippingData({ ...shippingData, lastName: e.target.value })}
                                            className="h-12 px-4 rounded-lg bg-bg-primary border border-white/10 text-white placeholder-zinc-500 focus:border-accent focus:ring-1 focus:ring-accent outline-none"
                                        />
                                        <input
                                            type="text"
                                            required
                                            placeholder="Address"
                                            value={shippingData.address}
                                            onChange={(e) => setShippingData({ ...shippingData, address: e.target.value })}
                                            className="md:col-span-2 h-12 px-4 rounded-lg bg-bg-primary border border-white/10 text-white placeholder-zinc-500 focus:border-accent focus:ring-1 focus:ring-accent outline-none"
                                        />
                                        <input
                                            type="text"
                                            placeholder="Apartment, suite, etc. (optional)"
                                            value={shippingData.apartment}
                                            onChange={(e) => setShippingData({ ...shippingData, apartment: e.target.value })}
                                            className="md:col-span-2 h-12 px-4 rounded-lg bg-bg-primary border border-white/10 text-white placeholder-zinc-500 focus:border-accent focus:ring-1 focus:ring-accent outline-none"
                                        />
                                        <input
                                            type="text"
                                            required
                                            placeholder="City"
                                            value={shippingData.city}
                                            onChange={(e) => setShippingData({ ...shippingData, city: e.target.value })}
                                            className="h-12 px-4 rounded-lg bg-bg-primary border border-white/10 text-white placeholder-zinc-500 focus:border-accent focus:ring-1 focus:ring-accent outline-none"
                                        />
                                        <div className="grid grid-cols-2 gap-4">
                                            <input
                                                type="text"
                                                required
                                                placeholder="State"
                                                value={shippingData.state}
                                                onChange={(e) => setShippingData({ ...shippingData, state: e.target.value })}
                                                className="h-12 px-4 rounded-lg bg-bg-primary border border-white/10 text-white placeholder-zinc-500 focus:border-accent focus:ring-1 focus:ring-accent outline-none"
                                            />
                                            <input
                                                type="text"
                                                required
                                                placeholder="ZIP code"
                                                value={shippingData.zip}
                                                onChange={(e) => setShippingData({ ...shippingData, zip: e.target.value })}
                                                className="h-12 px-4 rounded-lg bg-bg-primary border border-white/10 text-white placeholder-zinc-500 focus:border-accent focus:ring-1 focus:ring-accent outline-none"
                                            />
                                        </div>
                                        <input
                                            type="tel"
                                            placeholder="Phone (optional)"
                                            value={shippingData.phone}
                                            onChange={(e) => setShippingData({ ...shippingData, phone: e.target.value })}
                                            className="md:col-span-2 h-12 px-4 rounded-lg bg-bg-primary border border-white/10 text-white placeholder-zinc-500 focus:border-accent focus:ring-1 focus:ring-accent outline-none"
                                        />
                                    </div>
                                </div>

                                <button
                                    type="submit"
                                    className="w-full h-14 bg-accent hover:bg-accent-hover text-black font-semibold rounded-lg transition-colors shadow-lg shadow-accent/20"
                                >
                                    Continue to Payment
                                </button>
                            </form>
                        )}

                        {/* Payment Form */}
                        {step === 'payment' && (
                            <form onSubmit={handlePaymentSubmit} className="space-y-6">
                                <div className="bg-bg-secondary rounded-xl border border-white/5 p-6">
                                    <div className="flex items-center gap-3 mb-6">
                                        <CreditCard className="w-5 h-5 text-accent" />
                                        <h2 className="text-lg font-semibold text-white">Payment Details</h2>
                                    </div>

                                    {/* PLACEHOLDER: Stripe Elements would go here */}
                                    <div className="bg-accent/10 border border-accent/30 rounded-lg p-4 mb-6">
                                        <p className="text-sm text-accent font-medium mb-1">Demo Mode</p>
                                        <p className="text-xs text-zinc-400">
                                            Stripe integration placeholder. In production, secure payment fields would appear here.
                                        </p>
                                    </div>

                                    <div className="space-y-4">
                                        <input
                                            type="text"
                                            placeholder="Card number"
                                            defaultValue="4242 4242 4242 4242"
                                            className="w-full h-12 px-4 rounded-lg bg-bg-primary border border-white/10 text-white placeholder-zinc-500 focus:border-accent focus:ring-1 focus:ring-accent outline-none"
                                        />
                                        <div className="grid grid-cols-2 gap-4">
                                            <input
                                                type="text"
                                                placeholder="MM / YY"
                                                defaultValue="12/25"
                                                className="h-12 px-4 rounded-lg bg-bg-primary border border-white/10 text-white placeholder-zinc-500 focus:border-accent focus:ring-1 focus:ring-accent outline-none"
                                            />
                                            <input
                                                type="text"
                                                placeholder="CVC"
                                                defaultValue="123"
                                                className="h-12 px-4 rounded-lg bg-bg-primary border border-white/10 text-white placeholder-zinc-500 focus:border-accent focus:ring-1 focus:ring-accent outline-none"
                                            />
                                        </div>
                                        <input
                                            type="text"
                                            placeholder="Cardholder name"
                                            defaultValue="Demo User"
                                            className="w-full h-12 px-4 rounded-lg bg-bg-primary border border-white/10 text-white placeholder-zinc-500 focus:border-accent focus:ring-1 focus:ring-accent outline-none"
                                        />
                                    </div>
                                </div>

                                <div className="flex gap-4">
                                    <button
                                        type="button"
                                        onClick={() => setStep('shipping')}
                                        className="px-6 py-4 bg-white/5 hover:bg-white/10 text-white font-medium rounded-lg border border-white/10 transition-colors"
                                    >
                                        Back
                                    </button>
                                    <button
                                        type="submit"
                                        disabled={isProcessing}
                                        className="flex-1 h-14 bg-accent hover:bg-accent-hover disabled:bg-accent/50 text-black font-semibold rounded-lg transition-colors shadow-lg shadow-accent/20 flex items-center justify-center gap-2"
                                    >
                                        {isProcessing ? (
                                            <>
                                                <span className="animate-spin material-symbols-outlined !text-[18px]">progress_activity</span>
                                                Processing...
                                            </>
                                        ) : (
                                            <>
                                                <Lock className="w-4 h-4" />
                                                Pay ${total.toFixed(2)}
                                            </>
                                        )}
                                    </button>
                                </div>
                            </form>
                        )}
                    </div>

                    {/* Order Summary */}
                    <div className="lg:col-span-1">
                        <div className="sticky top-24 bg-bg-secondary rounded-xl border border-white/5 p-6">
                            <h2 className="text-lg font-semibold text-white mb-6">Order Summary</h2>

                            {/* Items */}
                            <div className="space-y-4 pb-6 border-b border-white/5">
                                {items.map((item) => (
                                    <div key={item.id} className="flex gap-4">
                                        <div className="w-16 h-16 rounded-lg overflow-hidden bg-bg-primary relative">
                                            <img src={item.image} alt={item.name} className="w-full h-full object-cover" />
                                            <span className="absolute -top-1 -right-1 w-5 h-5 bg-zinc-600 text-white text-xs font-medium rounded-full flex items-center justify-center">
                                                {item.quantity}
                                            </span>
                                        </div>
                                        <div className="flex-1 min-w-0">
                                            <p className="text-sm font-medium text-white truncate">{item.name}</p>
                                            <p className="text-xs text-zinc-400">{item.selectedSize || item.category}</p>
                                        </div>
                                        <p className="text-sm font-medium text-white">
                                            ${(item.price * item.quantity).toFixed(2)}
                                        </p>
                                    </div>
                                ))}
                            </div>

                            {/* Totals */}
                            <div className="space-y-3 py-6 border-b border-white/5">
                                <div className="flex justify-between text-sm">
                                    <span className="text-zinc-400">Subtotal</span>
                                    <span className="text-white">${subtotal.toFixed(2)}</span>
                                </div>
                                <div className="flex justify-between text-sm">
                                    <span className="text-zinc-400">Shipping</span>
                                    <span className="text-green-400">Free</span>
                                </div>
                                <div className="flex justify-between text-sm">
                                    <span className="text-zinc-400">Tax</span>
                                    <span className="text-white">${tax.toFixed(2)}</span>
                                </div>
                            </div>

                            <div className="flex justify-between pt-6">
                                <span className="text-lg font-semibold text-white">Total</span>
                                <span className="text-2xl font-bold text-white">${total.toFixed(2)}</span>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default CheckoutPage;
