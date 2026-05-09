import { FadeUp } from '@/components/animations';
import { ArrowRight } from 'lucide-react';

const products = [
  {
    name: "Inkaa Space",
    tagline: "An intelligent digital environment.",
    desc: "AI-powered workspace that organizes itself around how you think.",
    accent: "#FF5A4F",
    image: "https://images.unsplash.com/photo-1517694712202-14dd9538aa97?q=80&w=2940&auto=format&fit=crop"
  },
  {
    name: "Inkaa Core",
    tagline: "The intelligence layer.",
    desc: "The AI infrastructure connecting every product in the Inkaa ecosystem.",
    accent: "#8B5CF6",
    image: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?q=80&w=2940&auto=format&fit=crop"
  },
  {
    name: "Inkaa Mind",
    tagline: "Calm clarity for your mental world.",
    desc: "A gentle intelligent space for mood tracking, focus, and journaling.",
    accent: "#F59E0B",
    image: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?q=80&w=2940&auto=format&fit=crop"
  },
  {
    name: "Inkaa Care",
    tagline: "Your health, beautifully managed.",
    desc: "Modern wellness tracking with AI that remembers and adapts.",
    accent: "#10B981",
    image: "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?q=80&w=2940&auto=format&fit=crop"
  }
];

export function ProductsEcosystem() {
  return (
    <section className="bg-[#F5F5F7] py-40 px-6">
      <div className="max-w-6xl mx-auto">
        
        <FadeUp className="text-center mb-20">
          <h2 className="text-5xl font-semibold text-[#1d1d1f] mb-4 tracking-tight">The Inkaa Ecosystem</h2>
          <p className="text-xl text-[#6e6e73] max-w-2xl mx-auto">
            A suite of intelligent applications designed to elevate human creativity and well-being.
          </p>
        </FadeUp>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {products.map((product, i) => (
            <FadeUp key={i} delay={i * 0.1}>
              <div className="bg-white rounded-[2.5rem] overflow-hidden h-[520px] group cursor-pointer relative shadow-sm hover:shadow-xl transition-shadow duration-500">
                
                <div className="h-[60%] w-full relative overflow-hidden">
                  <img 
                    src={product.image} 
                    alt={product.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                  />
                </div>
                
                <div className="absolute bottom-[40%] w-full h-[40%] bg-gradient-to-t from-white to-transparent pointer-events-none z-10" />
                
                <div className="h-[40%] bg-white p-8 pt-4 relative z-20 flex flex-col justify-between">
                  <div>
                    <h3 className="font-semibold text-2xl text-[#1d1d1f] mb-1">{product.name}</h3>
                    <p className="text-sm font-medium mb-3" style={{ color: product.accent }}>{product.tagline}</p>
                    <p className="text-gray-500 text-sm leading-relaxed">{product.desc}</p>
                  </div>
                  
                  <div 
                    className="text-sm font-medium flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                    style={{ color: product.accent }}
                  >
                    Learn more <ArrowRight size={16} />
                  </div>
                </div>

              </div>
            </FadeUp>
          ))}
        </div>
        
      </div>
    </section>
  );
}
