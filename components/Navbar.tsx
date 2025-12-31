import React from 'react';

interface NavbarProps {
  cartCount: number;
  onOpenCart: () => void;
}

const Navbar: React.FC<NavbarProps> = ({ cartCount, onOpenCart }) => {
  return (
    <header className="sticky top-0 z-50 w-full border-b border-white/5 bg-background-dark/80 backdrop-blur-md">
      <div className="px-4 md:px-10 h-16 flex items-center justify-between max-w-[1440px] mx-auto">
        {/* Logo & Nav */}
        <div className="flex items-center gap-10">
          <a className="flex items-center gap-2 group" href="#">
            <div className="size-8 rounded bg-primary text-white flex items-center justify-center shadow-[0_0_15px_rgba(19,91,236,0.5)]">
              <span className="material-symbols-outlined !text-[20px]">diamond</span>
            </div>
            <span className="text-xl font-bold tracking-tight text-white">MODA</span>
          </a>
          <nav className="hidden md:flex items-center gap-6">
            <a className="text-sm font-semibold text-slate-400 hover:text-white transition-colors" href="#">Men</a>
            <a className="text-sm font-semibold text-slate-400 hover:text-white transition-colors" href="#">Women</a>
            <a className="text-sm font-semibold text-slate-400 hover:text-white transition-colors" href="#">Accessories</a>
            <a className="text-sm font-semibold text-red-500 hover:text-red-400 transition-colors" href="#">Sale</a>
          </nav>
        </div>
        
        {/* Actions */}
        <div className="flex items-center gap-4">
          <div className="hidden lg:flex relative w-64 group">
            <span className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-500 group-focus-within:text-primary transition-colors material-symbols-outlined !text-[20px]">search</span>
            <input className="w-full h-10 pl-10 pr-4 rounded-lg bg-surface-dark border border-white/5 text-sm focus:ring-1 focus:ring-primary focus:border-primary placeholder-slate-500 text-white transition-all outline-none" placeholder="Search products..." type="text"/>
          </div>
          <button className="p-2 text-slate-400 hover:text-white transition-colors">
            <span className="material-symbols-outlined">person</span>
          </button>
          <button 
            onClick={onOpenCart}
            className="relative p-2 text-slate-400 hover:text-white transition-colors"
          >
            <span className="material-symbols-outlined">shopping_bag</span>
            {cartCount > 0 && (
              <span className="absolute top-1 right-0 size-4 bg-primary text-white text-[10px] font-bold flex items-center justify-center rounded-full animate-in zoom-in duration-200">
                {cartCount}
              </span>
            )}
          </button>
        </div>
      </div>
    </header>
  );
};

export default Navbar;