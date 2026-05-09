import { useRef, useState } from 'react';
import { motion, useScroll, useMotionValueEvent, AnimatePresence } from 'framer-motion';

const features = [
  {
    index: 0,
    eyebrow: 'AI Workspace',
    title: 'Your workspace organizes itself around you.',
    desc: 'Inkaa Space learns how you think, what you create, and how you work — then arranges your entire digital environment to match. No folders. No friction. Just flow.',
    specs: ['Context-aware AI', 'Zero configuration', 'Adapts in real time'],
  },
  {
    index: 1,
    eyebrow: 'Real-time Intelligence',
    title: 'Intelligence that sees the whole picture.',
    desc: 'Every action, every file, every connection feeds Inkaa Core — the AI layer that understands relationships across your entire creative ecosystem. Instantly.',
    specs: ['Cross-product sync', 'Semantic search', 'Predictive suggestions'],
  },
  {
    index: 2,
    eyebrow: 'Cinematic Motion',
    title: 'Every interaction feels inevitable.',
    desc: "Fluid animations, spring physics, and micro-interactions tuned to feel like the product was always supposed to move this way. Because it was.",
    specs: ['60 fps physics', 'Gesture-native', 'Scroll storytelling'],
  },
  {
    index: 3,
    eyebrow: 'Cross-platform',
    title: 'One mind. Every screen.',
    desc: 'Your full creative context follows you from desktop to tablet to phone — with zero loss of state, zero re-setup. Your world, continuous.',
    specs: ['iOS · Android · Web', 'Instant handoff', 'Offline-capable'],
  },
];

/* ─── Per-feature JSX mock UIs ─────────────────────────────────────────── */

