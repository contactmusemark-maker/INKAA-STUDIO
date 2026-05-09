import { FadeUp } from '@/components/animations';
import { ArrowRight } from 'lucide-react';

const features = [
  {
    eyebrow: "Visual Intelligence",
    title: "Visual worlds designed for emotional impact.",
    desc: "We craft immersive visual systems that don't just look beautiful — they feel inevitable. Every gradient, every shadow, every frame serves a purpose.",
    image: "https://images.unsplash.com/photo-1620121692029-d088224ddc74?q=80&w=2832&auto=format&fit=crop",
    align: "right"
  },
  {
    eyebrow: "AI Creative Engine",
    title: "Intelligence that amplifies human creativity.",
    desc: "Our AI systems don't replace creative judgment — they accelerate it. Intelligent visual generation, cinematic prompt systems, AI-assisted creative workflows.",
    image: "https://images.unsplash.com/photo-1677442136019-21780ecad995?q=80&w=2832&auto=format&fit=crop",
    align: "left"
  },
  {
    eyebrow: "Immersive Motion",
    title: "Motion that feels like memory.",
    desc: "Cinematic animations, fluid interactions, motion storytelling, immersive transitions. Every movement has intention, every transition has emotion.",
    image: "https://images.unsplash.com/photo-1550751827-4bd374c3f58b?q=80&w=2940&auto=format&fit=crop",
    align: "right"
  }
];

export function Features() {
  return (
    <div className="w-full">
      {features.map((feature, i) => (
        <section 
          key={i} 
          className={`py-32 md:py-40 px-6 min-h-screen flex items-center ${i % 2 === 0 ? 'bg-white' : 'bg-[#FFF3F2]'}`}
        >
          <div className="max-w-7xl mx-auto w-full grid grid-cols-1 md:grid-cols-2 gap-16 md:gap-24 items-center">
            
            <div className={`flex flex-col ${feature.align === 'left' ? 'md:order-last' : ''}`}>
              <FadeUp delay={0}>
                <span className="text-[#FF5A4F] text-sm font-semibold tracking-widest uppercase block mb-6">
                  {feature.eyebrow}
                </span>
                <h3 className="text-4xl md:text-5xl font-semibold text-[#111827] tracking-tight leading-tight mb-6">
                  {feature.title}
                </h3>
                <p className="text-lg text-[#6B7280] leading-relaxed mb-8">
                  {feature.desc}
                </p>
                <a href="#" className="inline-flex items-center gap-2 text-[#FF5A4F] font-semibold hover:opacity-80 transition-opacity">
                  Learn more <ArrowRight size={18} />
                </a>
              </FadeUp>
            </div>

            <div className={`rounded-[2rem] overflow-hidden h-[400px] md:h-[520px] group shadow-2xl relative ${feature.align === 'left' ? 'md:order-first' : ''}`}>
              <FadeUp delay={0.15} className="w-full h-full">
                <img 
                  src={feature.image} 
                  alt={feature.title} 
                  className="object-cover w-full h-full group-hover:scale-105 transition-transform duration-1000"
                />
              </FadeUp>
            </div>

          </div>
        </section>
      ))}
    </div>
  );
}
