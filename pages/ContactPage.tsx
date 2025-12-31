import React, { useState } from 'react';
import { Mail, Phone, MapPin, Clock, Send, MessageSquare, ChevronDown } from 'lucide-react';

const ContactPage: React.FC = () => {
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        subject: '',
        message: '',
    });
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [isSubmitted, setIsSubmitted] = useState(false);
    const [openFaq, setOpenFaq] = useState<number | null>(null);

    const contactInfo = [
        { icon: Mail, label: 'Email', value: 'support@moda.store' },
        { icon: Phone, label: 'Phone', value: '+1 (555) 123-4567' },
        { icon: MapPin, label: 'Address', value: '123 Fashion District, New York, NY 10001' },
        { icon: Clock, label: 'Hours', value: 'Mon-Fri: 9AM-6PM EST' },
    ];

    const faqs = [
        {
            question: 'What is your return policy?',
            answer: 'We offer a 30-day return policy for all unworn items with original tags attached. Refunds are processed within 5-7 business days after we receive your return.'
        },
        {
            question: 'How long does shipping take?',
            answer: 'Standard shipping takes 5-7 business days. Express shipping (2-3 days) is available at checkout. International orders may take 7-14 business days.'
        },
        {
            question: 'Do you ship internationally?',
            answer: 'Yes! We ship to over 50 countries worldwide. Shipping costs and delivery times vary by location.'
        },
        {
            question: 'How can I track my order?',
            answer: 'Once your order ships, you\'ll receive a confirmation email with tracking information. You can also track your order in your account dashboard.'
        },
        {
            question: 'What payment methods do you accept?',
            answer: 'We accept all major credit cards (Visa, Mastercard, American Express), PayPal, Apple Pay, and Google Pay.'
        },
    ];

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setIsSubmitting(true);

        // PLACEHOLDER: Send to backend/CRM
        await new Promise(resolve => setTimeout(resolve, 1500));

        setIsSubmitting(false);
        setIsSubmitted(true);
        setFormData({ name: '', email: '', subject: '', message: '' });
    };

    return (
        <div className="min-h-screen bg-bg-primary pb-20">
            {/* Header */}
            <div className="bg-bg-secondary border-b border-white/5">
                <div className="max-w-6xl mx-auto px-4 md:px-8 py-16 text-center">
                    <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">Get in Touch</h1>
                    <p className="text-lg text-zinc-400 max-w-2xl mx-auto">
                        Have a question or feedback? We'd love to hear from you. Our team is here to help.
                    </p>
                </div>
            </div>

            <div className="max-w-6xl mx-auto px-4 md:px-8 py-12">
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
                    {/* Contact Form */}
                    <div className="lg:col-span-2">
                        <div className="bg-bg-secondary rounded-xl border border-white/5 p-6 md:p-8">
                            <div className="flex items-center gap-3 mb-6">
                                <MessageSquare className="w-5 h-5 text-accent" />
                                <h2 className="text-xl font-semibold text-white">Send us a message</h2>
                            </div>

                            {isSubmitted ? (
                                <div className="text-center py-12">
                                    <div className="w-16 h-16 rounded-full bg-green-500/20 flex items-center justify-center mx-auto mb-4">
                                        <Send className="w-8 h-8 text-green-400" />
                                    </div>
                                    <h3 className="text-xl font-semibold text-white mb-2">Message Sent!</h3>
                                    <p className="text-zinc-400 mb-6">We'll get back to you within 24 hours.</p>
                                    <button
                                        onClick={() => setIsSubmitted(false)}
                                        className="text-accent hover:underline"
                                    >
                                        Send another message
                                    </button>
                                </div>
                            ) : (
                                <form onSubmit={handleSubmit} className="space-y-5">
                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                                        <div>
                                            <label className="text-sm text-zinc-400 mb-2 block">Name</label>
                                            <input
                                                type="text"
                                                required
                                                value={formData.name}
                                                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                                                className="w-full h-12 px-4 rounded-lg bg-bg-primary border border-white/10 text-white placeholder-zinc-500 focus:border-accent focus:ring-1 focus:ring-accent outline-none"
                                                placeholder="Your name"
                                            />
                                        </div>
                                        <div>
                                            <label className="text-sm text-zinc-400 mb-2 block">Email</label>
                                            <input
                                                type="email"
                                                required
                                                value={formData.email}
                                                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                                                className="w-full h-12 px-4 rounded-lg bg-bg-primary border border-white/10 text-white placeholder-zinc-500 focus:border-accent focus:ring-1 focus:ring-accent outline-none"
                                                placeholder="your@email.com"
                                            />
                                        </div>
                                    </div>
                                    <div>
                                        <label className="text-sm text-zinc-400 mb-2 block">Subject</label>
                                        <input
                                            type="text"
                                            required
                                            value={formData.subject}
                                            onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                                            className="w-full h-12 px-4 rounded-lg bg-bg-primary border border-white/10 text-white placeholder-zinc-500 focus:border-accent focus:ring-1 focus:ring-accent outline-none"
                                            placeholder="How can we help?"
                                        />
                                    </div>
                                    <div>
                                        <label className="text-sm text-zinc-400 mb-2 block">Message</label>
                                        <textarea
                                            required
                                            rows={5}
                                            value={formData.message}
                                            onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                                            className="w-full px-4 py-3 rounded-lg bg-bg-primary border border-white/10 text-white placeholder-zinc-500 focus:border-accent focus:ring-1 focus:ring-accent outline-none resize-none"
                                            placeholder="Tell us more..."
                                        />
                                    </div>
                                    <button
                                        type="submit"
                                        disabled={isSubmitting}
                                        className="w-full h-12 bg-accent hover:bg-accent-hover disabled:bg-accent/50 text-black font-semibold rounded-lg transition-colors flex items-center justify-center gap-2"
                                    >
                                        {isSubmitting ? (
                                            <>
                                                <span className="animate-spin material-symbols-outlined !text-[18px]">progress_activity</span>
                                                Sending...
                                            </>
                                        ) : (
                                            <>
                                                <Send className="w-4 h-4" />
                                                Send Message
                                            </>
                                        )}
                                    </button>
                                </form>
                            )}
                        </div>
                    </div>

                    {/* Contact Info */}
                    <div className="space-y-6">
                        <div className="bg-bg-secondary rounded-xl border border-white/5 p-6">
                            <h3 className="text-lg font-semibold text-white mb-6">Contact Information</h3>
                            <div className="space-y-5">
                                {contactInfo.map((info, index) => (
                                    <div key={index} className="flex items-start gap-4">
                                        <div className="w-10 h-10 rounded-lg bg-accent/20 flex items-center justify-center flex-shrink-0">
                                            <info.icon className="w-5 h-5 text-accent" />
                                        </div>
                                        <div>
                                            <p className="text-sm text-zinc-400">{info.label}</p>
                                            <p className="text-white">{info.value}</p>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>
                </div>

                {/* FAQ Section */}
                <div className="mt-16">
                    <h2 className="text-2xl font-bold text-white mb-8">Frequently Asked Questions</h2>
                    <div className="space-y-3">
                        {faqs.map((faq, index) => (
                            <div key={index} className="bg-bg-secondary rounded-xl border border-white/5 overflow-hidden">
                                <button
                                    onClick={() => setOpenFaq(openFaq === index ? null : index)}
                                    className="w-full flex items-center justify-between p-5 text-left"
                                >
                                    <span className="font-medium text-white">{faq.question}</span>
                                    <ChevronDown className={`w-5 h-5 text-zinc-400 transition-transform ${openFaq === index ? 'rotate-180' : ''}`} />
                                </button>
                                {openFaq === index && (
                                    <div className="px-5 pb-5 pt-0">
                                        <p className="text-zinc-400 text-sm leading-relaxed">{faq.answer}</p>
                                    </div>
                                )}
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    );
};

export default ContactPage;
