import { FadeUp } from '@/components/animations';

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
  return (
    <section className="bg-white py-40 px-6">
      <div className="max-w-3xl mx-auto">
        
        <FadeUp className="mb-20">
          <h2 className="text-5xl font-semibold text-[#111827] mb-4 tracking-tight">The Process</h2>
          <p className="text-xl text-[#6B7280]">How we turn vision into cinematic reality.</p>
        </FadeUp>
        
        <div className="flex flex-col">
          {steps.map((step, i) => (
            <FadeUp 
              key={i} 
              delay={i * 0.1} 
              className="border-t border-gray-100 py-10 flex gap-8 items-start group"
            >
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
    </section>
  );
}
