import React from 'react';
import { X, Plus, Minus, Trash2, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useCart } from '../context/CartContext';

const CartDrawer: React.FC = () => {
  const { items, isOpen, closeCart, updateQuantity, removeItem, subtotal, itemCount } = useCart();

  return (
    <div
      className={`fixed inset-0 z-[70] overflow-hidden pointer-events-none ${isOpen ? 'pointer-events-auto' : ''
        }`}
    >
      {/* Backdrop */}
      <div
        className={`absolute inset-0 bg-black/80 backdrop-blur-sm transition-opacity duration-300 ${isOpen ? 'opacity-100' : 'opacity-0'
          }`}
        onClick={closeCart}
      />

      {/* Drawer Panel */}
      <div
        className={`absolute inset-y-0 right-0 max-w-md w-full bg-bg-secondary shadow-2xl border-l border-white/5 transform transition-transform duration-300 ease-out ${isOpen ? 'translate-x-0' : 'translate-x-full'
          }`}
      >
        <div className="h-full flex flex-col">
          {/* Header */}
          <div className="flex items-center justify-between px-6 py-5 border-b border-white/5">
            <h2 className="text-lg font-semibold text-white flex items-center gap-2">
              <span className="material-symbols-outlined text-accent">shopping_bag</span>
              Cart ({itemCount})
            </h2>
            <button
              onClick={closeCart}
              className="p-2 -mr-2 text-zinc-400 hover:text-white transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Cart Items */}
          <div className="flex-1 overflow-y-auto px-6 py-6">
            {items.length === 0 ? (
              <div className="flex flex-col items-center justify-center h-full text-center">
                <div className="w-16 h-16 rounded-full bg-white/5 flex items-center justify-center mb-4">
                  <span className="material-symbols-outlined !text-[32px] text-zinc-600">
                    shopping_bag
                  </span>
                </div>
                <h3 className="text-lg font-medium text-white mb-2">Your cart is empty</h3>
                <p className="text-zinc-400 text-sm mb-6">
                  Looks like you haven't added anything yet.
                </p>
                <button
                  onClick={closeCart}
                  className="px-6 py-3 bg-accent hover:bg-accent-hover text-black font-semibold rounded-lg transition-colors"
                >
                  Start Shopping
                </button>
              </div>
            ) : (
              <ul className="space-y-6">
                {items.map((item) => (
                  <li
                    key={`${item.id}-${item.selectedSize}-${item.selectedColor}`}
                    className="flex gap-4 group"
                  >
                    {/* Image */}
                    <div className="w-24 h-24 flex-shrink-0 overflow-hidden rounded-lg border border-white/10 bg-bg-primary">
                      <img
                        src={item.image}
                        alt={item.name}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                      />
                    </div>

                    {/* Details */}
                    <div className="flex-1 flex flex-col justify-between min-w-0">
                      <div>
                        <div className="flex justify-between gap-2">
                          <h3 className="font-medium text-white truncate">{item.name}</h3>
                          <p className="font-semibold text-white whitespace-nowrap">
                            ${(item.price * item.quantity).toFixed(2)}
                          </p>
                        </div>
                        <p className="text-sm text-zinc-400 mt-0.5">
                          {item.category}
                          {item.selectedSize && ` • ${item.selectedSize}`}
                        </p>
                      </div>

                      {/* Quantity & Remove */}
                      <div className="flex items-center justify-between mt-3">
                        <div className="flex items-center gap-1 bg-bg-primary border border-white/10 rounded-lg">
                          <button
                            onClick={() =>
                              updateQuantity(item.id, item.quantity - 1)
                            }
                            className="p-2 text-zinc-400 hover:text-white transition-colors"
                          >
                            <Minus className="w-3.5 h-3.5" />
                          </button>
                          <span className="w-8 text-center text-sm font-medium">
                            {item.quantity}
                          </span>
                          <button
                            onClick={() =>
                              updateQuantity(item.id, item.quantity + 1)
                            }
                            className="p-2 text-zinc-400 hover:text-white transition-colors"
                          >
                            <Plus className="w-3.5 h-3.5" />
                          </button>
                        </div>

                        <button
                          onClick={() => removeItem(item.id)}
                          className="p-2 text-zinc-500 hover:text-red-500 transition-colors"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                  </li>
                ))}
              </ul>
            )}
          </div>

          {/* Footer */}
          {items.length > 0 && (
            <div className="border-t border-white/5 p-6 bg-bg-secondary/80 backdrop-blur">
              {/* Summary */}
              <div className="space-y-3 mb-6">
                <div className="flex justify-between text-sm">
                  <span className="text-zinc-400">Subtotal</span>
                  <span className="text-white font-medium">${subtotal.toFixed(2)}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-zinc-400">Shipping</span>
                  <span className="text-green-400 font-medium">Free</span>
                </div>
                <div className="flex justify-between text-lg pt-3 border-t border-white/5">
                  <span className="text-white font-semibold">Total</span>
                  <span className="text-white font-bold">${subtotal.toFixed(2)}</span>
                </div>
              </div>

              {/* Actions */}
              <div className="space-y-3">
                <Link
                  to="/checkout"
                  onClick={closeCart}
                  className="flex w-full items-center justify-center gap-2 h-12 bg-accent hover:bg-accent-hover text-black font-semibold rounded-lg transition-all shadow-lg shadow-accent/20"
                >
                  Checkout
                  <ArrowRight className="w-4 h-4" />
                </Link>
                <Link
                  to="/cart"
                  onClick={closeCart}
                  className="flex w-full items-center justify-center h-12 bg-white/5 hover:bg-white/10 text-white font-medium rounded-lg transition-colors border border-white/10"
                >
                  View Cart
                </Link>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default CartDrawer;