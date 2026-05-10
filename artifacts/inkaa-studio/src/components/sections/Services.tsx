import { useRef } from 'react';
import { motion, useScroll, useTransform, MotionValue } from 'framer-motion';

const row1Services = [
  'Branding Design',
  'Logo Design',
  'Product UI/UX',
  'Motion Design',
  'AI Branding Systems',
  'Creative Direction',
];

const row2Services = [
  'Web Design',
  'Social Media Kits',
  'Packaging Design',
  'Presentation Design',
  'Visual Systems',
  'Brand Strategy',
];

const statement = 'Expertise that spans the full creative spectrum.';

const WordReveal = ({
  word,
  index,
  total,
  scrollYProgress,
}: {
  word: string;
  index: number;
  total: number;
  scrollYProgress: MotionValue<number>;
}) => {
  const start = (index / total) * 0.7;
  const end = start + 0.5 / total;
  const opacity = useTransform(scrollYProgress, [start, end], [0.1, 1]);
  const y = useTransform(scrollYProgress, [start, end], [18, 0]);
  return (
    <motion.span
      style={{ opacity, y, display: 'inline-block', marginRight: '0.25em', willChange: 'opacity, transform' }}
    >
      {word}
    </motion.span>
  );
};

function MarqueeRow({ items, reverse = false, speed = 28 }: { items: string[]; reverse?: boolean; speed?: number }) {
  const repeated = [...items, ...items, ...items];
  return (
    <div className="overflow-hidden py-2">
      <div
        className="flex items-center gap-12"
        style={{ animation: `${reverse ? 'marqueeReverse' : 'marquee'} ${speed}s linear infinite` }}
      >
        {repeated.map((item, i) => (
          <div key={i} className="flex items-center gap-12 flex-shrink-0">
            <span
              className="text-white/70 whitespace-nowrap hover:text-white transition-colors duration-300 cursor-default font-semibold"
              style={{ fontSize: 'clamp(40px, 5vw, 72px)', lineHeight: 1, letterSpacing: '-0.02em' }}
            >
              {item}
            </span>
            <span className="w-2 h-2 rounded-full bg-[#FF5A4F] flex-shrink-0" />
          </div>
        ))}
      </div>
    </div>
  );
}

export function Services() {
  const sectionRef = useRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start center', 'center start'],
  });

  const words = statement.split(' ');

  const eyebrowY = useTransform(scrollYProgress, [0, 0.3], [30, 0]);
  const eyebrowOpacity = useTransform(scrollYProgress, [0, 0.3], [0, 1]);

  return (
    <section ref={sectionRef} className="bg-[#080808] py-40 overflow-hidden">
      {/* Heading — scroll word reveal */}
      <div className="px-8 md:px-16 mb-24 max-w-6xl mx-auto">
        <motion.span
          style={{ y: eyebrowY, opacity: eyebrowOpacity, willChange: 'transform, opacity' }}
          className="text-[#FF5A4F] text-[11px] uppercase tracking-[0.28em] font-semibold block mb-8"
        >
          What we do
        </motion.span>

        <h2
          className="font-semibold text-white tracking-tight leading-[1.0] flex flex-wrap"
          style={{ fontSize: 'clamp(44px, 6.5vw, 96px)' }}
        >
          {words.map((word, i) => (
            <WordReveal
              key={i}
              word={word}
              index={i}
              total={words.length}
              scrollYProgress={scrollYProgress}
            />
          ))}
        </h2>
      </div>

      {/* Marquee rows */}
      <div className="border-t border-white/[0.06] pt-8">
        <MarqueeRow items={row1Services} speed={30} />
      </div>
      <div className="border-t border-white/[0.06] mt-4 pt-8">
        <MarqueeRow items={row2Services} reverse speed={22} />
      </div>
    </section>
  );
}
