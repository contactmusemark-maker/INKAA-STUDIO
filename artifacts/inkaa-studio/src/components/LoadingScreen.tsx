import { motion } from 'framer-motion';

export function LoadingScreen() {
  return (
    <motion.div
      key="loading"
      initial={{ y: 0 }}
      exit={{ y: '-100%' }}
      transition={{ duration: 0.9, ease: [0.76, 0, 0.24, 1] }}
      className="fixed inset-0 z-[100] bg-[#050505] flex flex-col items-center justify-center"
    >
      {/* Logo */}
      <motion.div
        initial={{ opacity: 0, scale: 0.75 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
        className="flex flex-col items-center gap-5"
      >
        <img
          src="/inkaa-logo.png"
          alt="Inkaa"
          className="h-10 brightness-0 invert"
        />
        <motion.span
          initial={{ opacity: 0, y: 6 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.35, duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          className="text-[11px] font-medium text-white/40 tracking-[0.3em] uppercase"
        >
          Inkaa Studio
        </motion.span>
      </motion.div>

      {/* Progress bar */}
      <div className="absolute bottom-12 left-1/2 -translate-x-1/2 w-32 h-px bg-white/10 overflow-hidden rounded-full">
        <motion.div
          initial={{ width: '0%' }}
          animate={{ width: '100%' }}
          transition={{ duration: 1.8, delay: 0.4, ease: [0.16, 1, 0.3, 1] }}
          className="h-full bg-white/50 rounded-full"
        />
      </div>
    </motion.div>
  );
}
