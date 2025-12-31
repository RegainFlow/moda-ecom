import React, { createContext, useContext, useState, ReactNode } from 'react';
import { User, Address } from '../types/index';

interface UserContextType {
    user: User | null;
    isAuthenticated: boolean;
    isLoading: boolean;
    login: (email: string, password: string) => Promise<boolean>;
    logout: () => void;
    register: (email: string, password: string, firstName?: string, lastName?: string) => Promise<boolean>;
    updateProfile: (data: Partial<User>) => Promise<boolean>;
    addAddress: (address: Omit<Address, 'id'>) => Promise<boolean>;
    // Placeholder for future Shopify Customer API integration
}

const UserContext = createContext<UserContextType | undefined>(undefined);

// PLACEHOLDER: Mock user for demo purposes
const MOCK_USER: User = {
    id: 'user_demo_1',
    email: 'demo@moda.store',
    firstName: 'Demo',
    lastName: 'User',
    addresses: [],
    createdAt: new Date()
};

export const UserProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
    const [user, setUser] = useState<User | null>(null);
    const [isLoading, setIsLoading] = useState(false);

    const isAuthenticated = user !== null;

    // PLACEHOLDER: Replace with actual authentication API
    const login = async (email: string, password: string): Promise<boolean> => {
        setIsLoading(true);

        // Simulate API call
        await new Promise(resolve => setTimeout(resolve, 1000));

        // For demo: any login succeeds
        // TODO: Integrate with Shopify Customer API or your auth backend
        if (email && password) {
            setUser({ ...MOCK_USER, email });
            setIsLoading(false);
            return true;
        }

        setIsLoading(false);
        return false;
    };

    const logout = () => {
        setUser(null);
        // TODO: Clear session cookies/tokens
        // TODO: Call logout endpoint
    };

    // PLACEHOLDER: Replace with actual registration API
    const register = async (
        email: string,
        password: string,
        firstName?: string,
        lastName?: string
    ): Promise<boolean> => {
        setIsLoading(true);

        // Simulate API call
        await new Promise(resolve => setTimeout(resolve, 1000));

        // For demo: any registration succeeds
        // TODO: Integrate with Shopify Customer API or your auth backend
        if (email && password) {
            setUser({
                ...MOCK_USER,
                email,
                firstName: firstName || 'New',
                lastName: lastName || 'User'
            });
            setIsLoading(false);
            return true;
        }

        setIsLoading(false);
        return false;
    };

    // PLACEHOLDER: Replace with actual profile update API
    const updateProfile = async (data: Partial<User>): Promise<boolean> => {
        if (!user) return false;

        setIsLoading(true);
        await new Promise(resolve => setTimeout(resolve, 500));

        setUser(prev => prev ? { ...prev, ...data } : null);
        setIsLoading(false);
        return true;
    };

    // PLACEHOLDER: Replace with actual address API
    const addAddress = async (address: Omit<Address, 'id'>): Promise<boolean> => {
        if (!user) return false;

        setIsLoading(true);
        await new Promise(resolve => setTimeout(resolve, 500));

        const newAddress: Address = {
            ...address,
            id: 'addr_' + Date.now()
        };

        setUser(prev => prev ? {
            ...prev,
            addresses: [...prev.addresses, newAddress]
        } : null);

        setIsLoading(false);
        return true;
    };

    return (
        <UserContext.Provider
            value={{
                user,
                isAuthenticated,
                isLoading,
                login,
                logout,
                register,
                updateProfile,
                addAddress
            }}
        >
            {children}
        </UserContext.Provider>
    );
};

export const useUser = (): UserContextType => {
    const context = useContext(UserContext);
    if (!context) {
        throw new Error('useUser must be used within a UserProvider');
    }
    return context;
};

export default UserContext;
