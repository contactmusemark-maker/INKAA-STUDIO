import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';

export function About() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start 0.9", "end 0.1"]
  });

  const statement = "We build emotionally intelligent digital experiences for the next generation of visionaries.";
  const words = statement.split(" ");

  return (
    <section ref={sectionRef} className="bg-white py-48 px-6 min-h-[180vh] flex flex-col justify-center relative">
      <div className="max-w-5xl mx-auto w-full sticky top-1/2 -translate-y-1/2">
        <span className="text-[#FF5A4F] text-sm font-semibold tracking-widest uppercase block mb-12 text-center">About</span>
        
        <h2 className="text-5xl md:text-7xl font-bold leading-tight text-center max-w-4xl mx-auto flex flex-wrap justify-center gap-x-4 gap-y-2">
          {words.map((word, i) => {
            const start = i * 0.04;
            const end = start + 0.06;
            const fadeOut = start + 0.12;
            
            const opacity = useTransform(scrollYProgress, [start, end, fadeOut], [0.15, 1, 0.3]);
            
            const isHighlight = ["emotionally", "intelligent", "visionaries."].includes(word.toLowerCase().replace(/[^a-z]/g, ''));
            const color = useTransform(scrollYProgress, [start, end], ["#111827", isHighlight ? "#FF5A4F" : "#111827"]);

            return (
              <motion.span key={i} style={{ opacity, color }}>
                {word}
              </motion.span>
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
    </section>
  );
}
