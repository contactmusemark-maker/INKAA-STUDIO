import { motion } from 'framer-motion';
import { FadeUp } from '@/components/animations';

export function About() {
  return (
    <section className="py-32 px-4 w-full flex justify-center bg-black relative">
      <div className="bg-noise"></div>
      <FadeUp className="bg-[#101010] border border-white/5 rounded-[2rem] max-w-6xl w-full p-12 md:p-24 relative z-10 overflow-hidden">
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-primary/10 rounded-full blur-[100px] pointer-events-none"></div>
        
        <div className="flex flex-col gap-12 items-center text-center">
          <span className="text-primary text-sm font-bold tracking-widest uppercase rounded-full border border-primary/20 px-4 py-1.5 bg-primary/5">
            Creative Intelligence
          </span>
          
          <h2 className="text-4xl md:text-6xl lg:text-7xl font-bold leading-tight max-w-4xl">
            We build <span className="font-serif italic text-primary/90 font-normal">emotionally intelligent</span> digital experiences.
          </h2>
          
          <p className="text-xl md:text-2xl text-foreground/60 max-w-3xl leading-relaxed">
            Inkaa Studio exists at the intersection of cinematic art and artificial intelligence. We design visual systems and interactive worlds that leave a lasting emotional imprint, transforming how visionaries tell their stories to the world.
          </p>
        </div>
      </FadeUp>
    </section>
  );
}
