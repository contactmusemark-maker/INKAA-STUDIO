import { FadeUp } from '@/components/animations';

const products = [
  {
    name: "Inkaa Space",
    desc: "An intelligent digital environment. AI organization, Smart spaces, Intelligent search, Workflow automation.",
    icon: "S"
  },
  {
    name: "Inkaa Core",
    desc: "The intelligence layer behind the ecosystem. AI infrastructure, automation systems, neural network.",
    icon: "C"
  },
  {
    name: "Inkaa Mind",
    desc: "A calm intelligent space for mental clarity. Mood tracking, focus sessions, journaling.",
    icon: "M"
  },
  {
    name: "Inkaa Care",
    desc: "Modern digital wellness and care systems. Health insights, reminders, wellness tracking.",
    icon: "W"
  }
];

export function ProductsEcosystem() {
  return (
    <section className="py-32 px-4 w-full bg-[#FFF3F2] relative border-t border-[#FFE1DD]">
      <div className="max-w-7xl mx-auto">
        <FadeUp className="mb-20">
          <h2 className="text-5xl font-bold text-[#111827] mb-6">Products Ecosystem</h2>
          <p className="text-xl text-[#6B7280] max-w-2xl">A suite of intelligent applications designed to elevate human creativity and well-being.</p>
        </FadeUp>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {products.map((product, i) => (
            <FadeUp key={i} delay={i * 0.1} className="bg-white border border-gray-100 rounded-[2rem] p-12 hover:border-[#FFE1DD] hover:shadow-lg transition-all duration-500 group cursor-pointer relative overflow-hidden">
              <div className="absolute top-0 right-0 w-64 h-64 bg-[#FF5A4F]/5 rounded-full blur-[80px] group-hover:bg-[#FF5A4F]/10 transition-colors duration-500"></div>
              
              <div className="w-16 h-16 rounded-2xl bg-[#FFF3F2] border border-[#FFE1DD] flex items-center justify-center text-2xl font-serif text-[#FF5A4F] mb-8 group-hover:scale-110 transition-transform duration-500">
                {product.icon}
              </div>
              
              <h3 className="text-3xl font-bold text-[#111827] mb-4">{product.name}</h3>
              <p className="text-[#6B7280] leading-relaxed text-lg">{product.desc}</p>
            </FadeUp>
          ))}
        </div>
      </div>
    </section>
  );
}
