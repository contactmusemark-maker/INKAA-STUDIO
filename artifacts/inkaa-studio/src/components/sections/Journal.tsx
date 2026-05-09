import { FadeUp } from '@/components/animations';

const posts = [
  {
    category: "AI Creativity",
    title: "The Future of AI in Cinematic Filmmaking",
    desc: "How generative AI is reshaping the language of visual storytelling.",
    date: "Oct 24, 2024",
    readTime: "5 min",
    image: "https://images.unsplash.com/photo-1485846234645-a62644f84728?q=80&w=2940&auto=format&fit=crop"
  },
  {
    category: "UX Design",
    title: "Designing Emotionally Intelligent Interfaces",
    desc: "The principles behind digital products that feel deeply human.",
    date: "Nov 02, 2024",
    readTime: "7 min",
    image: "https://images.unsplash.com/photo-1561070791-2526d30994b5?q=80&w=2864&auto=format&fit=crop"
  },
  {
    category: "Design Systems",
    title: "Building Scalable Visual Systems for 2025",
    desc: "How to create design systems that grow with your brand.",
    date: "Nov 15, 2024",
    readTime: "6 min",
    image: "https://images.unsplash.com/photo-1586717791821-3f44a563fa4c?q=80&w=2940&auto=format&fit=crop"
  }
];

export function Journal() {
  return (
    <section className="bg-[#F5F5F7] py-40 px-6">
      <div className="max-w-7xl mx-auto">
        
        <FadeUp className="mb-16">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-2">
            <h2 className="text-5xl font-semibold text-[#1d1d1f] tracking-tight">Journal</h2>
            <a href="#" className="text-[#FF5A4F] hover:opacity-80 transition-opacity font-medium">View all</a>
          </div>
          <p className="text-xl text-[#6e6e73]">Thoughts on AI, design, and digital culture.</p>
        </FadeUp>
        
        <div className="grid grid-cols-1 md:grid-cols-5 gap-6">
          
          {/* Featured Post (Large) */}
          <FadeUp delay={0.1} className="md:col-span-3 h-[500px]">
            <div className="w-full h-full rounded-[2rem] overflow-hidden relative cursor-pointer group">
              <img 
                src={posts[0].image} 
                alt={posts[0].title}
                className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
              
              <div className="absolute bottom-0 left-0 p-8 w-full">
                <span className="text-[#FF5A4F] text-xs uppercase tracking-wider font-bold mb-3 block">
                  {posts[0].category}
                </span>
                <h3 className="text-white font-semibold text-2xl md:text-3xl mb-3 tracking-tight">
                  {posts[0].title}
                </h3>
                <p className="text-white/70 mb-4 line-clamp-2">
                  {posts[0].desc}
                </p>
                <div className="flex gap-4 text-white/50 text-xs font-medium">
                  <span>{posts[0].date}</span>
                  <span>{posts[0].readTime} read</span>
                </div>
              </div>
            </div>
          </FadeUp>

          {/* Secondary Posts Stack */}
          <div className="md:col-span-2 flex flex-col gap-6">
            {posts.slice(1).map((post, i) => (
              <FadeUp key={i} delay={0.2 + (i * 0.1)} className="h-[237px]">
                <div className="w-full h-full rounded-[2rem] overflow-hidden relative cursor-pointer group">
                  <img 
                    src={post.image} 
                    alt={post.title}
                    className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
                  
                  <div className="absolute bottom-0 left-0 p-6 w-full">
                    <span className="text-[#FF5A4F] text-xs uppercase tracking-wider font-bold mb-2 block">
                      {post.category}
                    </span>
                    <h3 className="text-white font-semibold text-xl mb-3 tracking-tight line-clamp-2">
                      {post.title}
                    </h3>
                    <div className="flex gap-4 text-white/50 text-xs font-medium">
                      <span>{post.date}</span>
                      <span>{post.readTime} read</span>
                    </div>
                  </div>
                </div>
              </FadeUp>
            ))}
          </div>

        </div>

      </div>
    </section>
  );
}
