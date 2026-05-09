import { FadeUp } from '@/components/animations';

const projects = [
  {
    title: "AI Films",
    category: "Cinematic Narrative",
    image: "https://images.unsplash.com/photo-1620121692029-d088224ddc74?q=80&w=2832&auto=format&fit=crop"
  },
  {
    title: "Futuristic Apps",
    category: "Digital Products",
    image: "https://images.unsplash.com/photo-1614729939124-032f0b56c9ce?q=80&w=2874&auto=format&fit=crop"
  },
  {
    title: "Immersive Interfaces",
    category: "UX/UI Systems",
    image: "https://images.unsplash.com/photo-1550751827-4bd374c3f58b?q=80&w=2940&auto=format&fit=crop"
  },
  {
    title: "Cinematic Branding",
    category: "Visual Identity",
    image: "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?q=80&w=2864&auto=format&fit=crop"
  }
];

export function WorkShowcase() {
  return (
    <section className="py-32 px-4 w-full bg-white relative border-t border-gray-100">
      <div className="max-w-7xl mx-auto">
        <FadeUp className="mb-20 flex justify-between items-end">
          <h2 className="text-5xl md:text-6xl font-bold text-[#111827] tracking-tight">Selected Work</h2>
          <button className="hidden md:block text-[#FF5A4F] hover:text-[#111827] transition-colors font-bold uppercase tracking-widest text-sm">
            View All Archive
          </button>
        </FadeUp>
        
        <div className="flex flex-col gap-12">
          {projects.map((project, i) => (
            <FadeUp key={i} delay={0.1} className="group relative w-full h-[50vh] md:h-[70vh] rounded-[2rem] overflow-hidden cursor-pointer shadow-md">
              <div className="absolute inset-0 bg-black/20 group-hover:bg-black/10 transition-colors duration-700 z-10"></div>
              <img 
                src={project.image} 
                alt={project.title} 
                className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-1000"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent z-20"></div>
              
              <div className="absolute bottom-0 left-0 w-full p-8 md:p-16 z-30 flex justify-between items-end">
                <div className="flex flex-col gap-4">
                  <span className="text-white/80 font-bold tracking-widest uppercase text-sm">{project.category}</span>
                  <h3 className="text-4xl md:text-6xl font-bold text-white">{project.title}</h3>
                </div>
                
                <div className="w-16 h-16 rounded-full border border-white/20 flex items-center justify-center backdrop-blur-md group-hover:bg-white group-hover:border-white transition-all duration-500">
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-white group-hover:text-[#111827] group-hover:-rotate-45 transition-all duration-500"><path d="M5 12h14"></path><path d="m12 5 7 7-7 7"></path></svg>
                </div>
              </div>
            </FadeUp>
          ))}
        </div>
      </div>
    </section>
  );
}
