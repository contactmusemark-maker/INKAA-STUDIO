import { motion, AnimatePresence } from 'framer-motion';
import { ChevronDown } from 'lucide-react';
import { useState, useEffect } from 'react';

export function Navbar() {
  const [isProductsHovered, setIsProductsHovered] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <nav 
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled ? "bg-white/80 backdrop-blur-xl border-b border-gray-100 shadow-sm" : "bg-transparent"
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <img src="/inkaa-logo.png" alt="Inkaa Studio" className="h-5" />
          <span className="text-[#111827] font-semibold text-sm tracking-tight">Inkaa</span>
        </div>
        
        <div className="hidden md:flex items-center gap-8 text-sm text-gray-600">
          <div 
            className="relative h-full flex items-center"
            onMouseEnter={() => setIsProductsHovered(true)}
            onMouseLeave={() => setIsProductsHovered(false)}
          >
            <button className="flex items-center gap-1 hover:text-black transition-colors py-2">
              Products <ChevronDown size={14} />
            </button>
            
            <AnimatePresence>
              {isProductsHovered && (
                <motion.div 
                  initial={{ opacity: 0, y: 10, scale: 0.95 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: 10, scale: 0.95 }}
                  transition={{ duration: 0.2 }}
                  className="absolute top-full left-1/2 -translate-x-1/2 mt-2 w-[400px] bg-white rounded-2xl shadow-xl border border-gray-100 p-6 z-50"
                >
                  <div className="grid grid-cols-2 gap-4">
                    <a href="#" className="hover:bg-gray-50 p-2 rounded-xl transition-colors">
                      <span className="block text-sm font-semibold text-[#111827]">Inkaa Space</span>
                      <span className="block text-xs text-gray-500 mt-0.5">An intelligent digital environment.</span>
                    </a>
                    <a href="#" className="hover:bg-gray-50 p-2 rounded-xl transition-colors">
                      <span className="block text-sm font-semibold text-[#111827]">Inkaa Core</span>
                      <span className="block text-xs text-gray-500 mt-0.5">The intelligence layer.</span>
                    </a>
                    <a href="#" className="hover:bg-gray-50 p-2 rounded-xl transition-colors">
                      <span className="block text-sm font-semibold text-[#111827]">Inkaa Mind</span>
                      <span className="block text-xs text-gray-500 mt-0.5">Calm clarity for your mental world.</span>
                    </a>
                    <a href="#" className="hover:bg-gray-50 p-2 rounded-xl transition-colors">
                      <span className="block text-sm font-semibold text-[#111827]">Inkaa Care</span>
                      <span className="block text-xs text-gray-500 mt-0.5">Your health, beautifully managed.</span>
                    </a>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
          
          <a href="#" className="hover:text-black transition-colors">Studio</a>
          <a href="#" className="hover:text-black transition-colors">Solutions</a>
          <a href="#" className="hover:text-black transition-colors">Resources</a>
          <a href="#" className="hover:text-black transition-colors">About</a>
        </div>
        
        <div className="flex items-center gap-6">
          <a href="#" className="text-sm font-medium text-gray-600 hover:text-black transition-colors hidden sm:block">Login</a>
          <button className="bg-[#111827] text-white px-5 py-2.5 rounded-full text-sm font-medium hover:bg-black transition-colors">
            Start Building
          </button>
        </div>
      </div>
    </nav>
  );
}
