import { FadeUp } from '@/components/animations';
import { ArrowRight, Layers, Cpu, Brain, Heart } from 'lucide-react';
import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const products = [
  {
    id: 'space',
    name: "Inkaa Space",
    tagline: "An intelligent digital environment.",
    desc: "AI-powered workspace that organizes itself around how you think. Fluid, connected, and deeply personal.",
    accent: "#FF5A4F",
    image: "https://images.unsplash.com/photo-1517694712202-14dd9538aa97?w=1200&q=80",
    icon: <Layers size={18} />
  },
  {
    id: 'core',
    name: "Inkaa Core",
    tagline: "The intelligence layer.",
    desc: "The AI infrastructure connecting every product in the Inkaa ecosystem. Blazing fast, emotionally aware.",
    accent: "#8B5CF6",
    image: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=1200&q=80",
    icon: <Cpu size={18} />
  },
  {
    id: 'mind',
    name: "Inkaa Mind",
    tagline: "Calm clarity for your mental world.",
    desc: "A gentle intelligent space for mood tracking, focus, and journaling. Designed to help you find your center.",
    accent: "#F59E0B",
    image: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=1200&q=80",
    icon: <Brain size={18} />
  },
  {
    id: 'care',
    name: "Inkaa Care",
    tagline: "Your health, beautifully managed.",
    desc: "Modern wellness tracking with AI that remembers and adapts to your unique physiological needs.",
    accent: "#10B981",
    image: "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=1200&q=80",
    icon: <Heart size={18} />
  }
];

export function ProductsEcosystem() {
  const [activeId, setActiveId] = useState('space');
  const activeProduct = products.find(p => p.id === activeId) || products[0];

  return (
    <section className="bg-[#F5F5F7] py-40 px-6">
      <div className="max-w-6xl mx-auto">
        
        <FadeUp className="text-center mb-16">
          <h2 className="text-5xl font-semibold text-[#1d1d1f] mb-4 tracking-tight">The Inkaa Ecosystem</h2>
          <p className="text-xl text-[#6e6e73] max-w-2xl mx-auto mb-12">
            A suite of intelligent applications designed to elevate human creativity and well-being.
          </p>
          
          <div className="bg-white/80 backdrop-blur-md rounded-2xl p-2 shadow-sm inline-flex flex-wrap gap-2 mx-auto justify-center border border-white">
            {products.map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveId(tab.id)}
                className={`px-5 py-2.5 rounded-xl text-sm font-medium flex items-center gap-2 transition-all duration-300 ${
                  activeId === tab.id 
                    ? 'text-white shadow-md' 
                    : 'text-gray-500 hover:text-gray-800'
                }`}
                style={{
                  backgroundColor: activeId === tab.id ? tab.accent : 'transparent'
                }}
              >
                {tab.icon}
                {tab.name}
              </button>
            ))}
          </div>
        </FadeUp>

        <AnimatePresence mode="wait">
          <motion.div 
            key={activeProduct.id}
            initial={{ opacity: 0, y: 20, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -20, scale: 0.98 }}
            transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
            className="w-full bg-white rounded-[3rem] overflow-hidden shadow-xl relative h-[600px] flex flex-col md:flex-row group"
          >
            <div className="w-full md:w-1/2 p-12 md:p-16 flex flex-col justify-center relative z-20 bg-white">
              <h3 className="text-4xl md:text-5xl font-semibold text-[#1d1d1f] tracking-tight mb-4">{activeProduct.name}</h3>
              <p className="text-xl font-medium mb-6" style={{ color: activeProduct.accent }}>{activeProduct.tagline}</p>
              <p className="text-[#6e6e73] text-lg leading-relaxed mb-10">{activeProduct.desc}</p>
              <a href="#" className="inline-flex items-center gap-2 font-semibold hover:opacity-80 transition-opacity" style={{ color: activeProduct.accent }}>
                Learn more <ArrowRight size={18} />
              </a>
            </div>
            
            <div className="w-full md:w-1/2 h-full relative overflow-hidden">
              <div className="absolute inset-0 bg-gradient-to-r from-white via-transparent to-transparent z-10 hidden md:block" />
              <img 
                src={activeProduct.image} 
                alt={activeProduct.name}
                className="absolute inset-0 w-full h-full object-cover"
              />
            </div>
          </motion.div>
        </AnimatePresence>
        
      </div>
    </section>
  );
}