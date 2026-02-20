import React, { useState, useEffect } from "react";
import { Search, X } from "lucide-react";
import { useDebounce } from "../../hooks/useDebounce";
import { motion, AnimatePresence } from "framer-motion";
import { cn } from "../../lib/utils";

export function SearchBar({ onSearch, className }) {
    const [query, setQuery] = useState("");
    const [isFocused, setIsFocused] = useState(false);
    const debouncedQuery = useDebounce(query, 300);

    useEffect(() => {
        onSearch(debouncedQuery);
    }, [debouncedQuery, onSearch]);

    const clearSearch = () => {
        setQuery("");
        onSearch("");
    };

    return (
        <div className={cn("relative w-full transition-all duration-300", className)}>
            <div
                className={cn(
                    "relative flex items-center w-full h-12 px-4 rounded-none border-b transition-all duration-300",
                    isFocused
                        ? "border-primary bg-white/5"
                        : "border-white/20 bg-transparent"
                )}
            >
                <Search className={cn("w-4 h-4 transition-colors", isFocused ? "text-primary" : "text-gray-500")} />

                <input
                    type="text"
                    value={query}
                    onChange={(e) => setQuery(e.target.value)}
                    onFocus={() => setIsFocused(true)}
                    onBlur={() => setIsFocused(false)}
                    placeholder="Search Collection..."
                    className="w-full h-full ml-3 text-sm font-medium uppercase tracking-wider text-white bg-transparent outline-none placeholder:text-gray-600"
                />

                <AnimatePresence>
                    {query && (
                        <button
                            onClick={clearSearch}
                            className="text-gray-500 hover:text-primary transition-colors"
                        >
                            <X className="w-4 h-4" />
                        </button>
                    )}
                </AnimatePresence>
            </div>
        </div>
    );
}
