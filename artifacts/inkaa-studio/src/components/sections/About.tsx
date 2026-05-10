import { useRef } from 'react';
import { motion, useScroll, useTransform, useSpring, MotionValue } from 'framer-motion';

const WordItem = ({
  word,
  index,
  scrollYProgress,
  total,
  highlight,
}: {
  word: string;
  index: number;
  scrollYProgress: MotionValue<number>;
  total: number;
  highlight: boolean;
}) => {
  const start = (index / total) * 0.75;
  const mid = start + 0.55 / total;
  const opacity = useTransform(scrollYProgress, [start, mid], [0.1, 1]);
  const color = useTransform(
    scrollYProgress,
    [start, mid],
    ['#9CA3AF', highlight ? '#FF5A4F' : '#111827']
  );
  const y = useTransform(scrollYProgress, [start, mid], [12, 0]);
  return (
    <motion.span
      style={{ opacity, color, y, willChange: 'opacity, color, transform' }}
      className="inline-block mr-[0.28em]"
    >
      {word}
    </motion.span>
  );
};

function StatBlock({
  value,
  label,
  scrollYProgress,
  startAt,
}: {
  value: string;
  label: string;
  scrollYProgress: MotionValue<number>;
  startAt: number;
}) {
  const opacity = useTransform(scrollYProgress, [startAt, startAt + 0.08], [0, 1]);
  const y = useTransform(scrollYProgress, [startAt, startAt + 0.08], [24, 0]);

  return (
    <motion.div
      style={{ opacity, y, willChange: 'opacity, transform' }}
      className="flex flex-col items-center"
    >
      <span
        className="font-semibold text-[#111827] tracking-tight tabular-nums"
        style={{ fontSize: 'clamp(56px, 7vw, 100px)', lineHeight: 1 }}
      >
        {value}
      </span>
      <span className="text-sm font-medium text-[#9CA3AF] uppercase tracking-[0.18em] mt-2">
        {label}
      </span>
    </motion.div>
  );
}

export function About() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress: rawProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end end'],
  });
  const scrollYProgress = useSpring(rawProgress, { stiffness: 40, damping: 20, mass: 0.5 });

  const statement =
    'We build emotionally intelligent digital experiences for the next generation of visionaries.';
  const words = statement.split(' ');

  return (
    <section ref={sectionRef} className="relative bg-white" style={{ minHeight: '220vh' }}>
      <div className="sticky top-0 h-screen flex flex-col items-center justify-center px-8 md:px-16">
        <div className="max-w-5xl mx-auto w-full">
          <motion.span
            style={{
              opacity: useTransform(scrollYProgress, [0, 0.1], [0, 1]),
              willChange: 'opacity',
            }}
            className="text-[#FF5A4F] text-[11px] font-semibold tracking-[0.28em] uppercase block mb-12 text-center"
          >
            About
          </motion.span>

          {/* Word-by-word scroll reveal */}
          <h2
            className="font-semibold leading-[1.1] text-center max-w-4xl mx-auto flex flex-wrap justify-center"
            style={{ fontSize: 'clamp(36px, 5.5vw, 80px)' }}
          >
            {words.map((word, i) => {
              const isHighlight = ['emotionally', 'intelligent', 'visionaries.'].includes(
                word.toLowerCase().replace(/[^a-z]/g, '')
              );
              return (
                <WordItem
                  key={i}
                  word={word}
                  index={i}
                  scrollYProgress={scrollYProgress}
                  total={words.length}
                  highlight={isHighlight}
                />
              );
            })}
          </h2>

          {/* Stats — appear after words reveal */}
          <div className="mt-24 grid grid-cols-3 gap-12 max-w-2xl mx-auto text-center">
            <StatBlock
              value="50+"
              label="Projects"
              scrollYProgress={scrollYProgress}
              startAt={0.7}
            />
            <StatBlock
              value="20+"
              label="Clients"
              scrollYProgress={scrollYProgress}
              startAt={0.75}
            />
            <StatBlock
              value="4"
              label="AI Products"
              scrollYProgress={scrollYProgress}
              startAt={0.8}
            />
          </div>
        </div>
      </div>
    </section>
  );
}
