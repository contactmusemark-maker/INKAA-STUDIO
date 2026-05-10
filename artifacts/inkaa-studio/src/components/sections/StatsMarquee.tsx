import { motion, useScroll, useTransform } from 'framer-motion';
import { useRef } from 'react';

const row1 = [
  { label: '50+', sub: 'Projects' },
  { label: '3M+', sub: 'Impressions' },
  { label: '20+', sub: 'Clients' },
  { label: '4.9★', sub: 'Avg. Rating' },
  { label: '100%', sub: 'On-time' },
  { label: '4', sub: 'AI Products' },
];

const row2 = [
  'Brand Identity',
  'Product Design',
  'AI Interfaces',
  'Motion Film',
  'Design Systems',
  'Web Experiences',
  'App Experiences',
  'Creative Direction',
];

function Row1Track() {
  const items = [...row1, ...row1, ...row1];
  return (
    <div className="flex items-center gap-20 pr-20" style={{ willChange: 'transform' }}>
      {items.map((item, i) => (
        <div key={i} className="flex items-baseline gap-3 flex-shrink-0">
          <span
            className="font-semibold text-[#111827] tabular-nums"
            style={{ fontSize: 'clamp(48px, 5.5vw, 80px)', lineHeight: 1 }}
          >
            {item.label}
          </span>
          <span className="text-sm font-medium text-[#9CA3AF] uppercase tracking-widest whitespace-nowrap">
            {item.sub}
          </span>
          <span className="ml-8 w-1.5 h-1.5 rounded-full bg-[#FF5A4F] flex-shrink-0" />
        </div>
      ))}
    </div>
  );
}

function Row2Track() {
  const items = [...row2, ...row2, ...row2];
  return (
    <div className="flex items-center gap-16 pr-16" style={{ willChange: 'transform' }}>
      {items.map((item, i) => (
        <div key={i} className="flex items-center gap-16 flex-shrink-0">
          <span
            className="font-normal text-[#D1D5DB] whitespace-nowrap font-serif italic"
            style={{ fontSize: 'clamp(36px, 4vw, 60px)', lineHeight: 1 }}
          >
            {item}
          </span>
          <span className="w-1 h-1 rounded-full bg-[#E5E7EB] flex-shrink-0" />
        </div>
      ))}
    </div>
  );
}

export function StatsMarquee() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end start'],
  });

  const opacity = useTransform(scrollYProgress, [0, 0.15, 0.85, 1], [0, 1, 1, 0]);

  return (
    <motion.section
      ref={ref}
      style={{ opacity }}
      className="w-full bg-white py-20 overflow-hidden border-t border-b border-gray-100"
    >
      {/* Row 1 — forward */}
      <div className="overflow-hidden mb-6">
        <div
          className="flex"
          style={{ animation: 'marquee 28s linear infinite' }}
        >
          <Row1Track />
          <Row1Track />
        </div>
      </div>

      {/* Thin divider */}
      <div className="w-full h-px bg-gray-100 mb-6" />

      {/* Row 2 — reverse */}
      <div className="overflow-hidden">
        <div
          className="flex"
          style={{ animation: 'marqueeReverse 22s linear infinite' }}
        >
          <Row2Track />
          <Row2Track />
        </div>
      </div>
    </motion.section>
  );
}
