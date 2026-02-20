import React from "react";
import { motion } from "framer-motion";
import { ArrowUpRight, Gauge, Calendar } from "lucide-react";

export function ProductCard({ product, onConfigure, onInquire }) {
    return (
        <motion.div
            layout
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, ease: "easeOut" }}
            className="group relative w-full"
        >
            <div className="relative aspect-[16/10] overflow-hidden grayscale-[50%] group-hover:grayscale-0 transition-all duration-700 ease-in-out">
                <motion.img
                    whileHover={{ scale: 1.05 }}
                    transition={{ duration: 0.7 }}
                    src={product.image}
                    alt={product.name}
                    className="h-full w-full object-cover object-center"
                />

                <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent opacity-80 group-hover:opacity-60 transition-opacity duration-500" />

                {/* Floating Action */}
                <div className="absolute top-4 right-4 opacity-0 -translate-y-2 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-500 delay-100 flex flex-col gap-2">
                    <button
                        onClick={() => onConfigure(product)}
                        className="flex items-center justify-center gap-2 px-4 py-2 bg-white/10 backdrop-blur-md border border-white/20 text-white text-xs font-bold uppercase tracking-widest hover:bg-primary hover:text-black hover:border-primary transition-all duration-300"
                    >
                        Configure <ArrowUpRight className="w-4 h-4" />
                    </button>
                    <button
                        onClick={() => onInquire(product)}
                        className="flex items-center justify-center gap-2 px-4 py-2 bg-black/80 backdrop-blur-md border border-white/20 text-white text-xs font-bold uppercase tracking-widest hover:bg-white hover:text-black transition-all duration-300"
                    >
                        Inquire
                    </button>
                </div>

                {/* Content Overlay */}
                <div className="absolute bottom-0 left-0 right-0 p-6 md:p-8">
                    <div className="flex flex-col gap-1 transform translate-y-4 group-hover:translate-y-0 transition-transform duration-500">
                        <span className="text-primary text-xs font-bold uppercase tracking-[0.2em] mb-1">
                            {product.category}
                        </span>
                        <h3 className="text-2xl md:text-3xl font-serif text-white leading-tight">
                            {product.name}
                        </h3>

                        {/* Specs appearing on hover */}
                        <div className="h-0 opacity-0 group-hover:h-auto group-hover:opacity-100 overflow-hidden transition-all duration-500 delay-75">
                            <div className="flex items-center gap-6 mt-4 text-gray-300 text-sm">
                                <div className="flex items-center gap-2">
                                    <Calendar className="w-4 h-4 text-primary" />
                                    <span>{product.year}</span>
                                </div>
                                <div className="flex items-center gap-2">
                                    <Gauge className="w-4 h-4 text-primary" />
                                    <span>{product.specs}</span>
                                </div>
                            </div>
                            <div className="mt-6 pt-4 border-t border-white/10 flex justify-between items-end">
                                <span className="text-3xl font-serif text-white">
                                    ${product.price.toLocaleString()}
                                </span>
                                <span className="text-xs text-gray-400 uppercase tracking-widest">
                                    {product.inStock ? "Available Now" : "Reserved"}
                                </span>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </motion.div>
    );
}
