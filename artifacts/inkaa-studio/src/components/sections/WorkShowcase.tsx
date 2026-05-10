import { useRef, useState } from 'react';
import {
  motion,
  useScroll,
  useTransform,
  useSpring,
  AnimatePresence,
} from 'framer-motion';
import { X, ArrowUpRight } from 'lucide-react';

const V4 = 'https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260503_101827_abebfeec-f243-466b-b494-7f6814c0fbbf.mp4';

const projects = [
  {
    id: 'aurora',
    title: 'Aurora Brand Identity',
    category: 'Branding',
    year: '2024',
    accent: '#FF5A4F',
    image: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=1600&q=80',
    video: null as string | null,
    tags: ['Visual Identity', 'Logo Design', 'Brand Guidelines'],
    description:
      'A full brand overhaul for Aurora — a next-generation wellness platform. We crafted a visual language that balances warmth and precision, translating into a cohesive identity across every touchpoint.',
    result: '3× brand recognition lift in 90 days.',
  },
  {
    id: 'vertex',
    title: 'Vertex Labs Platform',
    category: 'Web Design',
    year: '2024',
    accent: '#8B5CF6',
    image: 'https://images.unsplash.com/photo-1545235617-9465d2a55698?w=1600&q=80',
    video: null as string | null,
    tags: ['Product Design', 'Web App', 'Motion'],
    description:
      'Vertex needed a product experience that matched their ambition. We designed and shipped a web platform that turns complex data into cinematic clarity — animated, responsive, deeply intuitive.',
    result: '58% increase in trial-to-paid conversion.',
  },
  {
    id: 'solace',
    title: 'Solace App',
    category: 'Mobile UI',
    year: '2024',
    accent: '#F59E0B',
    image: 'https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?w=1600&q=80',
    video: null as string | null,
    tags: ['iOS Design', 'Micro-interactions', 'Design System'],
    description:
      'Solace is a mental wellness companion. Every screen was designed to feel like a calm breath — soft gradients, gentle motion, and an interaction model that never demands, only offers.',
    result: '4.9 App Store rating at launch.',
  },
  {
    id: 'mono',
    title: 'MONO Campaign',
    category: 'Motion Design',
    year: '2024',
    accent: '#10B981',
    image: null as string | null,
    video: V4,
    tags: ['Cinematics', 'Art Direction', 'Campaign'],
    description:
      'MONO launched with a statement. A full motion campaign — from hero film to social assets — built around one visual idea: the beauty of one perfect thing, done exceptionally well.',
    result: '2.4M impressions in the first week.',
  },
  {
    id: 'ethos',
    title: 'Ethos Design System',
    category: 'Design Systems',
    year: '2024',
    accent: '#3B82F6',
    image: 'https://images.unsplash.com/photo-1551650975-87deedd944c3?w=1600&q=80',
    video: null as string | null,
    tags: ['Component Library', 'Tokens', 'Documentation'],
    description:
      'A complete design system for a 30-person team — 200+ components, semantic tokens, motion guidelines, and living documentation that scales without friction.',
    result: '4× faster design-to-dev handoff.',
  },
];

const CARD_VW = 72;
const GAP_PX = 32;

export function WorkShowcase() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const [selected, setSelected] = useState<string | null>(null);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end end'],
  });

  const smooth = useSpring(scrollYProgress, { stiffness: 55, damping: 20, mass: 0.8 });

  const totalCards = projects.length;
  const xRaw = useTransform(
    smooth,
    [0, 1],
    [0, -((totalCards - 1) * (CARD_VW * (typeof window !== 'undefined' ? window.innerWidth : 1440) / 100 + GAP_PX))]
  );

  const barW = useTransform(smooth, [0, 1], ['0%', '100%']);

  const selectedProject = projects.find((p) => p.id === selected) ?? null;

  return (
    <>
      <section
        ref={sectionRef}
        className="relative bg-white"
        style={{ height: `${totalCards * 100}vh` }}
      >
        <div className="sticky top-0 h-screen overflow-hidden flex flex-col">

          <div className="flex-shrink-0 flex items-end justify-between px-8 md:px-16 pt-20 pb-8">
            <div>
              <span className="block text-[11px] font-semibold text-[#FF5A4F] tracking-[0.22em] uppercase mb-3">
                Selected Work
              </span>
              <h2 className="text-4xl md:text-[52px] font-semibold text-[#111827] tracking-tight leading-[1.0]">
                Things we&rsquo;re proud of.
              </h2>
            </div>
            <div className="hidden md:flex items-center gap-2 text-sm text-[#9CA3AF] pb-1">
              <span className="tabular-nums">{totalCards} projects</span>
              <span className="w-1 h-1 rounded-full bg-[#D1D5DB]" />
              <span>Scroll to explore</span>
            </div>
          </div>

          <div className="flex-1 flex items-center overflow-visible pl-8 md:pl-16">
            <motion.div
              style={{ x: xRaw }}
              className="flex items-stretch gap-8 will-change-transform"
            >
              {projects.map((project, i) => (
                <ProjectCard
                  key={project.id}
                  project={project}
                  index={i}
                  onOpen={() => setSelected(project.id)}
                />
              ))}
              <div style={{ width: '8vw', flexShrink: 0 }} />
            </motion.div>
          </div>

          <div className="flex-shrink-0 flex items-center gap-6 px-8 md:px-16 pb-8 pt-4">
            <div className="w-32 h-px bg-[#E5E7EB] relative overflow-hidden rounded-full">
              <motion.div
                className="absolute inset-y-0 left-0 bg-[#111827] rounded-full"
                style={{ width: barW }}
              />
            </div>
            <span className="text-xs font-mono text-[#9CA3AF] tabular-nums">
              Drag or scroll →
            </span>
          </div>
        </div>
      </section>

      <AnimatePresence>
        {selected && selectedProject && (
          <ExpandedCard
            project={selectedProject}
            onClose={() => setSelected(null)}
          />
        )}
      </AnimatePresence>
    </>
  );
}

