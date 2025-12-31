import React from 'react';
import { Product } from '../types';

interface ProductGridProps {
  products: Product[];
  onProductClick: (product: Product) => void;
}

const ProductGrid: React.FC<ProductGridProps> = ({ products, onProductClick }) => {
  return (
    <section className="py-20 px-4 bg-background-dark border-t border-white/5">
      <div className="max-w-[1440px] mx-auto">
        <div className="text-center mb-16">
          <span className="text-primary font-bold tracking-wider text-sm uppercase">Weekly Picks</span>
          <h2 className="text-3xl md:text-4xl font-black mt-2 text-white">Trending Now</h2>
        </div>
        
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
          {products.map((product) => (
            <div 
              key={product.id} 
              className="group relative cursor-pointer" 
              onClick={() => onProductClick(product)}
            >
              <div className="relative aspect-[3/4] rounded-xl overflow-hidden bg-surface-dark mb-4 border border-white/5">
                {product.isHot && (
                  <span className="absolute top-3 left-3 bg-red-500 text-white text-[10px] font-bold px-2 py-1 rounded uppercase tracking-wide z-10 shadow-lg">Hot</span>
                )}
                {product.isNew && (
                  <span className="absolute top-3 left-3 bg-primary text-white text-[10px] font-bold px-2 py-1 rounded uppercase tracking-wide z-10 shadow-lg">New</span>
                )}
                
                <button className="absolute top-3 right-3 size-8 rounded-full bg-black/40 hover:bg-white text-white hover:text-red-500 backdrop-blur-md flex items-center justify-center transition-all z-10 opacity-0 group-hover:opacity-100 transform translate-y-2 group-hover:translate-y-0">
                  <span className="material-symbols-outlined !text-[18px]">favorite</span>
                </button>
                
                <img 
                  alt={product.name} 
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" 
                  src={product.image}
                />
                
                {/* Quick Add Overlay */}
                <div className="absolute inset-x-0 bottom-0 p-4 translate-y-full group-hover:translate-y-0 transition-transform duration-300 ease-out">
                  <button className="w-full h-12 bg-white text-black font-bold rounded-lg shadow-xl hover:bg-primary hover:text-white transition-colors flex items-center justify-center gap-2">
                    <span className="material-symbols-outlined !text-[20px]">shopping_bag</span> 
                    Quick View
                  </button>
                </div>
              </div>
              
              <div>
                <h3 className="font-bold text-lg truncate text-white group-hover:text-primary transition-colors">{product.name}</h3>
                <div className="flex items-center gap-2 mt-1">
                  <span className="text-primary font-bold">${product.price}</span>
                  {product.originalPrice && (
                    <span className="text-slate-600 text-sm line-through">${product.originalPrice}</span>
                  )}
                </div>
                {product.rating && (
                   <div className="flex items-center gap-1 mt-1">
                     <span className="material-symbols-outlined !text-[14px] text-yellow-400 fill-current">star</span>
                     <span className="text-xs text-slate-500">{product.rating} ({product.reviews})</span>
                   </div>
                )}
              </div>
            </div>
          ))}
        </div>

        <div className="mt-16 text-center">
            <button className="inline-flex items-center gap-2 border border-white/10 px-8 py-4 rounded-lg hover:bg-white/5 text-white transition-colors font-semibold uppercase tracking-wider text-sm">
                Show All Products <span className="material-symbols-outlined !text-[18px]">arrow_forward</span>
            </button>
        </div>
      </div>
    </section>
  );
};

export default ProductGrid;