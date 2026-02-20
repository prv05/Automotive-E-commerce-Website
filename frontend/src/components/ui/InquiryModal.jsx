import React from "react";
import { X, Send } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

export function InquiryModal({ product, isOpen, onClose }) {
    if (!isOpen || !product) return null;

    const handleSubmit = (e) => {
        e.preventDefault();
        // In a real app, this would send data to a backend
        alert(`Inquiry sent for ${product.name}. A concierge will contact you shortly.`);
        onClose();
    };

    return (
        <AnimatePresence>
            <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    onClick={onClose}
                    className="absolute inset-0 bg-black/90 backdrop-blur-md"
                />

                <motion.div
                    initial={{ opacity: 0, scale: 0.95, y: 20 }}
                    animate={{ opacity: 1, scale: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.95, y: 20 }}
                    className="relative w-full max-w-lg bg-zinc-950 border border-white/10 shadow-2xl overflow-hidden flex flex-col"
                >
                    <button onClick={onClose} className="absolute top-4 right-4 z-20 text-white/50 hover:text-white transition-colors">
                        <X className="w-5 h-5" />
                    </button>

                    <div className="p-8">
                        <h2 className="font-serif text-2xl text-white mb-2">Request Information</h2>
                        <p className="text-gray-400 text-sm mb-6">
                            Interested in the <span className="text-white font-bold">{product.name}</span>?
                            Fill out the form below and our VIP concierge will reach out to you directly.
                        </p>

                        <form onSubmit={handleSubmit} className="space-y-4">
                            <div>
                                <label className="block text-xs uppercase tracking-widest text-gray-500 mb-1">Full Name</label>
                                <input type="text" required className="w-full bg-white/5 border border-white/10 p-3 text-white focus:border-primary outline-none transition-colors" placeholder="John Doe" />
                            </div>

                            <div>
                                <label className="block text-xs uppercase tracking-widest text-gray-500 mb-1">Email Address</label>
                                <input type="email" required className="w-full bg-white/5 border border-white/10 p-3 text-white focus:border-primary outline-none transition-colors" placeholder="john@example.com" />
                            </div>

                            <div>
                                <label className="block text-xs uppercase tracking-widest text-gray-500 mb-1">Phone Number</label>
                                <input type="tel" className="w-full bg-white/5 border border-white/10 p-3 text-white focus:border-primary outline-none transition-colors" placeholder="+1 (555) 000-0000" />
                            </div>

                            <div>
                                <label className="block text-xs uppercase tracking-widest text-gray-500 mb-1">Message (Optional)</label>
                                <textarea className="w-full bg-white/5 border border-white/10 p-3 text-white focus:border-primary outline-none transition-colors h-24" placeholder="I am interested in scheduling a viewing..." />
                            </div>

                            <button type="submit" className="w-full py-4 bg-primary text-black font-bold uppercase tracking-widest hover:bg-white transition-colors flex items-center justify-center gap-2">
                                Send Request <Send className="w-4 h-4" />
                            </button>
                        </form>
                    </div>
                </motion.div>
            </div>
        </AnimatePresence>
    );
}
