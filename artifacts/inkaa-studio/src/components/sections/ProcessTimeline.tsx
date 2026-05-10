import { useRef } from 'react';
import { motion, useScroll, useTransform, useSpring } from 'framer-motion';
import type { MotionValue } from 'framer-motion';

const steps = [
  {
    num: '01',
    title: 'Discover',
    short: 'Understanding your world deeply.',
    desc: 'We immerse ourselves in your brand, your audience, and your ambitions. Every project starts with deep listening — not briefings, but conversations.',
    tags: ['Brand Audit', 'Audience Research', 'Competitive Analysis'],
    accent: '#FF5A4F',
  },
  {
    num: '02',
    title: 'Strategy',
    short: 'Defining the creative north star.',
    desc: 'Vision, emotional goal, and creative direction — aligned to outcomes. Strategy is the invisible architecture everything else is built on.',
    tags: ['Creative Direction', 'Positioning', 'Story Framework'],
    accent: '#8B5CF6',
  },
  {
    num: '03',
    title: 'Visual Systems',
    short: 'Crafting the aesthetic language.',
    desc: 'Color, typography, motion principles, and visual form. Every pixel has a reason. Every choice builds the system.',
    tags: ['Brand Identity', 'Design System', 'Motion Principles'],
    accent: '#F59E0B',
  },
  {
    num: '04',
    title: 'Motion Design',
    short: 'Bringing the system to life.',
    desc: 'Purposeful, cinematic animation that feels inevitable. Motion that communicates, not just decorates. We animate meaning.',
    tags: ['Micro-interactions', 'Scroll Storytelling', 'Film Production'],
    accent: '#10B981',
  },
  {
    num: '05',
    title: 'AI Integration',
    short: 'Layering in intelligence.',
    desc: 'Generative visuals, smart workflows, and AI-native experiences. We build systems that get more intelligent over time.',
    tags: ['Generative AI', 'Intelligent Workflows', 'Adaptive Systems'],
    accent: '#3B82F6',
  },
  {
    num: '06',
    title: 'Launch',
    short: 'Ship with precision.',
    desc: 'We deliver, monitor, and evolve. Launch is not the end — it is the beginning of the story your audience writes with you.',
    tags: ['Quality Assurance', 'Analytics', 'Ongoing Evolution'],
    accent: '#FF5A4F',
  },
];

const SEGMENTS = steps.length;

type Step = (typeof steps)[number];

