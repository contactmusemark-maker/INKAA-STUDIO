import { motion } from 'framer-motion';
import { ArrowUpRight, Instagram, Twitter, Linkedin } from 'lucide-react';

const navLinks = {
  Studio: [
    { label: 'Work', href: '#work' },
    { label: 'Services', href: '#services' },
    { label: 'Process', href: '#process' },
    { label: 'Journal', href: '#journal' },
  ],
  Products: [
    { label: 'Inkaa Space', href: '#ecosystem' },
    { label: 'Inkaa Core', href: '#ecosystem' },
    { label: 'Inkaa Mind', href: '#ecosystem' },
    { label: 'Inkaa Care', href: '#ecosystem' },
  ],
  Connect: [
    { label: 'Instagram', href: 'https://instagram.com', external: true },
    { label: 'Twitter / X', href: 'https://twitter.com', external: true },
    { label: 'LinkedIn', href: 'https://linkedin.com', external: true },
    { label: 'Behance', href: 'https://behance.net', external: true },
  ],
  Legal: [
    { label: 'Privacy', href: '#' },
    { label: 'Terms', href: '#' },
    { label: 'Cookies', href: '#' },
    { label: 'Sitemap', href: '#' },
  ],
};

function smoothScrollTo(id: string) {
  const el = document.querySelector(id);
  if (el) el.scrollIntoView({ behavior: 'smooth' });
}

export function Footer() {
  return (
    <footer id="contact" className="bg-[#080808] relative overflow-hidden">
      {/* ── Top statement ──────────────────────────────────────── */}
      <div className="border-b border-white/[0.06] px-8 md:px-16 py-20 md:py-28">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-start md:items-end justify-between gap-10">
          <div className="max-w-2xl">
            <motion.h2
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
              className="font-semibold text-white tracking-tight leading-[1.0] mb-4"
              style={{ fontSize: 'clamp(40px, 5.5vw, 80px)' }}
            >
              Made with intelligence.<br />
              <span className="text-white/35">Designed with soul.</span>
            </motion.h2>
            <motion.p
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
              className="text-white/40 text-base leading-relaxed max-w-md"
            >
              Inkaa Studio is a premium AI-native creative collective crafting the next generation of digital experiences.
            </motion.p>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-col gap-4 w-full md:w-auto"
          >
            <p className="text-white/60 text-sm font-medium">Stay inspired →</p>
            <form
              className="flex gap-2 w-full md:w-[380px]"
              onSubmit={(e) => e.preventDefault()}
            >
              <input
                type="email"
                placeholder="your@email.com"
                className="flex-1 min-w-0 rounded-full bg-white/5 border border-white/10 px-5 py-3 text-white/90 text-sm placeholder:text-white/25 outline-none focus:border-[#FF5A4F]/50 transition-colors"
              />
              <button
                type="submit"
                className="flex-shrink-0 rounded-full bg-[#FF5A4F] text-white px-5 py-3 text-sm font-medium hover:bg-[#FF8A7A] transition-colors"
              >
                Subscribe
              </button>
            </form>
          </motion.div>
        </div>
      </div>

      {/* ── Navigation grid ───────────────────────────────────── */}
      <div className="px-8 md:px-16 py-16 border-b border-white/[0.06]">
        <div className="max-w-7xl mx-auto grid grid-cols-2 md:grid-cols-5 gap-10">
          {/* Brand column */}
          <div className="col-span-2 md:col-span-1 flex flex-col gap-5">
            <img src="/inkaa-logo.png" alt="Inkaa Studio" className="h-7 brightness-0 invert w-fit" />
            <p className="text-white/30 text-xs leading-relaxed max-w-[140px]">
              A futuristic creative collective.
            </p>
            <div className="flex items-center gap-3 mt-1">
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noopener noreferrer"
                className="w-8 h-8 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-white/40 hover:text-white hover:border-white/25 transition-all"
              >
                <Instagram size={14} />
              </a>
              <a
                href="https://twitter.com"
                target="_blank"
                rel="noopener noreferrer"
                className="w-8 h-8 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-white/40 hover:text-white hover:border-white/25 transition-all"
              >
                <Twitter size={14} />
              </a>
              <a
                href="https://linkedin.com"
                target="_blank"
                rel="noopener noreferrer"
                className="w-8 h-8 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-white/40 hover:text-white hover:border-white/25 transition-all"
              >
                <Linkedin size={14} />
              </a>
            </div>
          </div>

          {/* Nav columns */}
          {(Object.entries(navLinks) as [string, { label: string; href: string; external?: boolean }[]][]).map(([heading, links]) => (
            <div key={heading}>
              <p className="text-white/25 text-[10px] uppercase tracking-[0.22em] font-semibold mb-5">
                {heading}
              </p>
              <div className="flex flex-col gap-3">
                {links.map((link) =>
                  link.external ? (
                    <a
                      key={link.label}
                      href={link.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-white/50 hover:text-white text-sm transition-colors flex items-center gap-1 group"
                    >
                      {link.label}
                      <ArrowUpRight size={11} className="opacity-0 group-hover:opacity-60 transition-opacity" />
                    </a>
                  ) : link.href.startsWith('#') && link.href.length > 1 ? (
                    <button
                      key={link.label}
                      onClick={() => smoothScrollTo(link.href)}
                      className="text-white/50 hover:text-white text-sm transition-colors text-left"
                    >
                      {link.label}
                    </button>
                  ) : (
                    <a
                      key={link.label}
                      href={link.href}
                      className="text-white/50 hover:text-white text-sm transition-colors"
                    >
                      {link.label}
                    </a>
                  )
                )}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* ── Bottom bar ─────────────────────────────────────────── */}
      <div className="px-8 md:px-16 py-6">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row justify-between items-center gap-3">
          <p className="text-white/20 text-xs">© 2026 Inkaa Studio. All rights reserved.</p>
          <div className="flex items-center gap-6 text-white/20 text-xs">
            <span>Designed with intention.</span>
            <span className="w-1 h-1 rounded-full bg-white/20" />
            <span>Built with AI.</span>
          </div>
        </div>
      </div>

      {/* Ambient glow */}
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[600px] h-[200px] bg-[#FF5A4F]/5 blur-[100px] rounded-full pointer-events-none" />
    </footer>
  );
}
