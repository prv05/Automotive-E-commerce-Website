import React from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ProductCard } from "./ProductCard";

export function ProductGrid({ products, onConfigure, onInquire }) {
    if (products.length === 0) {
        return (
            <div className="flex flex-col items-center justify-center min-h-[400px] text-center text-gray-500">
                <p className="text-xl font-serif">No vehicles found</p>
                <p className="text-sm">Try adjusting your filters</p>
            </div>
        );
    }

    return (
        <motion.div
            layout
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-0" // Max 3 columns for a more premium, spacious look
        >
            <AnimatePresence mode="popLayout">
                {products.map((product) => (
                    <ProductCard
                        key={product.id}
                        product={product}
                        onConfigure={onConfigure}
                        onInquire={onInquire}
                    />
                ))}
            </AnimatePresence>
        </motion.div>
    );
}