type Project = (typeof projects)[number];

function ProjectCard({
  project,
  index,
  onOpen,
}: {
  project: Project;
  index: number;
  onOpen: () => void;
}) {
  return (
    <motion.button
      layoutId={`card-${project.id}`}
      onClick={onOpen}
      initial={{ opacity: 0, x: 80 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.7, delay: index * 0.07, ease: [0.16, 1, 0.3, 1] }}
      whileHover="hover"
      className="relative flex-shrink-0 rounded-[2rem] overflow-hidden text-left cursor-pointer focus:outline-none bg-[#111]"
      style={{ width: `${CARD_VW}vw`, height: '66vh' }}
    >
      {/* Media — video or image */}
      {project.video ? (
        <motion.video
          autoPlay
          muted
          loop
          playsInline
          className="absolute inset-0 w-full h-full object-cover"
          variants={{ hover: { scale: 1.05 } }}
          transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
        >
          <source src={project.video} type="video/mp4" />
        </motion.video>
      ) : (
        <motion.img
          src={project.image ?? ''}
          alt={project.title}
          className="absolute inset-0 w-full h-full object-cover"
          variants={{ hover: { scale: 1.05 } }}
          transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
        />
      )}

      <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/25 to-transparent" />

      <div className="absolute top-7 right-9 text-white/15 font-semibold text-7xl tabular-nums leading-none select-none">
        {String(index + 1).padStart(2, '0')}
      </div>

      <div
        className="absolute top-7 left-7 text-[10px] font-bold tracking-[0.18em] uppercase px-3 py-1.5 rounded-full"
        style={{ color: project.accent, backgroundColor: `${project.accent}1A` }}
      >
        {project.category}
      </div>

      <div className="absolute bottom-0 inset-x-0 p-8 md:p-10 flex items-end justify-between gap-6">
        <div>
          <p className="text-white/40 text-xs font-mono mb-2">{project.year}</p>
          <h3 className="text-white text-2xl md:text-4xl font-semibold tracking-tight leading-tight">
            {project.title}
          </h3>
        </div>

        <motion.div
          variants={{ hover: { scale: 1.08, backgroundColor: 'rgba(255,255,255,0.2)' } }}
          className="w-12 h-12 rounded-full bg-white/10 backdrop-blur border border-white/20 flex items-center justify-center flex-shrink-0"
          transition={{ duration: 0.3 }}
        >
          <ArrowUpRight size={17} className="text-white" />
        </motion.div>
      </div>
    </motion.button>
  );
}

function ExpandedCard({ project, onClose }: { project: Project; onClose: () => void }) {
  return (
    <>
      <motion.div
        key="scrim"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.35 }}
        onClick={onClose}
        className="fixed inset-0 z-40 bg-black/65 backdrop-blur-sm"
      />

      <motion.div
        key={`expanded-${project.id}`}
        layoutId={`card-${project.id}`}
        className="fixed z-50 rounded-[2rem] overflow-hidden bg-[#111]"
        style={{ inset: '2.5vw' }}
        transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
      >
        {/* Media */}
        {project.video ? (
          <video
            autoPlay
            muted
            loop
            playsInline
            className="absolute inset-0 w-full h-full object-cover"
          >
            <source src={project.video} type="video/mp4" />
          </video>
        ) : (
          <img
            src={project.image ?? ''}
            alt={project.title}
            className="absolute inset-0 w-full h-full object-cover"
          />
        )}

        <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/35 to-black/15" />

        <motion.button
          initial={{ opacity: 0, scale: 0.75 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.75 }}
          transition={{ delay: 0.25, duration: 0.3 }}
          onClick={onClose}
          className="absolute top-7 right-7 w-11 h-11 rounded-full bg-white/10 backdrop-blur border border-white/20 flex items-center justify-center hover:bg-white/20 transition-colors"
        >
          <X size={15} className="text-white" />
        </motion.button>

        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="absolute top-7 left-7 text-[10px] font-bold tracking-[0.18em] uppercase px-3 py-1.5 rounded-full"
          style={{ color: project.accent, backgroundColor: `${project.accent}22` }}
        >
          {project.category}
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 32 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 16 }}
          transition={{ delay: 0.18, duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
          className="absolute bottom-0 inset-x-0 p-10 md:p-16 grid md:grid-cols-2 gap-10 items-end"
        >
          <div>
            <p className="text-white/35 text-xs font-mono mb-3">{project.year}</p>
            <h2
              className="text-white font-semibold tracking-tight leading-[1.05] mb-6"
              style={{ fontSize: 'clamp(32px, 4.5vw, 72px)' }}
            >
              {project.title}
            </h2>
            <div className="flex flex-wrap gap-2">
              {project.tags.map((tag) => (
                <span
                  key={tag}
                  className="text-[11px] font-medium text-white/50 bg-white/8 border border-white/12 rounded-full px-3 py-1"
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>

          <div>
            <p className="text-white/55 text-base leading-relaxed mb-5">
              {project.description}
            </p>
            <p className="text-sm font-semibold mb-7" style={{ color: project.accent }}>
              {project.result}
            </p>
            <button className="inline-flex items-center gap-2 text-white text-sm font-medium border border-white/20 rounded-full px-6 py-3 hover:bg-white/10 transition-colors">
              View case study <ArrowUpRight size={14} />
            </button>
          </div>
        </motion.div>
      </motion.div>
    </>
  );
}
