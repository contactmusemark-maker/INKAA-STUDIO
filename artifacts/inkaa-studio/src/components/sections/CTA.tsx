import { FadeUp } from '@/components/animations';

export function CTA() {
  return (
    <section className="py-32 px-4 w-full flex justify-center bg-white relative overflow-hidden border-t border-gray-100">
      <div className="absolute inset-0 cinematic-gradient-bg opacity-30"></div>
      
      <FadeUp className="text-center relative z-10 flex flex-col items-center gap-12 max-w-4xl">
        <h2 className="text-5xl md:text-7xl font-bold tracking-tight text-[#111827]">
          Let's build the <span className="font-serif italic font-normal text-[#FF5A4F]">future</span> of digital storytelling.
        </h2>
        
        <button className="group relative px-10 py-5 rounded-full overflow-hidden shadow-lg">
          <div className="absolute inset-0 bg-gradient-to-r from-[#FF5A4F] to-[#FF8A7A] opacity-90 group-hover:opacity-100 transition-opacity duration-500"></div>
          <div className="absolute inset-0 bg-white/20 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
          <span className="relative z-10 text-white font-bold text-xl flex items-center gap-3">
            Start a Project
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="group-hover:translate-x-1 transition-transform"><path d="M5 12h14"></path><path d="m12 5 7 7-7 7"></path></svg>
          </span>
        </button>
      </FadeUp>
    </section>
  );
}