function MockWorkspace() {
  return (
    <div className="w-full h-full flex gap-3 p-5">
      {/* Sidebar */}
      <div className="w-36 flex-shrink-0 flex flex-col gap-2">
        {['Projects', 'Assets', 'Journal', 'Mind Map', 'Archive'].map((label, i) => (
          <div
            key={label}
            className={`h-8 rounded-lg px-3 flex items-center gap-2 ${i === 0 ? 'bg-[#FF5A4F]/20' : 'bg-white/4'}`}
          >
            <div className={`w-2 h-2 rounded-full ${i === 0 ? 'bg-[#FF5A4F]' : 'bg-white/20'}`} />
            <div className={`flex-1 h-1.5 rounded-full ${i === 0 ? 'bg-white/50' : 'bg-white/15'}`} />
          </div>
        ))}
      </div>
      {/* Main */}
      <div className="flex-1 flex flex-col gap-3">
        <div className="flex gap-3">
          {['72%', '89%', '54%'].map((pct, i) => (
            <div key={i} className="flex-1 bg-white/5 rounded-xl p-3 border border-white/6">
              <div className="w-5 h-5 rounded-md bg-[#FF5A4F]/30 mb-2" />
              <div className="w-full h-1 bg-white/10 rounded-full overflow-hidden">
                <motion.div
                  initial={{ width: 0 }}
                  animate={{ width: pct }}
                  transition={{ duration: 1.2, delay: i * 0.15, ease: [0.16, 1, 0.3, 1] }}
                  className="h-full bg-[#FF5A4F]/70 rounded-full"
                />
              </div>
            </div>
          ))}
        </div>
        <div className="flex-1 bg-white/4 rounded-xl border border-white/6 p-4 grid grid-cols-2 gap-3">
          {[...Array(4)].map((_, i) => (
            <div key={i} className="bg-white/4 rounded-lg p-3 border border-white/5">
              <div className="w-4 h-4 rounded bg-white/15 mb-2" />
              <div className="w-3/4 h-1.5 bg-white/20 rounded-full mb-1.5" />
              <div className="w-1/2 h-1.5 bg-white/10 rounded-full" />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function MockIntelligence() {
  return (
    <div className="w-full h-full p-5 flex flex-col gap-3">
      {/* Graph */}
      <div className="flex-1 bg-white/4 rounded-xl border border-white/6 p-4 relative overflow-hidden">
        <div className="absolute inset-0 flex items-end justify-around px-4 pb-4 gap-1">
          {[40, 65, 50, 80, 60, 90, 70, 95, 75, 88].map((h, i) => (
            <motion.div
              key={i}
              initial={{ height: 0 }}
              animate={{ height: `${h}%` }}
              transition={{ duration: 0.8, delay: i * 0.06, ease: [0.16, 1, 0.3, 1] }}
              className="flex-1 rounded-t-sm bg-gradient-to-t from-[#8B5CF6]/60 to-[#FF5A4F]/40"
            />
          ))}
        </div>
        <div className="relative z-10 flex items-center gap-2 mb-2">
          <div className="w-2 h-2 rounded-full bg-[#8B5CF6] animate-pulse" />
          <span className="text-[10px] font-medium text-white/50 tracking-wide uppercase">Processing — 89% optimized</span>
        </div>
      </div>
      {/* Connection nodes */}
      <div className="bg-white/4 rounded-xl border border-white/6 p-4 flex items-center justify-around">
        {['Space', 'Core', 'Mind', 'Care'].map((label, i) => (
          <div key={label} className="flex flex-col items-center gap-2">
            <motion.div
              animate={{ scale: [1, 1.15, 1], opacity: [0.6, 1, 0.6] }}
              transition={{ duration: 2, delay: i * 0.4, repeat: Infinity }}
              className="w-10 h-10 rounded-full border border-[#8B5CF6]/40 bg-[#8B5CF6]/10 flex items-center justify-center"
            >
              <div className="w-3 h-3 rounded-full bg-[#8B5CF6]/70" />
            </motion.div>
            <span className="text-[9px] text-white/40 font-medium">{label}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

function MockMotion() {
  return (
    <div className="w-full h-full p-5 flex flex-col gap-3">
      <div className="flex-1 bg-white/4 rounded-xl border border-white/6 p-5 flex items-center justify-center relative overflow-hidden">
        {/* Ripple rings */}
        {[1, 2, 3].map((ring) => (
          <motion.div
            key={ring}
            animate={{ scale: [1, 2.5], opacity: [0.4, 0] }}
            transition={{ duration: 2, delay: ring * 0.5, repeat: Infinity, ease: 'easeOut' }}
            className="absolute w-16 h-16 rounded-full border border-[#FF5A4F]/30"
          />
        ))}
        <motion.div
          animate={{ y: [0, -8, 0] }}
          transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
          className="w-16 h-16 rounded-2xl bg-gradient-to-br from-[#FF5A4F]/80 to-[#FF8A7A]/50 shadow-[0_0_40px_rgba(255,90,79,0.4)] z-10"
        />
      </div>
      <div className="grid grid-cols-3 gap-3">
        {['Spring', 'Ease', 'Linear'].map((type, i) => (
          <div key={type} className="bg-white/4 rounded-xl border border-white/6 p-3">
            <div className="text-[9px] text-white/40 font-medium uppercase tracking-wide mb-2">{type}</div>
            <motion.div
              animate={{ x: [0, 32, 0] }}
              transition={{ duration: 1.5 + i * 0.5, repeat: Infinity, ease: i === 0 ? [0.16, 1, 0.3, 1] : i === 1 ? 'easeInOut' : 'linear' }}
              className="w-4 h-4 rounded-full bg-[#FF5A4F]/70"
            />
          </div>
        ))}
      </div>
    </div>
  );
}

function MockCrossPlatform() {
  return (
    <div className="w-full h-full p-5 flex flex-col gap-3">
      {/* Device row */}
      <div className="flex gap-3 flex-1">
        {/* Desktop */}
        <div className="flex-[2] bg-white/5 rounded-xl border border-white/8 overflow-hidden flex flex-col">
          <div className="h-5 bg-white/4 border-b border-white/5 flex items-center px-2 gap-1">
            {[...Array(3)].map((_, i) => <div key={i} className="w-1.5 h-1.5 rounded-full bg-white/15" />)}
          </div>
          <div className="flex-1 p-2 grid grid-cols-2 gap-2">
            {[...Array(4)].map((_, i) => (
              <div key={i} className="bg-white/4 rounded-lg border border-white/5" />
            ))}
          </div>
        </div>
        {/* Phone */}
        <div className="flex-1 bg-white/5 rounded-xl border border-white/8 overflow-hidden flex flex-col">
          <div className="h-4 bg-white/4 border-b border-white/5 flex items-center justify-center">
            <div className="w-6 h-1 rounded-full bg-white/20" />
          </div>
          <div className="flex-1 p-2 flex flex-col gap-2">
            {[...Array(4)].map((_, i) => (
              <div key={i} className={`h-7 rounded-lg border border-white/5 ${i === 1 ? 'bg-[#10B981]/10' : 'bg-white/4'}`} />
            ))}
          </div>
        </div>
      </div>
      {/* Sync indicator */}
      <div className="bg-white/4 rounded-xl border border-white/6 p-3 flex items-center gap-3">
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ duration: 2, repeat: Infinity, ease: 'linear' }}
          className="w-6 h-6 rounded-full border-2 border-[#10B981]/60 border-t-[#10B981] flex-shrink-0"
        />
        <div className="flex-1">
          <div className="w-2/3 h-1.5 bg-white/25 rounded-full mb-1.5" />
          <div className="w-1/2 h-1.5 bg-white/10 rounded-full" />
        </div>
        <span className="text-[10px] font-semibold text-[#10B981]">Synced</span>
      </div>
    </div>
  );
}

const VISUALS = [MockWorkspace, MockIntelligence, MockMotion, MockCrossPlatform];

/* ─── Main component ────────────────────────────────────────────────────── */

export function StickyFeatureReveal() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end end'],
  });

  useMotionValueEvent(scrollYProgress, 'change', (v) => {
    const idx = Math.min(Math.floor(v * features.length), features.length - 1);
    setActiveIndex(idx);
  });

  const ActiveVisual = VISUALS[activeIndex];

  return (
    <section
      ref={sectionRef}
      className="relative bg-[#080808]"
      style={{ height: `${features.length * 100}vh` }}
    >
      <div className="sticky top-0 h-screen overflow-hidden flex flex-col">
        {/* Section label */}
        <div className="flex-shrink-0 pt-20 pb-12 text-center px-6">
          <span className="text-[11px] font-semibold text-[#FF5A4F] tracking-[0.2em] uppercase">
            Inkaa Space
          </span>
          <h2 className="text-3xl md:text-4xl font-semibold text-white tracking-tight mt-3">
            Built different. In every way.
          </h2>
        </div>

        {/* Two-column layout */}
        <div className="flex-1 flex items-stretch max-w-7xl mx-auto w-full px-6 md:px-12 gap-16 pb-16 overflow-hidden">

          {/* LEFT — feature list */}
          <div className="w-full md:w-[420px] flex-shrink-0 flex flex-col justify-center gap-2">
            {features.map((feature, i) => {
              const isActive = i === activeIndex;
              return (
                <motion.div
                  key={i}
                  animate={{
                    opacity: isActive ? 1 : 0.28,
                    x: isActive ? 0 : -8,
                  }}
                  transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
                  className={`rounded-2xl px-6 py-5 border transition-colors duration-300 ${
                    isActive
                      ? 'bg-white/6 border-white/10'
                      : 'bg-transparent border-transparent'
                  }`}
                >
                  <span className="text-[11px] font-semibold tracking-[0.18em] uppercase text-[#FF5A4F] mb-2 block">
                    {feature.eyebrow}
                  </span>
                  <h3 className="text-xl md:text-2xl font-semibold text-white leading-snug tracking-tight mb-3">
                    {feature.title}
                  </h3>
                  <motion.div
                    animate={{ height: isActive ? 'auto' : 0, opacity: isActive ? 1 : 0 }}
                    transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
                    className="overflow-hidden"
                  >
                    <p className="text-white/50 text-[15px] leading-relaxed mb-4">
                      {feature.desc}
                    </p>
                    <div className="flex gap-3 flex-wrap">
                      {feature.specs.map((spec) => (
                        <span
                          key={spec}
                          className="text-[11px] font-medium text-white/40 bg-white/6 border border-white/8 rounded-full px-3 py-1"
                        >
                          {spec}
                        </span>
                      ))}
                    </div>
                  </motion.div>
                </motion.div>
              );
            })}

            {/* Progress dots */}
            <div className="flex items-center gap-2.5 px-6 mt-4">
              {features.map((_, i) => (
                <motion.div
                  key={i}
                  animate={{
                    width: i === activeIndex ? 24 : 6,
                    opacity: i === activeIndex ? 1 : 0.3,
                    backgroundColor: i === activeIndex ? '#FF5A4F' : '#ffffff',
                  }}
                  transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
                  className="h-1.5 rounded-full"
                />
              ))}
            </div>
          </div>

          {/* RIGHT — sticky product visual */}
          <div className="hidden md:flex flex-1 items-center justify-center">
            <div className="w-full max-w-[580px] aspect-[4/3] rounded-[2rem] bg-[#0f0f0f] border border-white/8 overflow-hidden shadow-[0_40px_120px_rgba(0,0,0,0.8),0_0_0_1px_rgba(255,255,255,0.04)] relative">
              {/* Window chrome */}
              <div className="h-9 bg-white/3 border-b border-white/6 flex items-center px-4 gap-2 flex-shrink-0">
                <div className="w-2.5 h-2.5 rounded-full bg-white/15" />
                <div className="w-2.5 h-2.5 rounded-full bg-white/10" />
                <div className="w-2.5 h-2.5 rounded-full bg-white/8" />
                <div className="flex-1 mx-6 h-5 bg-white/4 rounded-md" />
              </div>

              {/* Visual content — crossfades on index change */}
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeIndex}
                  initial={{ opacity: 0, scale: 0.97, y: 10 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 1.02, y: -8 }}
                  transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
                  className="w-full"
                  style={{ height: 'calc(100% - 36px)' }}
                >
                  <ActiveVisual />
                </motion.div>
              </AnimatePresence>

              {/* Ambient glow matching feature */}
              <AnimatePresence>
                <motion.div
                  key={`glow-${activeIndex}`}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.6 }}
                  className="absolute bottom-0 inset-x-0 h-1/2 pointer-events-none"
                  style={{
                    background: `radial-gradient(ellipse at center bottom, ${
                      ['rgba(255,90,79,0.08)', 'rgba(139,92,246,0.08)', 'rgba(255,90,79,0.08)', 'rgba(16,185,129,0.08)'][activeIndex]
                    } 0%, transparent 70%)`,
                  }}
                />
              </AnimatePresence>
            </div>
          </div>
        </div>

        {/* Scroll hint — fades out as you progress */}
        <motion.div
          animate={{ opacity: activeIndex === 0 ? 1 : 0 }}
          transition={{ duration: 0.3 }}
          className="absolute bottom-8 right-12 hidden md:flex items-center gap-2 text-white/25 text-xs font-medium tracking-wide"
        >
          <span>Scroll to explore</span>
          <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
            <path d="M8 3v10M8 13l-3-3M8 13l3-3" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </motion.div>
      </div>
    </section>
  );
}
