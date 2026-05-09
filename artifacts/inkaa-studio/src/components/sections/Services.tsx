import { FadeUp, Marquee } from '@/components/animations';

const row1Services = [
  "Branding Design", "Logo Design", "Product UI/UX", 
  "Motion Design", "AI Branding Systems", "Creative Direction"
];

const row2Services = [
  "Web Design", "Social Media Kits", "Packaging Design", 
  "Presentation Design", "Visual Systems", "Brand Strategy"
];

export function Services() {
  return (
    <section className="bg-[#111827] py-40 px-6 overflow-hidden">
      <FadeUp className="text-center mb-24 max-w-3xl mx-auto">
        <span className="text-[#FF5A4F] text-sm uppercase tracking-widest font-semibold block mb-4">
          What we do
        </span>
        <h2 className="text-5xl font-semibold text-white tracking-tight">
          Expertise that spans the full creative spectrum.
        </h2>
      </FadeUp>

      <div className="py-6 border-t border-white/5 relative">
        <Marquee speed={30}>
          <div className="flex gap-12 items-center pr-12">
            {row1Services.map((service, i) => (
              <div key={`r1-${i}`} className="flex items-center gap-12">
                <span className="text-4xl md:text-5xl font-semibold text-white/80 whitespace-nowrap hover:text-white transition-colors cursor-default">
                  {service}
                </span>
                <span className="w-2 h-2 rounded-full bg-[#FF5A4F] flex-shrink-0" />
              </div>
            ))}
          </div>
        </Marquee>
      </div>

      <div className="py-6 border-t border-white/5 relative">
        <Marquee speed={30} reverse>
          <div className="flex gap-12 items-center pr-12">
            {row2Services.map((service, i) => (
              <div key={`r2-${i}`} className="flex items-center gap-12">
                <span className="text-4xl md:text-5xl font-semibold text-white/80 whitespace-nowrap hover:text-white transition-colors cursor-default">
                  {service}
                </span>
                <span className="w-2 h-2 rounded-full bg-[#FF5A4F] flex-shrink-0" />
              </div>
            ))}
          </div>
        </Marquee>
      </div>

      <FadeUp className="mt-20 text-center" delay={0.2}>
        <button className="bg-gradient-to-r from-[#FF5A4F] to-[#FF8A7A] text-white rounded-full px-8 py-3.5 font-medium shadow-[0_8px_30px_rgb(255,90,79,0.3)] hover:scale-105 transition-transform inline-flex items-center justify-center">
          Start a Project
        </button>
      </FadeUp>
    </section>
  );
}
