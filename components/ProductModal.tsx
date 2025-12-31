import React, { useState, useEffect } from 'react';
import { Product } from '../types';
import { generateProductMarketingCopy } from '../services/geminiService';

interface ProductModalProps {
  product: Product | null;
  onClose: () => void;
  onAddToCart: (product: Product) => void;
}

const ProductModal: React.FC<ProductModalProps> = ({ product, onClose, onAddToCart }) => {
  const [description, setDescription] = useState<string>('');
  const [isGenerating, setIsGenerating] = useState(false);
  const [qty, setQty] = useState(1);

  useEffect(() => {
    if (product) {
      setDescription(product.description);
      setQty(1);
    }
  }, [product]);

  if (!product) return null;

  const handleEnhanceDescription = async () => {
    setIsGenerating(true);
    const newDesc = await generateProductMarketingCopy(product);
    setDescription(newDesc);
    setIsGenerating(false);
  };

  return (
    <div className="fixed inset-0 z-[60] flex items-center justify-center sm:p-4">
      <div className="absolute inset-0 bg-background-dark/90 backdrop-blur-md transition-opacity" onClick={onClose} />
      
      <div className="relative w-full max-w-6xl bg-surface-dark shadow-2xl overflow-hidden flex flex-col lg:flex-row h-full sm:h-auto sm:max-h-[90vh] sm:rounded-2xl border border-white/10 animate-fade-in-up">
        
        <button 
          onClick={onClose}
          className="absolute top-4 right-4 z-20 p-2 bg-black/50 text-white rounded-full hover:bg-white hover:text-black transition-colors"
        >
          <span className="material-symbols-outlined">close</span>
        </button>

        {/* Image Gallery Side */}
        <div className="w-full lg:w-[55%] bg-black relative flex-shrink-0">
          <img 
            src={product.image} 
            alt={product.name} 
            className="w-full h-64 sm:h-[500px] lg:h-full object-cover"
          />
          <div className="absolute bottom-4 left-4 flex gap-2 overflow-x-auto max-w-[calc(100%-2rem)]">
              {product.additionalImages?.map((img, i) => (
                  <div key={i} className="w-20 h-20 rounded-lg overflow-hidden border-2 border-white/20 hover:border-primary cursor-pointer transition-colors">
                      <img src={img} className="w-full h-full object-cover" />
                  </div>
              ))}
          </div>
        </div>

        {/* Details Side */}
        <div className="w-full lg:w-[45%] flex flex-col h-full bg-surface-dark">
            <div className="p-8 lg:p-10 flex-1 overflow-y-auto custom-scrollbar">
                <nav className="flex items-center gap-2 text-sm text-slate-500 mb-6">
                    <span>Home</span>
                    <span className="material-symbols-outlined !text-[12px]">chevron_right</span>
                    <span>{product.category}</span>
                </nav>

                <h2 className="text-3xl md:text-4xl font-black text-white mb-2">{product.name}</h2>
                
                <div className="flex items-center gap-4 mb-6">
                    <div className="flex items-end gap-3">
                        <span className="text-3xl font-bold text-primary">${product.price}</span>
                        {product.originalPrice && <span className="text-lg text-slate-500 line-through mb-1">${product.originalPrice}</span>}
                    </div>
                    {product.rating && (
                        <div className="flex items-center gap-1 bg-white/5 px-2 py-1 rounded text-sm">
                            <span className="material-symbols-outlined !text-[16px] text-yellow-400 fill-current">star</span>
                            <span className="text-white font-medium">{product.rating}</span>
                            <span className="text-slate-500">({product.reviews} reviews)</span>
                        </div>
                    )}
                </div>

                <div className="space-y-6">
                    <div>
                        <h3 className="text-sm font-bold text-white uppercase tracking-wider mb-3">Description</h3>
                        <p className={`text-slate-400 leading-relaxed text-sm ${isGenerating ? 'animate-pulse' : ''}`}>
                            {description}
                        </p>
                        <button 
                            onClick={handleEnhanceDescription}
                            disabled={isGenerating}
                            className="mt-2 text-xs font-bold text-primary hover:text-blue-300 flex items-center gap-1 transition-colors"
                        >
                            <span className="material-symbols-outlined !text-[14px]">auto_awesome</span>
                            {isGenerating ? 'AI Styling...' : 'AI Enhance Copy'}
                        </button>
                    </div>

                    <div>
                        <h3 className="text-sm font-bold text-white uppercase tracking-wider mb-3">Size</h3>
                        <div className="flex flex-wrap gap-2">
                            {['XS', 'S', 'M', 'L', 'XL'].map((size) => (
                                <button key={size} className="w-12 h-12 rounded-lg border border-white/10 hover:border-primary hover:text-primary text-slate-300 font-medium transition-all focus:ring-2 focus:ring-primary focus:bg-primary/10">
                                    {size}
                                </button>
                            ))}
                        </div>
                    </div>
                </div>
            </div>

            {/* Footer Actions */}
            <div className="p-6 lg:p-10 border-t border-white/5 bg-surface-dark/50 backdrop-blur-md">
                <div className="flex gap-4">
                    <div className="flex items-center border border-white/10 rounded-lg h-14 w-32 bg-background-dark">
                        <button onClick={() => setQty(Math.max(1, qty - 1))} className="w-10 h-full flex items-center justify-center text-slate-400 hover:text-white transition-colors">
                            <span className="material-symbols-outlined !text-[16px]">remove</span>
                        </button>
                        <input className="w-full h-full text-center bg-transparent border-none p-0 text-white font-bold focus:ring-0" readOnly type="text" value={qty}/>
                        <button onClick={() => setQty(qty + 1)} className="w-10 h-full flex items-center justify-center text-slate-400 hover:text-white transition-colors">
                            <span className="material-symbols-outlined !text-[16px]">add</span>
                        </button>
                    </div>
                    <button 
                        onClick={() => {
                            // Ideally pass qty here
                            onAddToCart(product);
                            onClose();
                        }}
                        className="flex-1 bg-primary hover:bg-blue-600 text-white rounded-lg h-14 flex items-center justify-center gap-2 font-bold uppercase tracking-wider shadow-[0_0_20px_rgba(19,91,236,0.3)] transition-all transform hover:scale-[1.02]"
                    >
                        <span className="material-symbols-outlined">shopping_bag</span>
                        Add to Cart - ${(product.price * qty).toFixed(2)}
                    </button>
                </div>
            </div>
        </div>
      </div>
    </div>
  );
};

export default ProductModal;