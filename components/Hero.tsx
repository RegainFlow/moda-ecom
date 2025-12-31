import React from 'react';

const Hero: React.FC = () => {
  return (
    <section className="relative w-full h-[600px] md:h-[700px] flex items-center justify-center overflow-hidden">
      <div className="absolute inset-0 z-0">
        <img 
          src="https://images.unsplash.com/photo-1523398002811-999ca8dec234?q=80&w=2400&auto=format&fit=crop" 
          alt="Fashion model wearing streetwear"
          className="w-full h-full object-cover"
        />
        {/* Gradient Overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-background-dark via-background-dark/50 to-transparent"></div>
        <div className="absolute inset-0 bg-black/20"></div>
      </div>
      
      <div className="relative z-20 container mx-auto px-4 text-center max-w-4xl flex flex-col items-center gap-6 mt-20 animate-fade-in-up">
        <span className="inline-block py-1 px-3 rounded-full bg-primary/20 border border-primary/30 text-blue-300 text-xs font-bold uppercase tracking-wider backdrop-blur-md">
            New Collection 2025
        </span>
        <h1 className="text-5xl md:text-7xl font-black text-white leading-[1.1] tracking-tight drop-shadow-2xl">
            Streetwear Redefined.
        </h1>
        <p className="text-lg md:text-xl text-slate-300 max-w-2xl font-light leading-relaxed">
            Premium collections sourced directly from global artisans. Elevate your everyday fit with high-quality essentials.
        </p>
        <div className="flex gap-4 mt-4">
            <button className="h-12 px-8 rounded-lg bg-primary hover:bg-blue-600 text-white font-bold transition-all transform hover:scale-105 shadow-[0_0_20px_rgba(19,91,236,0.3)]">
                Shop Collection
            </button>
            <button className="h-12 px-8 rounded-lg bg-white/5 hover:bg-white/10 text-white border border-white/10 backdrop-blur-md font-bold transition-all">
                View Lookbook
            </button>
        </div>
      </div>
    </section>
  );
};

export default Hero;