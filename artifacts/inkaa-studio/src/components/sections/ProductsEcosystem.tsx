import { useRef } from 'react';
import { motion, useScroll, useTransform, AnimatePresence } from 'framer-motion';
import { Layers, Cpu, Brain, Heart, ArrowRight } from 'lucide-react';

const products = [
  {
    id: 'space',
    name: 'Inkaa Space',
    tagline: 'An intelligent digital environment.',
    desc: 'AI-powered workspace that organizes itself around how you think. Fluid, connected, and deeply personal.',
    accent: '#FF5A4F',
    image: 'https://images.unsplash.com/photo-1517694712202-14dd9538aa97?w=1600&q=80',
    icon: Layers,
    stat: '∞',
    statLabel: 'Canvas, always',
  },
  {
    id: 'core',
    name: 'Inkaa Core',
    tagline: 'The intelligence layer.',
    desc: 'The AI infrastructure connecting every product in the Inkaa ecosystem. Blazing fast, emotionally aware.',
    accent: '#8B5CF6',
    image: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=1600&q=80',
    icon: Cpu,
    stat: '<10ms',
    statLabel: 'Response latency',
  },
  {
    id: 'mind',
    name: 'Inkaa Mind',
    tagline: 'Calm clarity for your mental world.',
    desc: 'A gentle intelligent space for mood tracking, focus, and journaling. Designed to help you find your center.',
    accent: '#F59E0B',
    image: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=1600&q=80',
    icon: Brain,
    stat: '4.9★',
    statLabel: 'App Store',
  },
  {
    id: 'care',
    name: 'Inkaa Care',
    tagline: 'Your health, beautifully managed.',
    desc: 'Modern wellness tracking with AI that remembers and adapts to your unique physiological needs.',
    accent: '#10B981',
    image: 'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=1600&q=80',
    icon: Heart,
    stat: '50+',
    statLabel: 'Health signals',
  },
];

const SEGMENTS = products.length;

export function ProductsEcosystem() {
  const sectionRef = useRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end end'],
  });

  const activeIndex = useTransform(
    scrollYProgress,
    products.map((_, i) => i / SEGMENTS),
    products.map((_, i) => i),
    { clamp: true }
  );

  return (
    <section
      ref={sectionRef}
      className="relative bg-[#F5F5F7]"
      style={{ height: `${(SEGMENTS + 1) * 100}vh` }}
    >
      <div className="sticky top-0 h-screen overflow-hidden">
        {/* Section header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="absolute top-0 inset-x-0 z-30 pt-16 pb-6 px-8 md:px-16 flex items-start justify-between"
        >
          <div>
            <span className="text-[11px] font-semibold text-[#FF5A4F] tracking-[0.22em] uppercase block mb-2">
              The Ecosystem
            </span>
            <h2
              className="font-semibold text-[#1d1d1f] tracking-tight leading-[1.0]"
              style={{ fontSize: 'clamp(28px, 3.5vw, 48px)' }}
            >
              Four products. One vision.
            </h2>
          </div>

          {/* Product index dots */}
          <div className="flex items-center gap-3 mt-2">
            {products.map((p, i) => (
              <ScrollDot key={p.id} index={i} activeIndex={activeIndex} accent={p.accent} />
            ))}
          </div>
        </motion.div>

        {/* Product panels — crossfade */}
        {products.map((product, i) => (
          <ProductPanel
            key={product.id}
            product={product}
            index={i}
            activeIndex={activeIndex}
          />
        ))}
      </div>
    </section>
  );
}

/* ── Scroll dot indicator ─────────────────────────────────────── */
function ScrollDot({
  index,
  activeIndex,
  accent,
}: {
  index: number;
  activeIndex: ReturnType<typeof useTransform>;
  accent: string;
}) {
  const opacity = useTransform(activeIndex, (v) => {
    const dist = Math.abs(Math.round(v) - index);
    return dist === 0 ? 1 : 0.25;
  });
  return (
    <motion.div
      style={{ opacity, backgroundColor: accent, willChange: 'opacity' }}
      className="w-2 h-2 rounded-full"
    />
  );
}

/* ── Individual product panel ─────────────────────────────────── */
function ProductPanel({
  product,
  index,
  activeIndex,
}: {
  product: (typeof products)[number];
  index: number;
  activeIndex: ReturnType<typeof useTransform>;
}) {
  const Icon = product.icon;

  const opacity = useTransform(activeIndex, (v) => {
    const dist = Math.abs(v - index);
    return Math.max(0, 1 - dist * 2.5);
  });

  const y = useTransform(activeIndex, (v) => {
    const dist = v - index;
    return dist * -40;
  });

  const scale = useTransform(activeIndex, (v) => {
    const dist = Math.abs(v - index);
    return 1 - dist * 0.04;
  });

  return (
    <motion.div
      style={{ opacity, y, scale, willChange: 'opacity, transform' }}
      className="absolute inset-0 pt-36 pb-10 px-8 md:px-16 flex items-end"
    >
      {/* Full-bleed image */}
      <div className="absolute inset-0">
        <img
          src={product.image}
          alt={product.name}
          className="w-full h-full object-cover"
        />
        {/* Gradient overlays */}
        <div className="absolute inset-0 bg-gradient-to-t from-[#0a0a0a]/95 via-[#0a0a0a]/30 to-[#F5F5F7]/60" />
      </div>

      {/* Content at bottom */}
      <div className="relative z-10 w-full grid grid-cols-1 md:grid-cols-2 gap-10 items-end max-w-7xl mx-auto">
        {/* Left — name + tagline + desc */}
        <div>
          <div
            className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full mb-5 text-[11px] font-bold tracking-[0.18em] uppercase"
            style={{ color: product.accent, backgroundColor: `${product.accent}22` }}
          >
            <Icon size={12} />
            {product.name}
          </div>
          <h3
            className="font-semibold text-white tracking-tight leading-[1.0] mb-4"
            style={{ fontSize: 'clamp(36px, 5vw, 72px)' }}
          >
            {product.tagline.replace('.', '')}
          </h3>
          <p className="text-white/50 text-base leading-relaxed max-w-md mb-6">
            {product.desc}
          </p>
          <a
            href="#"
            className="inline-flex items-center gap-2 text-sm font-semibold hover:opacity-70 transition-opacity"
            style={{ color: product.accent }}
          >
            Learn more <ArrowRight size={15} />
          </a>
        </div>

        {/* Right — stat callout */}
        <div className="flex flex-col items-start md:items-end">
          <div
            className="text-7xl md:text-8xl font-semibold tracking-tight leading-none mb-1"
            style={{ color: product.accent }}
          >
            {product.stat}
          </div>
          <div className="text-sm font-medium text-white/40 uppercase tracking-widest">
            {product.statLabel}
          </div>
        </div>
      </div>
    </motion.div>
  );
}
