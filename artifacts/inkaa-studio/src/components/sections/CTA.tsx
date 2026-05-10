import { FadeUp } from '@/components/animations';
import { motion, useScroll, useTransform } from 'framer-motion';
import { useRef, useEffect } from 'react';

const HLS_SRC = 'https://stream.mux.com/blULaJm2RMbAmsrwxLrBdgEx9yI1do2yM89vHTkdA6I.m3u8';

function HlsBackground() {
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    let cleanupFn: (() => void) | undefined;

    if (video.canPlayType('application/vnd.apple.mpegurl')) {
      video.src = HLS_SRC;
    } else {
      import('hls.js').then(({ default: Hls }) => {
        if (Hls.isSupported()) {
          const hls = new Hls({ startLevel: -1, autoStartLoad: true });
          hls.loadSource(HLS_SRC);
          hls.attachMedia(video);
          cleanupFn = () => hls.destroy();
        }
      });
    }

    return () => cleanupFn?.();
  }, []);

  return (
    <video
      ref={videoRef}
      autoPlay
      muted
      loop
      playsInline
      className="absolute inset-0 w-full h-full object-cover"
    />
  );
}

export function CTA() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] });

  const y1 = useTransform(scrollYProgress, [0, 1], [80, -80]);
  const y2 = useTransform(scrollYProgress, [0, 1], [-80, 80]);
  const videoY = useTransform(scrollYProgress, [0, 1], ['0%', '12%']);

  return (
    <section
      ref={ref}
      className="min-h-screen flex items-center justify-center text-center px-6 relative overflow-hidden bg-[#080808]"
    >
      {/* HLS video bg */}
      <motion.div
        style={{ y: videoY, willChange: 'transform' }}
        className="absolute inset-[-10%] z-0"
      >
        <HlsBackground />
        <div className="absolute inset-0 bg-gradient-to-t from-[#080808]/95 via-[#080808]/60 to-[#080808]/80" />
        <div className="absolute inset-0 bg-gradient-to-r from-[#080808]/50 via-transparent to-[#080808]/50" />
      </motion.div>

      {/* Coral glow orbs */}
      <motion.div
        style={{ y: y1, willChange: 'transform' }}
        className="absolute top-1/4 left-1/4 w-[380px] h-[380px] bg-[#FF5A4F]/15 blur-[110px] rounded-full pointer-events-none z-10"
      />
      <motion.div
        style={{ y: y2, willChange: 'transform' }}
        className="absolute bottom-1/4 right-1/4 w-[280px] h-[280px] bg-[#FF8A7A]/12 blur-[110px] rounded-full pointer-events-none z-10"
      />

      {/* Content */}
      <div className="relative z-20 flex flex-col items-center gap-8 max-w-4xl">
        <FadeUp delay={0}>
          <span className="text-[#FF5A4F] text-sm uppercase tracking-widest font-semibold block">
            Ready?
          </span>
        </FadeUp>

        <FadeUp delay={0.1}>
          <h2 className="text-5xl md:text-7xl font-normal tracking-tight text-white leading-[1.1]">
            Let's build the{' '}
            <span className="font-serif italic text-[#FF8A7A]">future</span>{' '}
            of digital storytelling.
          </h2>
        </FadeUp>

        <FadeUp delay={0.2} className="flex flex-col sm:flex-row gap-4 mt-4">
          <motion.button
            whileHover={{ scale: 1.02 }}
            className="bg-gradient-to-r from-[#FF5A4F] to-[#FF8A7A] text-white rounded-full px-10 py-4 text-lg font-medium shadow-[0_8px_30px_rgb(255,90,79,0.3)] transition-transform flex items-center justify-center"
          >
            Start a Project
          </motion.button>
          <motion.button
            whileHover={{ scale: 1.02 }}
            className="border border-white/20 text-white/80 rounded-full px-10 py-4 text-lg font-medium hover:border-white/40 hover:text-white transition-all flex items-center justify-center"
          >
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
