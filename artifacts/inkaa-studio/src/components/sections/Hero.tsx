import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { WordsPullUp } from '@/components/animations';

export function Hero() {
  return (
    <section className="relative h-screen w-full p-4">
      <div className="w-full h-full rounded-[2rem] overflow-hidden relative cinematic-gradient-bg">
        <div className="noise-overlay"></div>
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent"></div>
        
        <div className="absolute bottom-0 left-0 w-full p-8 md:p-16 flex flex-col md:flex-row justify-between items-end gap-8 z-20">
          <div className="max-w-4xl relative">
            <motion.h1 
              initial={{ opacity: 0, y: 50 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1, delay: 0.2 }}
              className="text-[18vw] md:text-[14vw] font-extrabold tracking-[-0.08em] leading-[0.82] text-[#FFF3F2] m-0 p-0 flex"
            >
              Inka<span className="relative">a<motion.span 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 1, delay: 1 }}
                className="absolute top-0 -right-8 text-2xl md:text-4xl text-primary font-normal"
              >®</motion.span></span>
            </motion.h1>
          </div>
          
          <div className="flex flex-col gap-6 max-w-sm mb-4 md:mb-8">
            <motion.p 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 1, delay: 0.6 }}
              className="text-foreground/70 text-lg"
            >
              A futuristic global creative collective and digital studio — where AI visuals, cinematic filmmaking, and emotional experiences converge.
            </motion.p>
            
            <motion.button 
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5, delay: 0.8 }}
              className="group flex items-center justify-between bg-gradient-to-r from-primary to-[#FF8A7A] rounded-full p-2 pr-6 hover:shadow-[0_0_30px_rgba(255,90,79,0.4)] transition-all w-fit"
            >
              <div className="bg-black text-white rounded-full p-3 group-hover:scale-105 transition-transform">
                <ArrowRight size={20} />
              </div>
              <span className="ml-4 font-bold text-black group-hover:px-2 transition-all">Enter Studio</span>
            </motion.button>
          </div>
        </div>
      </div>
    </section>
  );
}