export function ProcessTimeline() {
  const sectionRef = useRef<HTMLDivElement>(null);

  const { scrollYProgress: raw } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end end'],
  });
  const scrollYProgress = useSpring(raw, { stiffness: 50, damping: 20, mass: 0.6 });

  const activeIndex = useTransform(scrollYProgress, (v) =>
    Math.min(SEGMENTS - 1, Math.max(0, v * SEGMENTS))
  );

  const lineHeight = useTransform(scrollYProgress, [0, 1], ['0%', '100%']);

  return (
    <section
      id="process"
      ref={sectionRef}
      className="relative bg-[#080808]"
      style={{ height: `${(SEGMENTS + 1) * 100}vh` }}
    >
      <div className="sticky top-0 h-screen overflow-hidden flex">

        {/* ── Left column: vertical timeline ────────────────── */}
        <div className="w-16 md:w-28 flex-shrink-0 flex flex-col items-center pt-20 pb-10 relative">
          <div className="absolute top-20 bottom-10 left-1/2 -translate-x-1/2 w-px bg-white/10" />
          <motion.div
            style={{ height: lineHeight, willChange: 'height' }}
            className="absolute top-20 left-1/2 -translate-x-1/2 w-px bg-gradient-to-b from-[#FF5A4F] via-[#8B5CF6] to-[#3B82F6] origin-top"
          />
          {steps.map((step, i) => (
            <StepDot key={i} index={i} activeIndex={activeIndex} accent={step.accent} />
          ))}
        </div>

        {/* ── Right panel ───────────────────────────────────── */}
        <div className="flex-1 relative flex flex-col justify-center overflow-hidden pr-8 md:pr-16 pl-6 md:pl-12">

          <motion.div
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="absolute top-16 left-6 md:left-12"
          >
            <span className="text-[11px] font-semibold text-[#FF5A4F] tracking-[0.28em] uppercase">
              The Process
            </span>
          </motion.div>

          {/* Ghost step number background */}
          {steps.map((step, i) => (
            <BgNumber key={i} step={step} index={i} activeIndex={activeIndex} />
          ))}

          {/* Step panels */}
          {steps.map((step, i) => (
            <StepPanel key={i} step={step} index={i} activeIndex={activeIndex} />
          ))}

          {/* Bottom progress pips */}
          <div className="absolute bottom-10 left-6 md:left-12 right-8 md:right-16 flex items-center gap-3">
            {steps.map((step, i) => (
              <ProgressPip key={i} index={i} activeIndex={activeIndex} accent={step.accent} />
            ))}
            <div className="ml-auto flex">
              {steps.map((step, i) => (
                <StepLabel key={i} step={step} index={i} activeIndex={activeIndex} />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ── Sub-components ──────────────────────────────────────────── */

function StepDot({
  index,
  activeIndex,
  accent,
}: {
  index: number;
  activeIndex: MotionValue<number>;
  accent: string;
}) {
  const size = useTransform(activeIndex, (v) => (Math.round(v) === index ? 10 : 6));
  const bg = useTransform(activeIndex, (v) =>
    Math.round(v) === index ? accent : 'rgba(255,255,255,0.15)'
  );
  const topPct = `${(index / SEGMENTS) * 100}%`;
  return (
    <motion.div
      style={{
        width: size,
        height: size,
        backgroundColor: bg,
        position: 'absolute',
        top: topPct,
        left: '50%',
        x: '-50%',
        borderRadius: '9999px',
        willChange: 'width, height',
      }}
    />
  );
}

function BgNumber({
  step,
  index,
  activeIndex,
}: {
  step: Step;
  index: number;
  activeIndex: MotionValue<number>;
}) {
  const opacity = useTransform(activeIndex, (v) => {
    const dist = Math.abs(v - index);
    return Math.max(0, 0.05 - dist * 0.05);
  });
  return (
    <motion.span
      style={{
        opacity,
        position: 'absolute',
        right: '-1vw',
        top: '50%',
        y: '-50%',
        fontSize: 'clamp(140px, 18vw, 260px)',
        color: step.accent,
        fontWeight: 800,
        lineHeight: 1,
        letterSpacing: '-0.06em',
        userSelect: 'none',
        pointerEvents: 'none',
        willChange: 'opacity',
      }}
    >
      {step.num}
    </motion.span>
  );
}

function StepPanel({
  step,
  index,
  activeIndex,
}: {
  step: Step;
  index: number;
  activeIndex: MotionValue<number>;
}) {
  const opacity = useTransform(activeIndex, (v) => {
    const dist = Math.abs(v - index);
    return Math.max(0, 1 - dist * 3);
  });
  const y = useTransform(activeIndex, (v) => (v - index) * -50);

  return (
    <motion.div
      style={{ opacity, y, position: 'absolute', willChange: 'opacity, transform' }}
      className="w-full max-w-2xl"
    >
      <div
        className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full mb-6 text-[11px] font-bold tracking-[0.18em] uppercase"
        style={{ color: step.accent, backgroundColor: `${step.accent}18` }}
      >
        Step {step.num}
      </div>

      <h3
        className="font-semibold text-white tracking-tight leading-[1.0] mb-4"
        style={{ fontSize: 'clamp(40px, 5.5vw, 80px)' }}
      >
        {step.title}
      </h3>

      <p
        className="font-medium mb-5"
        style={{ color: step.accent, fontSize: 'clamp(16px, 1.5vw, 22px)' }}
      >
        {step.short}
      </p>

      <p
        className="text-white/45 leading-relaxed mb-8 max-w-xl"
        style={{ fontSize: 'clamp(14px, 1.2vw, 17px)' }}
      >
        {step.desc}
      </p>

      <div className="flex flex-wrap gap-2">
        {step.tags.map((tag) => (
          <span
            key={tag}
            className="text-[11px] font-medium border rounded-full px-3 py-1.5"
            style={{ color: step.accent, borderColor: `${step.accent}40` }}
          >
            {tag}
          </span>
        ))}
      </div>
    </motion.div>
  );
}

function ProgressPip({
  index,
  activeIndex,
  accent,
}: {
  index: number;
  activeIndex: MotionValue<number>;
  accent: string;
}) {
  const bg = useTransform(activeIndex, (v) =>
    Math.round(v) === index ? accent : 'rgba(255,255,255,0.15)'
  );
  const width = useTransform(activeIndex, (v) => (Math.round(v) === index ? 24 : 6));
  return (
    <motion.div
      style={{ backgroundColor: bg, width, height: 6, willChange: 'width, background-color', borderRadius: 9999, flexShrink: 0 }}
    />
  );
}

function StepLabel({
  step,
  index,
  activeIndex,
}: {
  step: Step;
  index: number;
  activeIndex: MotionValue<number>;
}) {
  const opacity = useTransform(activeIndex, (v) => (Math.round(v) === index ? 1 : 0));
  return (
    <motion.span
      style={{ opacity, position: index === 0 ? 'relative' : 'absolute', willChange: 'opacity' }}
      className="text-xs font-mono text-white/30 whitespace-nowrap"
    >
      {step.num} / {String(SEGMENTS).padStart(2, '0')} — {step.title}
    </motion.span>
  );
}
