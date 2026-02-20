import React, { useState } from "react";
import { X, Check } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { cn } from "../../lib/utils";

export function CustomizationModal({ product, isOpen, onClose, onAddToCart }) {
    if (!isOpen || !product) return null;

    const [exterior, setExterior] = useState(product.options.exterior[0]);
    const [interior, setInterior] = useState(product.options.interior[0]);
    const [selectedAccessories, setSelectedAccessories] = useState([]);

    const totalPrice = product.price
        + exterior.price
        + interior.price
        + selectedAccessories.reduce((acc, curr) => acc + curr.price, 0);

    const toggleAccessory = (acc) => {
        if (selectedAccessories.find(a => a.name === acc.name)) {
            setSelectedAccessories(prev => prev.filter(a => a.name !== acc.name));
        } else {
            setSelectedAccessories(prev => [...prev, acc]);
        }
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
                    className="relative w-full max-w-6xl h-[85vh] bg-zinc-900 border border-white/10 shadow-2xl overflow-hidden flex flex-col md:flex-row"
                >
                    {/* Close Button */}
                    <button onClick={onClose} className="absolute top-6 right-6 z-20 text-white/50 hover:text-white transition-colors">
                        <X className="w-6 h-6" />
                    </button>

                    {/* Left: Preview */}
                    <div className="w-full md:w-2/3 h-1/2 md:h-full relative bg-black">
                        <img
                            src={product.image}
                            alt={product.name}
                            className="w-full h-full object-cover opacity-80"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-zinc-900 via-transparent to-transparent" />

                        <div className="absolute bottom-8 left-8">
                            <h2 className="text-4xl font-serif text-white mb-2">{product.name}</h2>
                            <p className="text-primary text-sm font-bold uppercase tracking-widest">{product.specs}</p>
                        </div>
                    </div>

                    {/* Right: Configurator */}
                    <div className="w-full md:w-1/3 h-1/2 md:h-full overflow-y-auto bg-zinc-900 border-l border-white/5 flex flex-col">
                        <div className="p-8 flex-1">

                            {/* Exterior */}
                            <div className="mb-8">
                                <h3 className="text-sm font-bold uppercase tracking-widest text-gray-400 mb-4">Exterior Paint</h3>
                                <div className="grid grid-cols-4 gap-3">
                                    {product.options.exterior.map((paint) => (
                                        <button
                                            key={paint.name}
                                            onClick={() => setExterior(paint)}
                                            className={cn(
                                                "w-full aspect-square rounded-full border-2 transition-all relative group",
                                                exterior.name === paint.name ? "border-primary scale-110" : "border-transparent hover:border-white/30"
                                            )}
                                            style={{ backgroundColor: paint.hex }}
                                            title={`${paint.name} (+$${paint.price.toLocaleString()})`}
                                        >
                                            {exterior.name === paint.name && (
                                                <Check className={cn("w-4 h-4 absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2", paint.name === "Arctic White" || paint.name === "Gold Dust" || paint.name === "Liquid Silver" ? "text-black" : "text-white")} />
                                            )}
                                        </button>
                                    ))}
                                </div>
                                <p className="mt-2 text-xs text-white">{exterior.name} {exterior.price > 0 && `(+ $${exterior.price.toLocaleString()})`}</p>
                            </div>

                            {/* Interior */}
                            <div className="mb-8">
                                <h3 className="text-sm font-bold uppercase tracking-widest text-gray-400 mb-4">Interior Trim</h3>
                                <div className="grid grid-cols-4 gap-3">
                                    {product.options.interior.map((trim) => (
                                        <button
                                            key={trim.name}
                                            onClick={() => setInterior(trim)}
                                            className={cn(
                                                "w-full aspect-square rounded-full border-2 transition-all relative",
                                                interior.name === trim.name ? "border-primary scale-110" : "border-transparent hover:border-white/30"
                                            )}
                                            style={{ backgroundColor: trim.hex }}
                                            title={`${trim.name} (+$${trim.price.toLocaleString()})`}
                                        >
                                            {interior.name === trim.name && (
                                                <Check className={cn("w-4 h-4 absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2", trim.name === "Ivory Leather" ? "text-black" : "text-white")} />
                                            )}
                                        </button>
                                    ))}
                                </div>
                                <p className="mt-2 text-xs text-white">{interior.name} {interior.price > 0 && `(+ $${interior.price.toLocaleString()})`}</p>
                            </div>

                            {/* Accessories */}
                            <div className="mb-8">
                                <h3 className="text-sm font-bold uppercase tracking-widest text-gray-400 mb-4">Bespoke Accessories</h3>
                                <div className="space-y-2">
                                    {product.options.accessories.map((acc) => {
                                        const isSelected = selectedAccessories.find(a => a.name === acc.name);
                                        return (
                                            <button
                                                key={acc.name}
                                                onClick={() => toggleAccessory(acc)}
                                                className={cn(
                                                    "w-full flex items-center justify-between p-3 border text-left transition-all",
                                                    isSelected
                                                        ? "bg-primary/10 border-primary text-white"
                                                        : "bg-white/5 border-white/5 text-gray-400 hover:border-white/20"
                                                )}
                                            >
                                                <span className="text-xs font-bold uppercase tracking-wider">{acc.name}</span>
                                                <span className="text-xs text-primary">+ ${acc.price.toLocaleString()}</span>
                                            </button>
                                        );
                                    })}
                                </div>
                            </div>
                        </div>

                        {/* Footer / Summary */}
                        <div className="p-8 border-t border-white/10 bg-black/20">
                            <div className="flex justify-between items-end mb-6">
                                <span className="text-sm text-gray-400 uppercase tracking-widest">Estimated Price</span>
                                <span className="text-3xl font-serif text-white">${totalPrice.toLocaleString()}</span>
                            </div>
                            <button
                                onClick={() => onAddToCart({ ...product, exterior, interior, selectedAccessories, totalPrice })}
                                className="w-full py-4 bg-primary text-black font-bold uppercase tracking-widest hover:bg-white transition-colors"
                            >
                                Add to Garage
                            </button>
                        </div>
                    </div>
                </motion.div>
            </div>
        </AnimatePresence>
    );
}
