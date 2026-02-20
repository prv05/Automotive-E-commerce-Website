import React, { useState, useMemo } from "react";
import { SearchBar } from "./components/ui/SearchBar";
import { FilterPanel } from "./components/ui/FilterPanel";
import { ProductGrid } from "./components/products/ProductGrid";
import { CustomizationModal } from "./components/ui/CustomizationModal";
import { InquiryModal } from "./components/ui/InquiryModal";
import { CartDrawer } from "./components/ui/CartDrawer";
import { MOCK_PRODUCTS } from "./lib/data";
import { motion, useScroll, useTransform } from "framer-motion";
import { Mouse, CarFront } from "lucide-react";

function App() {
  const [searchQuery, setSearchQuery] = useState("");
  const [filters, setFilters] = useState({
    categories: [],
    priceRange: [0, 5000000],
    inStockOnly: false,
  });

  // Cart & Modal State
  const [cartItems, setCartItems] = useState([]);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [configuringProduct, setConfiguringProduct] = useState(null);
  const [inquiringProduct, setInquiringProduct] = useState(null);

  const { scrollY } = useScroll();
  const heroOpacity = useTransform(scrollY, [0, 800], [1, 0]);
  const heroScale = useTransform(scrollY, [0, 800], [1, 1.1]);
  const textY = useTransform(scrollY, [0, 500], [0, 100]);

  const filteredProducts = useMemo(() => {
    return MOCK_PRODUCTS.filter((product) => {
      if (searchQuery && !product.name.toLowerCase().includes(searchQuery.toLowerCase())) return false;
      if (filters.categories.length > 0 && !filters.categories.includes(product.category)) return false;
      if (filters.inStockOnly && !product.inStock) return false;
      return true;
    });
  }, [searchQuery, filters]);

  const handleFilterChange = (key, value) => {
    setFilters((prev) => ({ ...prev, [key]: value }));
  };

  const addToCart = (configuredItem) => {
    setCartItems([...cartItems, configuredItem]);
    setConfiguringProduct(null);
    setIsCartOpen(true);
  };

  const removeFromCart = (index) => {
    setCartItems(prev => prev.filter((_, i) => i !== index));
  };

  return (
    <div className="min-h-screen bg-black text-white selection:bg-primary selection:text-black">
      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-8 py-8 mix-blend-exclusion pointer-events-none">
        <div className="pointer-events-auto">
          <span className="font-serif text-3xl font-bold tracking-tighter text-white">SOVEREIGN.</span>
        </div>
        <div className="pointer-events-auto flex items-center gap-8">
          <button className="text-xs font-bold uppercase tracking-widest text-white hover:text-primary transition-colors">Services</button>
          <button
            onClick={() => setIsCartOpen(true)}
            className="group flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-white hover:text-primary transition-colors"
          >
            <span>Garage</span>
            <div className="relative">
              <CarFront className="w-5 h-5" />
              {cartItems.length > 0 && (
                <span className="absolute -top-2 -right-2 bg-primary text-black text-[10px] w-4 h-4 flex items-center justify-center rounded-full">
                  {cartItems.length}
                </span>
              )}
            </div>
          </button>
        </div>
      </nav>

      {/* Hero Section */}
      <div className="relative h-screen w-full overflow-hidden">
        <motion.div
          style={{ opacity: heroOpacity, scale: heroScale }}
          className="absolute inset-0"
        >
          {/* Sharp, High-Contrast Hero Image */}
          <img
            src="https://images.unsplash.com/photo-1544636331-e26879cd4d9b?q=80&w=2574&auto=format&fit=crop"
            alt="Luxury Hero"
            className="w-full h-full object-cover object-center opacity-80"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/20 to-black" />
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_0%,black_100%)] opacity-80" />
        </motion.div>

        <motion.div
          style={{ y: textY }}
          className="absolute inset-0 flex flex-col items-center justify-center text-center z-10 px-4"
        >
          <div className="overflow-hidden pb-4">
            <motion.h1
              initial={{ y: "100%" }}
              animate={{ y: 0 }}
              transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
              className="font-serif text-7xl md:text-9xl tracking-tight leading-none bg-clip-text text-transparent bg-gradient-to-b from-white via-white/90 to-white/50"
            >
              Beyond
            </motion.h1>
          </div>
          <div className="overflow-hidden pb-4 -mt-2 md:-mt-6">
            <motion.h1
              initial={{ y: "100%" }}
              animate={{ y: 0 }}
              transition={{ duration: 1.2, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
              className="font-serif text-7xl md:text-9xl tracking-tight leading-none italic bg-clip-text text-transparent bg-gradient-to-b from-primary/90 to-primary/40"
            >
              Performance
            </motion.h1>
          </div>

          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 1, duration: 1.5, ease: "easeOut" }}
            className="mt-12 flex flex-col items-center gap-6"
          >
            <div className="h-px w-16 bg-gradient-to-r from-transparent via-primary/50 to-transparent" />
            <p className="text-xs md:text-sm font-light uppercase tracking-[0.4em] text-white/70">
              The Pinnacle of Automotive Engineering
            </p>
          </motion.div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 2, duration: 1.5 }}
          className="absolute bottom-12 left-1/2 -translate-x-1/2 flex flex-col items-center gap-4"
        >
          <span className="text-[9px] uppercase tracking-[0.3em] text-white/40">Scroll to Explore</span>
          <div className="w-[1px] h-12 bg-white/20 overflow-hidden">
            <motion.div
              animate={{ y: [0, 48, 0] }}
              transition={{ repeat: Infinity, duration: 2, ease: "easeInOut" }}
              className="w-full h-1/2 bg-primary"
            />
          </div>
        </motion.div>
      </div>

      {/* Inventory Section */}
      <main className="relative z-20 bg-black min-h-screen">
        <div className="sticky top-0 z-40 w-full backdrop-blur-xl bg-black/50 border-b border-white/5">
          <div className="max-w-[1920px] mx-auto">
            {/* Search Bar Container */}
            <div className="px-6 py-4 flex flex-col md:flex-row items-center justify-between gap-6">
              {/* Left spacer for balance or breadcrumbs */}
              <div className="hidden md:block w-1/3">
                <span className="text-xs text-gray-500 uppercase tracking-widest">Collection 2025</span>
              </div>

              <div className="w-full md:w-1/3 flex justify-center">
                <span className="font-serif text-xl">Inventory</span>
              </div>

              <div className="w-full md:w-1/3">
                <SearchBar
                  onSearch={setSearchQuery}
                  className="bg-transparent border-b border-white/10 text-white placeholder:text-gray-600 focus-within:border-primary"
                />
              </div>
            </div>

            {/* Filter Panel */}
            <FilterPanel filters={filters} onFilterChange={handleFilterChange} />
          </div>
        </div>

        <div className="max-w-[1920px] mx-auto px-6 py-24">
          <ProductGrid
            products={filteredProducts}
            onConfigure={setConfiguringProduct}
            onInquire={setInquiringProduct}
          />
        </div>

        <footer className="py-24 border-t border-white/10 text-center bg-black">
          <span className="font-serif text-4xl font-bold tracking-tighter text-white/20">SOVEREIGN.</span>
          <p className="mt-4 text-xs text-gray-600 uppercase tracking-widest">© 2026 Sovereign Automotive Groups</p>
        </footer>
      </main>

      {/* Modals & Drawers */}
      <CustomizationModal
        isOpen={!!configuringProduct}
        product={configuringProduct}
        onClose={() => setConfiguringProduct(null)}
        onAddToCart={addToCart}
      />

      <InquiryModal
        isOpen={!!inquiringProduct}
        product={inquiringProduct}
        onClose={() => setInquiringProduct(null)}
      />

      <CartDrawer
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        cartItems={cartItems}
        onRemoveItem={removeFromCart}
      />

      {/* Global Noise Overlay for Texture */}
      <div
        className="pointer-events-none fixed inset-0 z-[100] h-full w-full opacity-[0.03]"
        style={{ backgroundImage: 'url("data:image/svg+xml,%3Csvg viewBox=%220 0 200 200%22 xmlns=%22http://www.w3.org/2000/svg%22%3E%3Cfilter id=%22noiseFilter%22%3E%3CfeTurbulence type=%22fractalNoise%22 baseFrequency=%220.65%22 numOctaves=%223%22 stitchTiles=%22stitch%22/%3E%3C/filter%3E%3Crect width=%22100%25%22 height=%22100%25%22 filter=%22url(%23noiseFilter)%22/%3E%3C/svg%3E")' }}
      ></div>
    </div>
  );
}

export default App;
