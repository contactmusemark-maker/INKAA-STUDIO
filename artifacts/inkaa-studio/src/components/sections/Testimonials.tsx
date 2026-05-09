import { FadeUp } from '@/components/animations';

const testimonials = [
  {
    quote: "Inkaa Studio transformed our vision into a cinematic reality. Their approach to AI integration is unmatched.",
    author: "Elena R.",
    role: "Creative Director"
  },
  {
    quote: "Working with them feels like stepping into the future. Every interaction is intentional and deeply emotional.",
    author: "Marcus T.",
    role: "Founder, Tech Startup"
  }
];

export function Testimonials() {
  return (
    <section className="py-32 px-4 w-full bg-black relative">
      <div className="bg-noise"></div>
      <div className="max-w-6xl mx-auto relative z-10">
        <FadeUp className="mb-20 text-center">
          <h2 className="text-4xl md:text-5xl font-bold text-white">Words from Visionaries</h2>
        </FadeUp>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {testimonials.map((test, i) => (
            <FadeUp key={i} delay={i * 0.1} className="bg-[#111111] p-10 rounded-[2rem] border border-white/5 relative group">
              <div className="absolute top-0 right-0 w-32 h-32 bg-primary/5 rounded-full blur-[50px] group-hover:bg-primary/10 transition-colors"></div>
              
              <div className="text-primary mb-6 text-4xl font-serif">"</div>
              <p className="text-xl md:text-2xl text-foreground/80 leading-relaxed mb-8 italic font-serif">
                {test.quote}
              </p>
              
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-full bg-[#1A1A1A] border border-white/10"></div>
                <div>
                  <h4 className="font-bold text-white">{test.author}</h4>
                  <p className="text-sm text-foreground/50">{test.role}</p>
                </div>
              </div>
            </FadeUp>
          ))}
        </div>
      </div>
    </section>
  );
}
