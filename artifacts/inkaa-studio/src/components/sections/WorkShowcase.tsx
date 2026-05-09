import { useRef, useState } from 'react';
import { motion, useScroll, useTransform, useSpring, useMotionValueEvent } from 'framer-motion';
import { ArrowRight } from 'lucide-react';

const projects = [
  {
    title: "AI Films",
    category: "Cinematic Narrative",
    year: "2024",
    desc: "Full-length AI-generated cinematic film with emotional depth and narrative intelligence.",
    image: "https://images.unsplash.com/photo-1620121692029-d088224ddc74?q=80&w=2832&auto=format&fit=crop"
  },
  {
    title: "Futuristic Apps",
    category: "Digital Products",
    year: "2024",
    desc: "Next-generation product interfaces that feel three steps ahead of the present moment.",
    image: "https://images.unsplash.com/photo-1550751827-4bd374c3f58b?q=80&w=2940&auto=format&fit=crop"
  },
  {
    title: "Immersive Interfaces",
    category: "UX / UI Systems",
    year: "2023",
    desc: "Spatial and cinematic interfaces that dissolve the boundary between screen and sensation.",
    image: "https://images.unsplash.com/photo-1673526759317-be71d4c8d8f1?q=80&w=2940&auto=format&fit=crop"
  },
  {
    title: "Cinematic Branding",
    category: "Visual Identity",
    year: "2024",
    desc: "Brand identities built like film studios — coherent worlds with their own visual grammar.",
    image: "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?q=80&w=2864&auto=format&fit=crop"
  },
  {
    title: "Digital Experiences",
    category: "Immersive Worlds",
    year: "2024",
    desc: "End-to-end digital experiences that exist at the intersection of art, technology, and emotion.",
    image: "https://images.unsplash.com/photo-1614729939124-032f0b56c9ce?q=80&w=2874&auto=format&fit=crop"
  }
];

export function WorkShowcase() {
  const sectionRef = useRef<HTMLElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);

  const { scrollYProgress } = useScroll({ target: sectionRef });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 60,
    damping: 20,
    restDelta: 0.001
  });

  const x = useTransform(smoothProgress, [0, 1], ['0%', '-80%']);

  const progressBarWidth = useTransform(smoothProgress, [0, 1], ['0%', '100%']);

  useMotionValueEvent(smoothProgress, 'change', (v) => {
    const idx = Math.min(
      projects.length - 1,
      Math.round(v * (projects.length - 1))
    );
    setActiveIndex(idx);
  });

  return (
    <section ref={sectionRef} className="bg-[#111827]" style={{ height: `${projects.length * 100}vh`, position: 'relative' }}>
      <div className="sticky top-0 h-screen overflow-hidden">

        <div className="absolute top-0 left-0 right-0 z-20 flex items-center justify-between px-8 md:px-16 pt-10 pb-6">
          <div>
            <p className="text-white/40 text-xs font-semibold tracking-[0.2em] uppercase mb-1">Selected Work</p>
            <h2 className="text-white text-3xl md:text-4xl font-bold tracking-tight">
              {projects[activeIndex].title}
            </h2>
          </div>
          <div className="flex items-center gap-6">
            <div className="hidden md:flex items-center gap-3">
              {projects.map((_, i) => (
                <div
                  key={i}
                  className={`rounded-full transition-all duration-500 ${
                    i === activeIndex
                      ? 'w-6 h-2 bg-[#FF5A4F]'
                      : 'w-2 h-2 bg-white/20'
                  }`}
                />
              ))}
            </div>
            <span className="text-white/40 text-sm font-medium tabular-nums">
              {String(activeIndex + 1).padStart(2, '0')} / {String(projects.length).padStart(2, '0')}
            </span>
            <button className="hidden md:flex items-center gap-2 text-white/60 hover:text-white transition-colors text-sm font-medium group">
              View All <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
            </button>
          </div>
        </div>

        <motion.div
          style={{ x, width: `${projects.length * 100}vw` }}
          className="flex h-full pt-24 pb-10 px-4"
        >
          {projects.map((project, i) => (
            <div
              key={i}
              className="w-screen h-full flex-shrink-0 px-3 md:px-6"
            >
              <div className="relative w-full h-full rounded-[2rem] overflow-hidden cursor-pointer group">
                <img
                  src={project.image}
                  alt={project.title}
                  className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-1000"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/30 to-black/10" />

                <div className="absolute inset-0 bg-[#FF5A4F]/0 group-hover:bg-[#FF5A4F]/5 transition-colors duration-700" />

                <div className="absolute bottom-0 left-0 right-0 p-8 md:p-12 flex flex-col md:flex-row justify-between items-end gap-6">
                  <div className="flex flex-col gap-3">
                    <div className="flex items-center gap-3">
                      <span className="text-[#FF8A7A] text-xs font-bold tracking-[0.2em] uppercase">{project.category}</span>
                      <span className="text-white/30 text-xs">·</span>
                      <span className="text-white/40 text-xs">{project.year}</span>
                    </div>
                    <h3 className="text-4xl md:text-6xl font-bold text-white tracking-tight">{project.title}</h3>
                    <p className="text-white/60 text-sm md:text-base max-w-sm leading-relaxed opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                      {project.desc}
                    </p>
                  </div>

                  <div className="flex-shrink-0 w-14 h-14 rounded-full border border-white/20 flex items-center justify-center backdrop-blur-md group-hover:bg-white group-hover:border-white transition-all duration-500">
                    <ArrowRight
                      size={20}
                      className="text-white group-hover:text-[#111827] group-hover:-rotate-45 transition-all duration-500"
                    />
                  </div>
                </div>

                <div className="absolute top-8 right-8 text-white/10 font-bold text-7xl md:text-9xl tabular-nums select-none leading-none">
                  {String(i + 1).padStart(2, '0')}
                </div>
              </div>
            </div>
          ))}
        </motion.div>

        <div className="absolute bottom-0 left-0 right-0 h-[2px] bg-white/5">
          <motion.div
            style={{ width: progressBarWidth }}
            className="h-full bg-gradient-to-r from-[#FF5A4F] to-[#FF8A7A]"
          />
        </div>

        <div className="absolute bottom-5 left-0 right-0 flex justify-center">
          <p className="text-white/20 text-xs tracking-widest uppercase">Scroll to explore</p>
        </div>
      </div>
    </section>
  );
}
