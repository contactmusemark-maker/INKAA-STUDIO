import { motion, useScroll, useTransform } from 'framer-motion';
import { ChevronRight, ChevronDown } from 'lucide-react';
import { useRef } from 'react';

export function Hero() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"]
  });

  const bgY = useTransform(scrollYProgress, [0, 1], [0, 200]);
  const textY = useTransform(scrollYProgress, [0, 1], [0, 80]);
  const windowY = useTransform(scrollYProgress, [0, 1], [0, 120]);
  const opacity = useTransform(scrollYProgress, [0, 0.5], [1, 0]);

  return (
    <section
      ref={ref}
      className="h-screen w-full relative overflow-hidden bg-[#080808]"
    >
      {/* Background layer */}
      <motion.div
        style={{ y: bgY, willChange: 'transform' }}
        className="absolute inset-0 z-0 pointer-events-none"
      >
        {/* Subtle grid */}
        <div
          className="absolute inset-0 opacity-[0.04]"
          style={{
            backgroundImage: 'linear-gradient(rgba(255,255,255,0.5) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.5) 1px, transparent 1px)',
            backgroundSize: '60px 60px'
          }}
        />
        {/* Top coral glow */}
        <div className="absolute top-[-10%] left-1/2 -translate-x-1/2 w-[900px] h-[600px] bg-[#FF5A4F]/10 blur-[160px] rounded-full" />
        {/* Bottom vignette */}
        <div className="absolute bottom-0 inset-x-0 h-1/2 bg-gradient-to-t from-[#080808] to-transparent" />
        {/* Floating particles */}
        {[...Array(24)].map((_, i) => (
          <div
            key={i}
            className="absolute rounded-full bg-white/5 pointer-events-none"
            style={{
              width: `${2 + Math.random() * 3}px`,
              height: `${2 + Math.random() * 3}px`,
              top: `${Math.random() * 100}%`,
              left: `${Math.random() * 100}%`,
              animation: `floatParticle ${6 + Math.random() * 6}s ease-in-out infinite`,
              animationDelay: `${Math.random() * 4}s`
            }}
          />
        ))}
      </motion.div>

      {/* Text block — top third */}
      <motion.div
        style={{ y: textY, opacity, willChange: 'transform' }}
        className="absolute top-0 inset-x-0 z-20 flex flex-col items-center text-center pt-[14vh] px-6"
      >
        <motion.span
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
          className="text-[11px] font-medium text-white/40 tracking-[0.22em] uppercase mb-6 block"
        >
          Inkaa Studio&nbsp;&nbsp;•&nbsp;&nbsp;Creative Intelligence
        </motion.span>

        <motion.h1
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
          className="font-semibold tracking-[-0.03em] leading-[1.0] text-white mb-5"
          style={{ fontSize: 'clamp(44px, 6.5vw, 100px)' }}
        >
          Designing Intelligent<br />Digital Experiences.
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.32, ease: [0.16, 1, 0.3, 1] }}
          className="text-white/45 leading-relaxed max-w-md mx-auto mb-8"
          style={{ fontSize: 'clamp(15px, 1.4vw, 19px)' }}
        >
          AI-native products. Cinematic interfaces.<br />Emotionally intelligent systems.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.44, ease: [0.16, 1, 0.3, 1] }}
          className="flex items-center gap-10"
        >
          <a
            href="#"
            className="text-[#FF5A4F] text-[15px] font-medium hover:opacity-70 transition-opacity flex items-center gap-1"
          >
            Explore Ecosystem <ChevronRight size={15} />
          </a>
          <a
            href="#"
            className="text-white/55 text-[15px] font-medium hover:text-white/85 transition-colors"
          >
            Watch Demo
          </a>
        </motion.div>
      </motion.div>

      {/* Product window — lower two-thirds, slightly cut at bottom */}
      <motion.div
        style={{ y: windowY, willChange: 'transform' }}
        initial={{ opacity: 0, y: 60 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1.1, delay: 0.55, ease: [0.16, 1, 0.3, 1] }}
        className="absolute bottom-[-8%] inset-x-0 z-10 flex justify-center px-6 pointer-events-none"
      >
        <div
          className="w-[860px] max-w-[92vw] aspect-[16/9] rounded-[1.75rem] bg-black/50 backdrop-blur-2xl border border-white/8 overflow-hidden shadow-[0_60px_180px_rgba(0,0,0,0.9),0_0_0_1px_rgba(255,255,255,0.04)]"
          style={{ animation: 'appFloat 7s ease-in-out infinite' }}
        >
          {/* Window chrome */}
          <div className="h-9 bg-white/4 border-b border-white/6 flex items-center px-4 gap-2 flex-shrink-0">
            <div className="w-2.5 h-2.5 rounded-full bg-[#FF5A4F]/70" />
            <div className="w-2.5 h-2.5 rounded-full bg-[#F59E0B]/50" />
            <div className="w-2.5 h-2.5 rounded-full bg-[#10B981]/50" />
            <div className="flex-1 mx-6 h-5 bg-white/5 rounded-md" />
          </div>

          {/* Content */}
          <div className="flex h-[calc(100%-36px)]">
            {/* Sidebar */}
            <div className="w-44 bg-white/3 border-r border-white/5 p-3 hidden md:flex flex-col gap-1.5 flex-shrink-0">
              {[...Array(6)].map((_, i) => (
                <div
                  key={i}
                  className={`h-7 rounded-lg flex items-center gap-2 px-2.5 ${i === 1 ? 'bg-white/10' : ''}`}
                >
                  <div className={`w-3 h-3 rounded ${i === 1 ? 'bg-[#FF5A4F]/80' : 'bg-white/15'}`} />
                  <div className={`h-1.5 rounded-full flex-1 ${i === 1 ? 'bg-white/40' : 'bg-white/10'}`} />
                </div>
              ))}
            </div>

            {/* Main area */}
            <div className="flex-1 p-5 grid grid-cols-3 gap-4 content-start overflow-hidden">
              {/* Coral glow card */}
              <div className="col-span-2 bg-white/6 rounded-2xl p-4 border border-white/8 shadow-[0_0_40px_rgba(255,90,79,0.18)] relative overflow-hidden">
                <div className="absolute top-0 right-0 w-32 h-32 bg-[#FF5A4F]/10 blur-3xl rounded-full" />
                <div className="flex items-start gap-3 mb-3">
                  <div className="w-8 h-8 rounded-xl bg-[#FF5A4F]/20 flex-shrink-0" />
                  <div className="flex-1 space-y-1.5 pt-0.5">
                    <div className="w-3/4 h-2 bg-white/25 rounded-full" />
                    <div className="w-1/2 h-1.5 bg-white/12 rounded-full" />
                  </div>
                </div>
                <div className="w-full h-1.5 bg-white/8 rounded-full overflow-hidden">
                  <div className="w-[72%] h-full bg-gradient-to-r from-[#FF5A4F] to-[#FF8A7A] rounded-full" />
                </div>
                <div className="mt-3 flex gap-2">
                  {[...Array(4)].map((_, i) => (
                    <div key={i} className="h-12 flex-1 bg-white/5 rounded-lg border border-white/5" />
                  ))}
                </div>
              </div>

              {/* Side card */}
              <div className="bg-white/5 rounded-2xl p-4 border border-white/7 flex flex-col gap-3">
                <div className="w-7 h-7 rounded-xl bg-[#8B5CF6]/25" />
                <div className="space-y-1.5">
                  <div className="w-full h-2 bg-white/20 rounded-full" />
                  <div className="w-3/4 h-1.5 bg-white/10 rounded-full" />
                </div>
                <div className="mt-auto space-y-2">
                  {[80, 55, 90].map((w, i) => (
                    <div key={i} className="h-1 bg-white/8 rounded-full overflow-hidden">
                      <div className="h-full bg-[#8B5CF6]/60 rounded-full" style={{ width: `${w}%` }} />
                    </div>
                  ))}
                </div>
              </div>

              {/* Bottom row */}
              {[...Array(3)].map((_, i) => (
                <div key={i} className="bg-white/4 rounded-xl p-3 border border-white/6">
                  <div className="w-5 h-5 rounded-lg bg-white/12 mb-2" />
                  <div className="w-full h-1.5 bg-white/15 rounded-full mb-1.5" />
                  <div className="w-2/3 h-1.5 bg-white/8 rounded-full" />
                </div>
              ))}
            </div>
          </div>

          {/* Floating pill */}
          <div className="absolute top-12 right-8 bg-black/60 backdrop-blur-xl border border-white/10 rounded-full px-4 py-2 flex items-center gap-2 shadow-xl">
            <span className="w-1.5 h-1.5 rounded-full bg-[#FF5A4F] animate-pulse" />
            <span className="text-[10px] font-medium text-white/75 tracking-wide">12 AI models active</span>
          </div>
        </div>
      </motion.div>

      {/* Scroll cue */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1, delay: 1 }}
        className="absolute bottom-7 left-1/2 -translate-x-1/2 text-white/25 z-30 pointer-events-none"
        style={{ animation: 'heroBounce 2s ease-in-out infinite' }}
      >
        <ChevronDown size={18} />
      </motion.div>
    </section>
  );
}
