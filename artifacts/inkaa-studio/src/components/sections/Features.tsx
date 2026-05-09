import { AppleReveal, appleRevealItem, ScaleOnScroll } from '@/components/animations';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';

const features = [
  {
    eyebrow: "Visual Intelligence",
    title: "Visual worlds designed for emotional impact.",
    desc: "We craft immersive visual systems that don't just look beautiful — they feel inevitable. Every gradient, every shadow, every frame serves a purpose.",
    image: "https://images.unsplash.com/photo-1558655146-d09347e92766?w=1200&q=80",
    align: "right",
    specs: ["50+ templates", "Real-time AI", "Cross-platform"]
  },
  {
    eyebrow: "AI Creative Engine",
    title: "Intelligence that amplifies human creativity.",
    desc: "Our AI systems don't replace creative judgment — they accelerate it. Intelligent visual generation, cinematic prompt systems, AI-assisted creative workflows.",
    image: "https://images.unsplash.com/photo-1677442136019-21780ecad995?w=1200&q=80",
    align: "left",
    specs: ["Generative Models", "Context Aware", "Auto-optimization"]
  },
  {
    eyebrow: "Immersive Motion",
    title: "Motion that feels like memory.",
    desc: "Cinematic animations, fluid interactions, motion storytelling, immersive transitions. Every movement has intention, every transition has emotion.",
    image: "https://images.unsplash.com/photo-1518770660439-4636190af475?w=1200&q=80",
    align: "right",
    specs: ["60fps Physics", "Spring Animations", "Scroll Driven"]
  }
];

export function Features() {
  return (
    <div className="w-full bg-white">
      {features.map((feature, i) => (
        <section 
          key={i} 
          className="py-32 md:py-40 px-6 min-h-screen flex items-center border-t border-gray-100"
        >
          <div className="max-w-7xl mx-auto w-full grid grid-cols-1 md:grid-cols-2 gap-16 md:gap-24 items-center">
            
            <div className={`flex flex-col ${feature.align === 'left' ? 'md:order-last' : ''}`}>
              <AppleReveal className="flex flex-col items-start">
                <motion.span variants={appleRevealItem} className="text-[#FF5A4F] text-sm font-semibold tracking-widest uppercase block mb-6">
                  {feature.eyebrow}
                </motion.span>
                <motion.h3 variants={appleRevealItem} className="text-4xl md:text-5xl font-semibold text-[#111827] tracking-tight leading-tight mb-6">
                  {feature.title}
                </motion.h3>
                <motion.p variants={appleRevealItem} className="text-lg text-[#6B7280] leading-relaxed mb-8">
                  {feature.desc}
                </motion.p>
                <motion.a variants={appleRevealItem} href="#" className="inline-flex items-center gap-2 text-[#FF5A4F] font-semibold hover:opacity-80 transition-opacity mb-12">
                  Learn more <ArrowRight size={18} />
                </motion.a>

                <motion.div variants={appleRevealItem} className="flex items-center divide-x divide-gray-200 w-full">
                  {feature.specs.map((spec, sIdx) => (
                    <div key={sIdx} className={`px-4 text-xs font-medium text-gray-500 uppercase tracking-wide ${sIdx === 0 ? 'pl-0' : ''}`}>
                      {spec}
                    </div>
                  ))}
                </motion.div>
              </AppleReveal>
            </div>

            <div className={`rounded-[2rem] overflow-hidden h-[400px] md:h-[520px] shadow-2xl relative ${feature.align === 'left' ? 'md:order-first' : ''}`}>
              <ScaleOnScroll className="w-full h-full">
                <img 
                  src={feature.image} 
                  alt={feature.title} 
                  className="object-cover w-full h-full"
                />
              </ScaleOnScroll>
            </div>

          </div>
        </section>
      ))}
    </div>
  );
}