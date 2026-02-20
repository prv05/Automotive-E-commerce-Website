import React from "react";
import { X, Trash2 } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

export function CartDrawer({ isOpen, onClose, cartItems, onRemoveItem }) {
    const totalValue = cartItems.reduce((acc, item) => acc + item.totalPrice, 0);

    return (
        <AnimatePresence>
            {isOpen && (
                <div className="fixed inset-0 z-[100] flex justify-end">
                    {/* Backdrop */}
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        onClick={onClose}
                        className="absolute inset-0 bg-black/50 backdrop-blur-sm"
                    />

                    {/* Drawer */}
                    <motion.div
                        initial={{ x: "100%" }}
                        animate={{ x: 0 }}
                        exit={{ x: "100%" }}
                        transition={{ type: "spring", damping: 25, stiffness: 200 }}
                        className="relative w-full max-w-md h-full bg-zinc-950 border-l border-white/10 shadow-2xl flex flex-col"
                    >
                        <div className="p-6 border-b border-white/10 flex items-center justify-between bg-black/40">
                            <h2 className="font-serif text-2xl text-white">Your Garage</h2>
                            <button
                                onClick={onClose}
                                className="p-2 hover:bg-white/10 rounded-full transition-colors"
                            >
                                <X className="w-5 h-5 text-gray-400" />
                            </button>
                        </div>

                        <div className="flex-1 overflow-y-auto p-6 space-y-6">
                            {cartItems.length === 0 ? (
                                <div className="h-full flex flex-col items-center justify-center text-center opacity-50 space-y-4">
                                    <span className="text-4xl">🏎️</span>
                                    <p className="text-sm uppercase tracking-widest">Your garage is empty</p>
                                </div>
                            ) : (
                                cartItems.map((item, idx) => (
                                    <div key={`${item.id}-${idx}`} className="bg-white/5 border border-white/5 p-4 relative group">
                                        <button
                                            onClick={() => onRemoveItem(idx)}
                                            className="absolute top-2 right-2 text-gray-500 hover:text-red-500 opacity-0 group-hover:opacity-100 transition-opacity"
                                        >
                                            <Trash2 className="w-4 h-4" />
                                        </button>

                                        <div className="flex gap-4 mb-4 border-b border-white/5 pb-4">
                                            <img src={item.image} alt={item.name} className="w-20 h-20 object-cover opacity-80" />
                                            <div>
                                                <h3 className="font-serif text-lg text-white">{item.name}</h3>
                                                <p className="text-xs text-primary uppercase tracking-wider">{item.specs}</p>
                                            </div>
                                        </div>

                                        <div className="space-y-2 text-xs text-gray-400 uppercase tracking-wide">
                                            <div className="flex justify-between">
                                                <span>Exterior:</span>
                                                <span className="text-white">{item.exterior.name}</span>
                                            </div>
                                            <div className="flex justify-between">
                                                <span>Interior:</span>
                                                <span className="text-white">{item.interior.name}</span>
                                            </div>
                                            {item.selectedAccessories.length > 0 && (
                                                <div className="pt-2 border-t border-white/5 mt-2">
                                                    <span className="block mb-1">Accessories:</span>
                                                    <ul className="list-disc list-inside text-gray-500">
                                                        {item.selectedAccessories.map((acc, i) => (
                                                            <li key={i}>{acc.name}</li>
                                                        ))}
                                                    </ul>
                                                </div>
                                            )}
                                        </div>

                                        <div className="mt-4 pt-3 border-t border-white/10 flex justify-between items-center">
                                            <span className="text-xs text-gray-500">Total Configured Price</span>
                                            <span className="text-lg font-serif text-white">${item.totalPrice.toLocaleString()}</span>
                                        </div>
                                    </div>
                                ))
                            )}
                        </div>

                        <div className="p-6 border-t border-white/10 bg-black/40">
                            <div className="flex justify-between items-end mb-6">
                                <span className="text-sm text-gray-400 uppercase tracking-widest">Total Value</span>
                                <span className="text-2xl font-serif text-primary">${totalValue.toLocaleString()}</span>
                            </div>
                            <button className="w-full py-4 bg-white text-black font-bold uppercase tracking-widest hover:bg-gray-200 transition-colors">
                                Request Consultation
                            </button>
                        </div>
                    </motion.div>
                </div>
            )}
        </AnimatePresence>
    );
}
