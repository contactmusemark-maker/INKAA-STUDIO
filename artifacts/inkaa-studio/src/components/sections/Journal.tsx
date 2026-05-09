import { FadeUp } from '@/components/animations';

const posts = [
  {
    title: "The Future of AI in Cinematic Filmmaking",
    date: "Oct 24",
    category: "AI Creativity"
  },
  {
    title: "Designing Emotionally Intelligent Interfaces",
    date: "Nov 02",
    category: "UX/UI"
  },
  {
    title: "Building Scalable Visual Systems for 2025",
    date: "Nov 15",
    category: "Design Systems"
  }
];

export function Journal() {
  return (
    <section className="py-32 px-4 w-full bg-white border-t border-gray-100 relative">
      <div className="max-w-4xl mx-auto">
        <FadeUp className="mb-16">
          <h2 className="text-4xl font-bold text-[#111827] mb-4">Journal</h2>
          <p className="text-[#6B7280]">Thoughts on AI, design, and digital culture.</p>
        </FadeUp>
        
        <div className="flex flex-col">
          {posts.map((post, i) => (
            <FadeUp key={i} delay={i * 0.1} className="group border-b border-gray-100 py-8 flex flex-col md:flex-row md:items-center justify-between gap-4 cursor-pointer hover:border-[#FF5A4F]/30 transition-colors">
              <div className="flex flex-col gap-2">
                <span className="text-[#FF5A4F] text-sm font-bold tracking-wider uppercase">{post.category}</span>
                <h3 className="text-2xl md:text-3xl font-bold text-[#111827]/80 group-hover:text-[#111827] transition-colors">{post.title}</h3>
              </div>
              <div className="text-gray-400 font-mono text-sm">
                {post.date}
              </div>
            </FadeUp>
          ))}
        </div>
      </div>
    </section>
  );
}
