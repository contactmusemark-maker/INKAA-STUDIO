import { FadeUp } from '@/components/animations';
import { motion, useScroll, useTransform } from 'framer-motion';
import { useRef } from 'react';

export function CTA() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  
  const y1 = useTransform(scrollYProgress, [0, 1], [100, -100]);
  const y2 = useTransform(scrollYProgress, [0, 1], [-100, 100]);
  const y3 = useTransform(scrollYProgress, [0, 1], [50, -50]);

  return (
    <section ref={ref} className="min-h-screen bg-[#111827] flex items-center justify-center text-center px-6 relative overflow-hidden bg-noise">
      
      {/* Floating Orbs */}
      <motion.div style={{ y: y1, willChange: 'transform' }} className="absolute top-1/4 left-1/4 w-[400px] h-[400px] bg-[#FF5A4F]/20 blur-[120px] rounded-full pointer-events-none" />
      <motion.div style={{ y: y2, willChange: 'transform' }} className="absolute bottom-1/4 right-1/4 w-[300px] h-[300px] bg-[#FF8A7A]/20 blur-[120px] rounded-full pointer-events-none" />
      <motion.div style={{ y: y3, willChange: 'transform' }} className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-[#FF5A4F]/10 blur-[150px] rounded-full pointer-events-none" />

      <div className="relative z-10 flex flex-col items-center gap-8 max-w-4xl">
        <FadeUp delay={0}>
          <span className="text-[#FF5A4F] text-sm uppercase tracking-widest font-semibold block">
            Ready?
          </span>
        </FadeUp>

        <FadeUp delay={0.1}>
          <h2 className="text-5xl md:text-7xl font-normal tracking-tight text-white leading-[1.1]">
            Let's build the <span className="font-serif italic text-[#FF8A7A]">future</span> of digital storytelling.
          </h2>
        </FadeUp>

        <FadeUp delay={0.2} className="flex flex-col sm:flex-row gap-4 mt-4">
          <motion.button whileHover={{ scale: 1.02 }} className="bg-gradient-to-r from-[#FF5A4F] to-[#FF8A7A] text-white rounded-full px-10 py-4 text-lg font-medium shadow-[0_8px_30px_rgb(255,90,79,0.3)] transition-transform flex items-center justify-center">
            Start a Project
          </motion.button>
          <motion.button whileHover={{ scale: 1.02 }} className="border border-white/20 text-white/80 rounded-full px-10 py-4 text-lg font-medium hover:border-white/40 hover:text-white transition-all flex items-center justify-center">
            View Our Work
          </motion.button>
        </FadeUp>

        <FadeUp delay={0.3}>
          <div className="mt-8 flex gap-12 justify-center items-center text-white/40 text-sm font-medium tracking-wide">
            <span>50+ Projects</span>
            <span className="w-1 h-1 rounded-full bg-white/20" />
            <span>20+ Clients</span>
            <span className="w-1 h-1 rounded-full bg-white/20" />
            <span>4 AI Products</span>
          </div>
        </FadeUp>
      </div>

    </section>
  );
}