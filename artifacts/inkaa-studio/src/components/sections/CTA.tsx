import { FadeUp } from '@/components/animations';

export function CTA() {
  return (
    <section className="py-32 px-4 w-full flex justify-center bg-black relative overflow-hidden">
      <div className="absolute inset-0 cinematic-gradient-bg opacity-30"></div>
      <div className="bg-noise"></div>
      
      <FadeUp className="text-center relative z-10 flex flex-col items-center gap-12 max-w-4xl">
        <h2 className="text-5xl md:text-7xl font-bold tracking-tight">
          Let's build the <span className="font-serif italic font-normal text-primary">future</span> of digital storytelling.
        </h2>
        
        <button className="group relative px-10 py-5 rounded-full overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-r from-primary to-[#FF8A7A] opacity-80 group-hover:opacity-100 transition-opacity duration-500"></div>
          <div className="absolute inset-0 bg-black/20 group-hover:bg-transparent transition-colors duration-500"></div>
          <span className="relative z-10 text-white font-bold text-xl flex items-center gap-3">
            Start a Project
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinelinejoin="round" className="group-hover:translate-x-1 transition-transform"><path d="M5 12h14"></path><path d="m12 5 7 7-7 7"></path></svg>
          </span>
        </button>
      </FadeUp>
    </section>
  );
}
