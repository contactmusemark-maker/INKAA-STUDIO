import { FadeUp } from '@/components/animations';

const steps = [
  { num: "01", title: "Discover", desc: "Understanding the brand's core essence." },
  { num: "02", title: "Strategy", desc: "Defining the cinematic vision." },
  { num: "03", title: "Visual Systems", desc: "Crafting the aesthetic language." },
  { num: "04", title: "AI Integration", desc: "Implementing intelligent systems." }
];

export function ProcessTimeline() {
  return (
    <section className="py-32 px-4 w-full bg-[#FFF3F2] relative border-t border-[#FFE1DD]">
      <div className="max-w-7xl mx-auto">
        <FadeUp className="mb-20">
          <h2 className="text-5xl font-bold text-[#111827] text-center">The Process</h2>
        </FadeUp>
        
        <div className="relative">
          {/* Timeline Line */}
          <div className="hidden md:block absolute top-1/2 left-0 w-full h-px bg-gray-200 -translate-y-1/2"></div>
          
          <div className="grid grid-cols-1 md:grid-cols-4 gap-12 relative z-10">
            {steps.map((step, i) => (
              <FadeUp key={i} delay={i * 0.1} className="flex flex-col items-center text-center gap-6">
                <div className="w-16 h-16 rounded-full bg-white border-2 border-[#FFE1DD] flex items-center justify-center text-[#FF5A4F] font-bold text-xl relative group shadow-sm">
                  <div className="absolute inset-0 rounded-full bg-[#FF5A4F]/10 blur-md opacity-0 group-hover:opacity-100 transition-opacity"></div>
                  {step.num}
                </div>
                <div>
                  <h3 className="text-2xl font-bold text-[#111827] mb-2">{step.title}</h3>
                  <p className="text-[#6B7280]">{step.desc}</p>
                </div>
              </FadeUp>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
