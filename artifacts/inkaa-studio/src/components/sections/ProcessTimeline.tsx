import { FadeUp } from '@/components/animations';
import { motion, useScroll, useTransform } from 'framer-motion';
import { useRef } from 'react';

const steps = [
  { 
    num: "01", 
    title: "Discover", 
    desc: "Deep dive into your world, audience, and ambition." 
  },
  { 
    num: "02", 
    title: "Strategy", 
    desc: "Define the vision, the emotional goal, and the creative direction." 
  },
  { 
    num: "03", 
    title: "Visual Systems", 
    desc: "Craft the aesthetic language: color, type, motion, and form." 
  },
  { 
    num: "04", 
    title: "Motion Design", 
    desc: "Bring the system to life with purposeful cinematic animation." 
  },
  { 
    num: "05", 
    title: "AI Integration", 
    desc: "Layer in intelligence: generative visuals, smart workflows, AI systems." 
  },
  { 
    num: "06", 
    title: "Launch", 
    desc: "Ship with precision. Iterate with data. Evolve the story." 
  }
];

export function ProcessTimeline() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start center", "end center"]
  });
  
  const scaleY = useTransform(scrollYProgress, [0, 1], [0, 1]);

  return (
    <section ref={ref} className="bg-white py-40 px-6 relative">
      <div className="max-w-3xl mx-auto">
        
        <FadeUp className="mb-20">
          <h2 className="text-5xl font-semibold text-[#111827] mb-4 tracking-tight">The Process</h2>
          <p className="text-xl text-[#6B7280]">How we turn vision into cinematic reality.</p>
        </FadeUp>
        
        <div className="relative pl-12 md:pl-16">
          <div className="absolute left-4 top-0 bottom-0 w-px bg-gray-100" />
          <motion.div 
            style={{ scaleY, originY: 0 }} 
            className="absolute left-4 top-0 bottom-0 w-px bg-gradient-to-b from-[#FF5A4F] to-[#8B5CF6]" 
          />

          <div className="flex flex-col gap-16">
            {steps.map((step, i) => (
              <FadeUp 
                key={i} 
                delay={0} 
                className="flex gap-8 items-start group relative"
              >
                <div className="absolute -left-12 md:-left-16 top-1.5 w-3 h-3 rounded-full bg-white border-2 border-gray-200 group-hover:border-[#FF5A4F] transition-colors z-10" />
                <div className="text-sm font-mono text-[#FF5A4F] w-8 flex-shrink-0 pt-1 group-hover:opacity-70 transition-opacity">
                  {step.num}
                </div>
                <div>
                  <h3 className="text-2xl font-semibold text-[#111827] mb-2 tracking-tight group-hover:text-[#FF5A4F] transition-colors">
                    {step.title}
                  </h3>
                  <p className="text-[#6B7280] leading-relaxed">
                    {step.desc}
                  </p>
                </div>
              </FadeUp>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
}