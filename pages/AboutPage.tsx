import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Sparkles, Globe, Heart, Truck } from 'lucide-react';

const AboutPage: React.FC = () => {
    const values = [
        {
            icon: Sparkles,
            title: 'Quality First',
            description: 'We source only premium materials and partner with the finest artisans globally.'
        },
        {
            icon: Globe,
            title: 'Globally Sourced',
            description: 'Our collections feature pieces from designers and craftspeople around the world.'
        },
        {
            icon: Heart,
            title: 'Community Driven',
            description: 'Built by streetwear enthusiasts, for streetwear enthusiasts.'
        },
        {
            icon: Truck,
            title: 'Fast & Free Shipping',
            description: 'Free worldwide shipping on all orders. No minimum purchase required.'
        },
    ];

    return (
        <div className="min-h-screen bg-bg-primary">
            {/* Hero */}
            <section className="relative py-24 px-4 md:px-8 overflow-hidden">
                <div className="absolute inset-0 z-0">
                    <img
                        src="https://images.unsplash.com/photo-1441984904996-e0b6ba687e04?q=80&w=2400&auto=format&fit=crop"
                        alt="About hero"
                        className="w-full h-full object-cover opacity-30"
                    />
                    <div className="absolute inset-0 bg-gradient-to-b from-bg-primary via-bg-primary/80 to-bg-primary" />
                </div>

                <div className="relative z-10 max-w-4xl mx-auto text-center">
                    <span className="inline-block px-4 py-1.5 rounded-full bg-accent/20 border border-accent/30 text-accent text-xs font-bold uppercase tracking-wider mb-6">
                        Our Story
                    </span>
                    <h1 className="text-4xl md:text-6xl font-bold text-white mb-6">
                        Redefining Modern<br />Streetwear Culture
                    </h1>
                    <p className="text-lg text-zinc-400 max-w-2xl mx-auto leading-relaxed">
                        MODA was born from a passion for authentic streetwear and a vision to make premium fashion accessible to everyone. We believe that style should be expressive, authentic, and attainable.
                    </p>
                </div>
            </section>

            {/* Mission Section */}
            <section className="py-20 px-4 md:px-8 border-t border-white/5">
                <div className="max-w-6xl mx-auto">
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
                        <div>
                            <h2 className="text-3xl font-bold text-white mb-6">Our Mission</h2>
                            <p className="text-zinc-400 leading-relaxed mb-6">
                                We're on a mission to bridge the gap between high-end streetwear and everyday accessibility. Every piece in our collection is carefully curated to ensure it meets our standards of quality, design, and authenticity.
                            </p>
                            <p className="text-zinc-400 leading-relaxed mb-8">
                                From the streets of Tokyo to the runways of Paris, we bring you the best in contemporary fashion without the pretentious price tags.
                            </p>
                            <Link
                                to="/shop"
                                className="inline-flex items-center gap-2 px-6 py-3 bg-accent hover:bg-accent-hover text-black font-semibold rounded-lg transition-colors"
                            >
                                Explore Collection
                                <ArrowRight className="w-4 h-4" />
                            </Link>
                        </div>
                        <div className="relative">
                            <img
                                src="https://images.unsplash.com/photo-1523398002811-999ca8dec234?q=80&w=800&auto=format&fit=crop"
                                alt="Street fashion"
                                className="rounded-2xl w-full"
                            />
                            <div className="absolute -bottom-6 -left-6 bg-accent p-6 rounded-xl">
                                <p className="text-3xl font-bold text-black">5+</p>
                                <p className="text-sm text-black/70">Years of Excellence</p>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Values Grid */}
            <section className="py-20 px-4 md:px-8 bg-bg-secondary border-t border-white/5">
                <div className="max-w-6xl mx-auto">
                    <div className="text-center mb-12">
                        <h2 className="text-3xl font-bold text-white mb-4">What We Stand For</h2>
                        <p className="text-zinc-400 max-w-2xl mx-auto">
                            Our core values guide everything we do, from product selection to customer service.
                        </p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                        {values.map((value, index) => (
                            <div key={index} className="bg-bg-primary p-6 rounded-xl border border-white/5 hover:border-white/10 transition-colors">
                                <div className="w-12 h-12 rounded-lg bg-accent/20 flex items-center justify-center mb-4">
                                    <value.icon className="w-6 h-6 text-accent" />
                                </div>
                                <h3 className="text-lg font-semibold text-white mb-2">{value.title}</h3>
                                <p className="text-sm text-zinc-400">{value.description}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* CTA Section */}
            <section className="py-20 px-4 md:px-8 border-t border-white/5">
                <div className="max-w-4xl mx-auto text-center">
                    <h2 className="text-3xl font-bold text-white mb-4">Join the MODA Community</h2>
                    <p className="text-zinc-400 mb-8">
                        Be the first to know about new drops, exclusive offers, and styling tips.
                    </p>
                    <div className="flex flex-col sm:flex-row gap-4 justify-center">
                        <input
                            type="email"
                            placeholder="Enter your email"
                            className="h-12 px-6 rounded-lg bg-bg-secondary border border-white/10 text-white placeholder-zinc-500 focus:border-accent focus:ring-1 focus:ring-accent outline-none w-full sm:w-80"
                        />
                        <button className="h-12 px-8 bg-accent hover:bg-accent-hover text-black font-semibold rounded-lg transition-colors">
                            Subscribe
                        </button>
                    </div>
                </div>
            </section>
        </div>
    );
};

export default AboutPage;
