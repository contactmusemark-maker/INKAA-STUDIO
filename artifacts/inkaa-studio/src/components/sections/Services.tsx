import { FadeUp } from '@/components/animations';

const services = [
  "Branding Design", "Logo Design", "Product UI/UX", 
  "Motion Design", "AI Branding Systems", "Creative Direction", 
  "Web Design", "Social Media Kits", "Packaging Design"
];

export function Services() {
  return (
    <section className="py-32 px-4 w-full bg-white border-t border-gray-100 relative">
      <div className="max-w-7xl mx-auto">
        <FadeUp className="mb-20 text-center">
          <span className="text-[#FF5A4F] text-sm font-bold tracking-widest uppercase mb-4 block">Expertise</span>
          <h2 className="text-5xl font-bold text-[#111827]">Cinematic Services</h2>
        </FadeUp>
        
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
          {services.map((service, i) => (
            <FadeUp key={i} delay={i * 0.05} className="group cursor-pointer">
              <div className="bg-gray-50 border border-gray-100 rounded-2xl p-8 h-full flex flex-col justify-center items-center text-center hover:bg-white hover:shadow-md hover:border-[#FFE1DD] transition-all duration-300 relative overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-t from-[#FF5A4F]/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                <h3 className="text-xl font-bold text-[#6B7280] group-hover:text-[#111827] transition-colors relative z-10">{service}</h3>
              </div>
            </FadeUp>
          ))}
        </div>
      </div>
    </section>
  );
}
