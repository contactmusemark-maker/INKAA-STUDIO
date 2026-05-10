import { motion, AnimatePresence } from 'framer-motion';
import { ChevronDown } from 'lucide-react';
import { useState, useEffect } from 'react';

function smoothScrollTo(id: string) {
  const el = document.querySelector(id);
  if (el) el.scrollIntoView({ behavior: 'smooth' });
}

export function Navbar() {
  const [isProductsHovered, setIsProductsHovered] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [isHero, setIsHero] = useState(true);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
      setIsHero(window.scrollY < window.innerHeight * 0.8);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const textColor = scrolled ? 'text-[#111827]' : 'text-white';
  const hoverColor = scrolled ? 'hover:text-black' : 'hover:text-white/80';

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled
          ? 'bg-white/85 backdrop-blur-2xl border-b border-gray-100/80 shadow-sm'
          : 'bg-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 md:px-10 h-[64px] flex items-center justify-between">

        {/* Logo */}
        <button
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          className="flex items-center gap-2.5 flex-shrink-0"
        >
          <img
            src="/inkaa-logo.png"
            alt="Inkaa Studio"
            className={`h-7 transition-all duration-500 ${scrolled ? '' : 'brightness-0 invert'}`}
          />
        </button>

        {/* Center nav */}
        <div className={`hidden md:flex items-center gap-7 text-[13px] font-medium ${textColor}`}>
          <div
            className="relative h-full flex items-center"
            onMouseEnter={() => setIsProductsHovered(true)}
            onMouseLeave={() => setIsProductsHovered(false)}
          >
            <button className={`flex items-center gap-1 transition-colors py-2 ${hoverColor}`}>
              Products <ChevronDown size={13} />
            </button>

            <AnimatePresence>
              {isProductsHovered && (
                <motion.div
                  initial={{ opacity: 0, y: 8, scale: 0.97 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: 8, scale: 0.97 }}
                  transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
                  className="absolute top-full left-1/2 -translate-x-1/2 mt-3 w-[420px] bg-white rounded-2xl shadow-2xl border border-gray-100 p-5 z-50"
                >
                  <div className="grid grid-cols-2 gap-3">
                    {[
                      { name: 'Inkaa Space', desc: 'An intelligent digital environment.', color: '#FF5A4F' },
                      { name: 'Inkaa Core', desc: 'The intelligence layer.', color: '#8B5CF6' },
                      { name: 'Inkaa Mind', desc: 'Calm clarity for your mental world.', color: '#F59E0B' },
                      { name: 'Inkaa Care', desc: 'Your health, beautifully managed.', color: '#10B981' },
                    ].map((p) => (
                      <button
                        key={p.name}
                        onClick={() => { setIsProductsHovered(false); smoothScrollTo('#ecosystem'); }}
                        className="hover:bg-gray-50 p-3 rounded-xl transition-colors text-left group"
                      >
                        <span
                          className="block text-[13px] font-semibold text-[#111827] mb-0.5 group-hover:opacity-80 transition-opacity"
                        >
                          {p.name}
                        </span>
                        <span className="block text-xs text-gray-400">{p.desc}</span>
                      </button>
                    ))}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          <button onClick={() => smoothScrollTo('#work')} className={`transition-colors ${hoverColor}`}>
            Work
          </button>
          <button onClick={() => smoothScrollTo('#services')} className={`transition-colors ${hoverColor}`}>
            Services
          </button>
          <button onClick={() => smoothScrollTo('#process')} className={`transition-colors ${hoverColor}`}>
            Process
          </button>
          <button onClick={() => smoothScrollTo('#contact')} className={`transition-colors ${hoverColor}`}>
            Contact
          </button>
        </div>

        {/* CTA buttons */}
        <div className="flex items-center gap-4">
          <button
            onClick={() => smoothScrollTo('#contact')}
            className={`text-[13px] font-medium transition-colors hidden sm:block ${
              scrolled ? 'text-gray-600 hover:text-black' : 'text-white/70 hover:text-white'
            }`}
          >
            Get in touch
          </button>
          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            onClick={() => smoothScrollTo('#contact')}
            className={`px-5 py-2.5 rounded-full text-[13px] font-medium transition-all ${
              scrolled
                ? 'bg-[#111827] text-white hover:bg-black'
                : 'bg-white/15 backdrop-blur text-white border border-white/25 hover:bg-white/25'
            }`}
          >
            Start a Project
          </motion.button>
        </div>
      </div>
    </nav>
  );
}
