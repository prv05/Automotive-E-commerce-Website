import React from "react";
import { cn } from "../../lib/utils";

export function FilterPanel({ filters, onFilterChange }) {
    const CATEGORIES = ["Supercar", "Grand Tourer", "SUV", "Limousine", "Classic"];

    return (
        <div className="flex flex-wrap items-center gap-6 p-6 border-t border-white/10 bg-black/50 backdrop-blur-sm">
            <div className="flex items-center gap-2">
                <span className="text-xs font-bold uppercase tracking-widest text-primary">Filter By:</span>
            </div>

            {/* Category Pills */}
            <div className="flex flex-wrap gap-2">
                {CATEGORIES.map((cat) => (
                    <button
                        key={cat}
                        onClick={() => {
                            const newCats = filters.categories.includes(cat)
                                ? filters.categories.filter(c => c !== cat)
                                : [...filters.categories, cat];
                            onFilterChange("categories", newCats);
                        }}
                        className={cn(
                            "px-4 py-1.5 text-xs font-medium uppercase tracking-wider border transition-all duration-300",
                            filters.categories.includes(cat)
                                ? "bg-primary border-primary text-black"
                                : "bg-transparent border-white/20 text-gray-400 hover:border-primary hover:text-primary"
                        )}
                    >
                        {cat}
                    </button>
                ))}
            </div>

            <div className="w-px h-8 bg-white/10 hidden md:block" />

            {/* Toggle */}
            <button
                onClick={() => onFilterChange("inStockOnly", !filters.inStockOnly)}
                className={cn(
                    "text-xs font-medium uppercase tracking-wider transition-colors",
                    filters.inStockOnly ? "text-primary" : "text-gray-500 hover:text-gray-300"
                )}
            >
                {filters.inStockOnly ? "Displaying Available Only" : "Show All Inventory"}
            </button>
        </div>
    );
}
