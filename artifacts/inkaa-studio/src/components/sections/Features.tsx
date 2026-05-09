import { motion } from 'framer-motion';
import { FadeUp } from '@/components/animations';
import { ArrowRight, CheckCircle2 } from 'lucide-react';

const features = [
  {
    title: "Visual Systems",
    desc: "Visual worlds designed for emotional impact.",
    isGradient: true
  },
  {
    title: "AI Creative Engine",
    items: [
      "Intelligent visual generation",
      "Cinematic prompt systems",
      "AI-assisted workflows",
      "Brand storytelling systems"
    ]
  },
  {
    title: "Immersive Motion",
    items: [
      "Cinematic animations",
      "Fluid interactions",
      "Motion storytelling",
      "Immersive transitions"
    ]
  },
  {
    title: "Future Branding",
    items: [
      "AI-native branding",
      "Visual ecosystems",
      "Premium digital identity",
      "Scalable design systems"
    ]
  }
];

export function Features() {
  return (
    <section className="py-32 px-4 w-full bg-black relative">
      <div className="bg-noise"></div>
      <div className="max-w-7xl mx-auto relative z-10">
        <FadeUp className="mb-20 text-center flex flex-col items-center gap-4">
          <h2 className="text-4xl md:text-5xl font-bold tracking-tight text-white">Creative systems for visionary brands.</h2>
          <p className="text-xl text-foreground/60">Built with emotion, powered by intelligence.</p>
        </FadeUp>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((feature, i) => (
            <FadeUp key={i} delay={i * 0.1} className={`p-8 rounded-[2rem] flex flex-col gap-6 relative overflow-hidden group hover:-translate-y-2 transition-transform duration-500 ${feature.isGradient ? 'bg-gradient-to-br from-[#FF5A4F]/20 to-[#1A1A1A]' : 'bg-[#1A1A1A]'}`}>
              <div className="absolute inset-0 bg-white/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
              
              <h3 className="text-2xl font-bold text-white relative z-10">{feature.title}</h3>
              
              {feature.desc && (
                <p className="text-foreground/70 text-lg relative z-10 flex-grow">{feature.desc}</p>
              )}
              
              {feature.items && (
                <ul className="flex flex-col gap-4 relative z-10 flex-grow">
                  {feature.items.map((item, j) => (
                    <li key={j} className="flex items-start gap-3 text-sm text-foreground/70">
                      <CheckCircle2 size={16} className="text-primary mt-0.5 flex-shrink-0" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              )}
              
              <div className="mt-auto pt-8 relative z-10">
                <button className="text-primary text-sm font-bold flex items-center gap-2 group-hover:gap-4 transition-all">
                  Learn more <ArrowRight size={16} />
                </button>
              </div>
            </FadeUp>
          ))}
        </div>
      </div>
    </section>
  );
}
