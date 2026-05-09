import { motion, AnimatePresence } from 'framer-motion';
import { ChevronDown } from 'lucide-react';
import { useState } from 'react';

export function Navbar() {
  const [isProductsHovered, setIsProductsHovered] = useState(false);

  return (
    <motion.nav 
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
      className="fixed top-0 left-0 right-0 z-50 bg-white/80 backdrop-blur border-b border-gray-100"
    >
      <div className="px-6 py-4 flex items-center justify-between max-w-7xl mx-auto">
        <div className="flex items-center gap-3">
          <img src="/inkaa-logo.png" alt="Inkaa Studio" className="h-6" />
          <span className="text-[#111827] font-semibold text-lg tracking-tight">Inkaa</span>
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
                  className="absolute top-full left-1/2 -translate-x-1/2 mt-2 w-64 bg-white/95 backdrop-blur-xl border border-gray-100 rounded-2xl shadow-xl p-2 z-50"
                >
                  <div className="flex flex-col gap-1">
                    <a href="#" className="p-3 hover:bg-gray-50 rounded-xl transition-colors">
                      <span className="block text-sm font-semibold text-[#111827]">Inkaa Space</span>
                      <span className="block text-xs text-gray-500 mt-0.5">AI Workspace Organization</span>
                    </a>
                    <a href="#" className="p-3 hover:bg-gray-50 rounded-xl transition-colors">
                      <span className="block text-sm font-semibold text-[#111827]">Inkaa Core</span>
                      <span className="block text-xs text-gray-500 mt-0.5">AI Intelligence Engine</span>
                    </a>
                    <a href="#" className="p-3 hover:bg-gray-50 rounded-xl transition-colors">
                      <span className="block text-sm font-semibold text-[#111827]">Inkaa Mind</span>
                      <span className="block text-xs text-gray-500 mt-0.5">Mental Wellness Insights</span>
                    </a>
                    <a href="#" className="p-3 hover:bg-gray-50 rounded-xl transition-colors">
                      <span className="block text-sm font-semibold text-[#111827]">Inkaa Care</span>
                      <span className="block text-xs text-gray-500 mt-0.5">Health & Wellness System</span>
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
    </motion.nav>
  );
}
