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
    <section className="py-32 px-4 w-full bg-[#FFF3F2] relative border-t border-[#FFE1DD]">
      <div className="max-w-6xl mx-auto relative z-10">
        <FadeUp className="mb-20 text-center">
          <h2 className="text-4xl md:text-5xl font-bold text-[#111827]">Words from Visionaries</h2>
        </FadeUp>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {testimonials.map((test, i) => (
            <FadeUp key={i} delay={i * 0.1} className="bg-white p-10 rounded-[2rem] border border-gray-100 shadow-sm relative group">
              <div className="absolute top-0 right-0 w-32 h-32 bg-[#FF5A4F]/5 rounded-full blur-[50px] group-hover:bg-[#FF5A4F]/10 transition-colors"></div>
              
              <div className="text-[#FF5A4F] mb-6 text-4xl font-serif">"</div>
              <p className="text-xl md:text-2xl text-[#111827] leading-relaxed mb-8 italic font-serif">
                {test.quote}
              </p>
              
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-full bg-gray-100 border border-gray-200"></div>
                <div>
                  <h4 className="font-bold text-[#111827]">{test.author}</h4>
                  <p className="text-sm text-[#6B7280]">{test.role}</p>
                </div>
              </div>
            </FadeUp>
          ))}
        </div>
      </div>
    </section>
  );
}
