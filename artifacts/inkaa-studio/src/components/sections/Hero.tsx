import { motion, useScroll, useTransform } from 'framer-motion';
import { ChevronRight, ChevronDown, Play } from 'lucide-react';
import { useRef } from 'react';

function smoothScrollTo(id: string) {
  const el = document.querySelector(id);
  if (el) el.scrollIntoView({ behavior: 'smooth' });
}

export function Hero() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start start', 'end start'],
  });

  const bgScale = useTransform(scrollYProgress, [0, 1], [1, 1.1]);
  const textY = useTransform(scrollYProgress, [0, 1], [0, 90]);
  const opacity = useTransform(scrollYProgress, [0, 0.5], [1, 0]);

  return (
    <section
      ref={ref}
      className="h-screen w-full relative overflow-hidden bg-[#080808]"
    >
      {/* ── Background image ──────────────────────────── */}
      <motion.div
        style={{ scale: bgScale, willChange: 'transform' }}
        className="absolute inset-0 z-0"
      >
        <img
          src="/hero-cinematic.jpg"
          alt="Inkaa Hero"
          className="absolute inset-0 w-full h-full object-cover"
        />
        {/* Layered dark overlays for legibility */}
        <div className="absolute inset-0 bg-gradient-to-t from-[#080808] via-[#080808]/55 to-[#080808]/20" />
        <div className="absolute inset-0 bg-gradient-to-r from-[#080808]/40 via-transparent to-[#080808]/40" />
      </motion.div>

      {/* ── Hero text block ───────────────────────────── */}
      <motion.div
        style={{ y: textY, opacity, willChange: 'transform' }}
        className="absolute inset-x-0 bottom-[16%] z-20 flex flex-col items-center text-center px-6"
      >
        <motion.span
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
          className="text-[11px] font-medium text-white/40 tracking-[0.22em] uppercase mb-6 block"
        >
          Inkaa Studio&nbsp;&nbsp;·&nbsp;&nbsp;Creative Intelligence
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
          className="flex items-center gap-8"
        >
          <motion.button
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.97 }}
            onClick={() => smoothScrollTo('#ecosystem')}
            className="bg-white text-[#111827] rounded-full px-7 py-3.5 text-[14px] font-semibold flex items-center gap-2 hover:bg-white/90 transition-colors"
          >
            Explore Ecosystem <ChevronRight size={15} />
          </motion.button>

          <motion.button
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.97 }}
            onClick={() => smoothScrollTo('#work')}
            className="text-white/60 hover:text-white text-[14px] font-medium transition-colors flex items-center gap-2"
          >
            <span className="w-8 h-8 rounded-full bg-white/10 border border-white/20 flex items-center justify-center">
              <Play size={12} fill="white" />
            </span>
            View Our Work
          </motion.button>
        </motion.div>
      </motion.div>

      {/* ── Scroll cue ────────────────────────────────── */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1, delay: 1.2 }}
        className="absolute bottom-7 left-1/2 -translate-x-1/2 text-white/25 z-30 pointer-events-none"
        style={{ animation: 'heroBounce 2s ease-in-out infinite' }}
      >
        <ChevronDown size={18} />
      </motion.div>
    </section>
  );
}
