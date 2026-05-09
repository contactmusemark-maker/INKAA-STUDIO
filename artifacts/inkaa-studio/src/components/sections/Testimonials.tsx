import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FadeUp } from '@/components/animations';
import { ChevronLeft, ChevronRight } from 'lucide-react';

const testimonials = [
  {
    quote: "Inkaa Studio transformed our vision into a cinematic reality. Their approach to AI integration is unlike anything I have seen.",
    author: "Elena R.",
    role: "Creative Director, Aurora"
  },
  {
    quote: "Working with Inkaa feels like stepping into the future. Every interaction is intentional, emotional, and deeply considered.",
    author: "Marcus T.",
    role: "Founder, Vertex Labs"
  },
  {
    quote: "They don't just make beautiful things. They make things that feel inevitable — like they couldn't have been any other way.",
    author: "Priya K.",
    role: "Head of Design, NOVA"
  }
];

export function Testimonials() {
  const [index, setIndex] = useState(0);

  const next = () => setIndex((i) => Math.min(i + 1, testimonials.length - 1));
  const prev = () => setIndex((i) => Math.max(i - 1, 0));

  return (
    <section className="bg-white py-40 px-6">
      <div className="max-w-4xl mx-auto text-center">
        
        <FadeUp>
          <span className="text-[#FF5A4F] text-[100px] font-serif leading-none -mb-4 block">"</span>
          
          <div className="min-h-[200px] flex flex-col justify-center">
            <AnimatePresence mode="wait">
              <motion.blockquote
                key={index}
                initial={{ opacity: 0, x: 40 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -40 }}
                transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
                className="text-3xl md:text-4xl font-normal text-[#111827] italic leading-relaxed font-serif mb-12"
              >
                {testimonials[index].quote}
              </motion.blockquote>
            </AnimatePresence>
          </div>

          <AnimatePresence mode="wait">
            <motion.div 
              key={`author-${index}`}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.3 }}
              className="flex items-center justify-center gap-4"
            >
              <div className="w-12 h-12 rounded-full bg-gray-100 overflow-hidden">
                <img 
                  src={`https://api.dicebear.com/7.x/notionists/svg?seed=${testimonials[index].author}&backgroundColor=f3f4f6`} 
                  alt={testimonials[index].author}
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="text-left">
                <div className="font-semibold text-[#111827]">{testimonials[index].author}</div>
                <div className="text-sm text-[#6B7280]">{testimonials[index].role}</div>
              </div>
            </motion.div>
          </AnimatePresence>

          <div className="mt-16 flex items-center justify-center gap-6">
            <button 
              onClick={prev} 
              disabled={index === 0}
              className="w-10 h-10 rounded-full border border-gray-200 flex items-center justify-center text-gray-500 hover:text-black hover:border-gray-400 disabled:opacity-30 disabled:cursor-not-allowed transition-all"
            >
              <ChevronLeft size={20} />
            </button>
            
            <div className="flex items-center gap-2">
              {testimonials.map((_, i) => (
                <button
                  key={i}
                  onClick={() => setIndex(i)}
                  className={`h-2 rounded-full transition-all duration-300 ${
                    i === index ? 'w-6 bg-[#FF5A4F]' : 'w-2 bg-gray-200 hover:bg-gray-300'
                  }`}
                  aria-label={`Go to slide ${i + 1}`}
                />
              ))}
            </div>

            <button 
              onClick={next}
              disabled={index === testimonials.length - 1}
              className="w-10 h-10 rounded-full border border-gray-200 flex items-center justify-center text-gray-500 hover:text-black hover:border-gray-400 disabled:opacity-30 disabled:cursor-not-allowed transition-all"
            >
              <ChevronRight size={20} />
            </button>
          </div>
        </FadeUp>

      </div>
    </section>
  );
}
