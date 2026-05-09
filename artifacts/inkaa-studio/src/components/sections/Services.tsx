import { FadeUp } from '@/components/animations';

const services = [
  "Branding Design", "Logo Design", "Product UI/UX", 
  "Motion Design", "AI Branding Systems", "Creative Direction", 
  "Web Design", "Social Media Kits", "Packaging Design"
];

export function Services() {
  return (
    <section className="py-32 px-4 w-full bg-[#050505] border-t border-white/5 relative">
      <div className="max-w-7xl mx-auto">
        <FadeUp className="mb-20 text-center">
          <span className="text-primary text-sm font-bold tracking-widest uppercase mb-4 block">Expertise</span>
          <h2 className="text-5xl font-bold text-white">Cinematic Services</h2>
        </FadeUp>
        
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
          {services.map((service, i) => (
            <FadeUp key={i} delay={i * 0.05} className="group cursor-pointer">
              <div className="bg-[#101010] border border-white/5 rounded-2xl p-8 h-full flex flex-col justify-center items-center text-center hover:bg-[#151515] hover:border-primary/30 transition-all duration-300 relative overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-t from-primary/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                <h3 className="text-xl font-bold text-white/80 group-hover:text-white transition-colors relative z-10">{service}</h3>
              </div>
            </FadeUp>
          ))}
        </div>
      </div>
    </section>
  );
}
