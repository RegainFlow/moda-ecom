import React from 'react';
import { Outlet } from 'react-router-dom';
import Navbar from './Navbar';
import Footer from './Footer';
import CartDrawer from '../CartDrawer';

const Layout: React.FC = () => {
    return (
        <div className="min-h-screen bg-bg-primary text-white flex flex-col">
            <Navbar />

            <main className="flex-1">
                <Outlet />
            </main>

            <Footer />

            {/* Global overlays */}
            <CartDrawer />
        </div>
    );
};

export default Layout;
