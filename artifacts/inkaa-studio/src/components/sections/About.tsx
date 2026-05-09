import { useRef } from 'react';
import { motion, useScroll, useTransform, MotionValue } from 'framer-motion';

const WordItem = ({ word, index, scrollYProgress, total, highlight }: {
  word: string;
  index: number;
  scrollYProgress: MotionValue<number>;
  total: number;
  highlight: boolean;
}) => {
  const start = index / total * 0.8;
  const mid = start + 0.5 / total;
  const opacity = useTransform(scrollYProgress, [start, mid], [0.15, 1]);
  const color = useTransform(scrollYProgress, [start, mid], ['#9CA3AF', highlight ? '#FF5A4F' : '#111827']);
  return <motion.span style={{ opacity, color, willChange: 'opacity, color' }} className="inline-block mr-[0.3em]">{word}</motion.span>;
};

export function About() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end end"]
  });

  const statement = "We build emotionally intelligent digital experiences for the next generation of visionaries.";
  const words = statement.split(" ");

  return (
    <section ref={sectionRef} style={{ minHeight: '200vh' }} className="bg-white relative">
      <div className="sticky top-1/3 px-6 pb-20">
        <div className="max-w-5xl mx-auto w-full">
          <span className="text-[#FF5A4F] text-sm font-semibold tracking-widest uppercase block mb-12 text-center">About</span>
          
          <h2 className="text-5xl md:text-7xl font-bold leading-tight text-center max-w-4xl mx-auto flex flex-wrap justify-center gap-y-2">
            {words.map((word, i) => {
              const isHighlight = ["emotionally", "intelligent", "visionaries."].includes(word.toLowerCase().replace(/[^a-z]/g, ''));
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

          <div className="mt-32 grid grid-cols-1 md:grid-cols-2 gap-16 text-center max-w-2xl mx-auto">
            <div>
              <div className="text-7xl font-bold text-[#111827] mb-2">50+</div>
              <div className="text-[#6B7280] font-medium">Projects</div>
            </div>
            <div>
              <div className="text-7xl font-bold text-[#111827] mb-2">20+</div>
              <div className="text-[#6B7280] font-medium">Clients</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}