import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { Product } from '../types/index';

interface WishlistContextType {
    items: Product[];
    addToWishlist: (product: Product) => void;
    removeFromWishlist: (id: string) => void;
    toggleWishlist: (product: Product) => void;
    isInWishlist: (id: string) => boolean;
    clearWishlist: () => void;
    itemCount: number;
}

const WishlistContext = createContext<WishlistContextType | undefined>(undefined);

const WISHLIST_STORAGE_KEY = 'moda_wishlist';

export const WishlistProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
    const [items, setItems] = useState<Product[]>(() => {
        if (typeof window !== 'undefined') {
            const stored = localStorage.getItem(WISHLIST_STORAGE_KEY);
            return stored ? JSON.parse(stored) : [];
        }
        return [];
    });

    // Persist wishlist to localStorage
    useEffect(() => {
        localStorage.setItem(WISHLIST_STORAGE_KEY, JSON.stringify(items));
    }, [items]);

    const addToWishlist = (product: Product) => {
        setItems(prev => {
            if (prev.some(item => item.id === product.id)) {
                return prev;
            }
            return [...prev, product];
        });
    };

    const removeFromWishlist = (id: string) => {
        setItems(prev => prev.filter(item => item.id !== id));
    };

    const toggleWishlist = (product: Product) => {
        if (isInWishlist(product.id)) {
            removeFromWishlist(product.id);
        } else {
            addToWishlist(product);
        }
    };

    const isInWishlist = (id: string): boolean => {
        return items.some(item => item.id === id);
    };

    const clearWishlist = () => {
        setItems([]);
    };

    const itemCount = items.length;

    return (
        <WishlistContext.Provider
            value={{
                items,
                addToWishlist,
                removeFromWishlist,
                toggleWishlist,
                isInWishlist,
                clearWishlist,
                itemCount
            }}
        >
            {children}
        </WishlistContext.Provider>
    );
};

export const useWishlist = (): WishlistContextType => {
    const context = useContext(WishlistContext);
    if (!context) {
        throw new Error('useWishlist must be used within a WishlistProvider');
    }
    return context;
};

export default WishlistContext;
