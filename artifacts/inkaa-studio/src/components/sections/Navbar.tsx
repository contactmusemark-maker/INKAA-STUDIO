import { motion } from 'framer-motion';

export function Navbar() {
  return (
    <motion.nav 
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
      className="fixed top-0 left-0 right-0 z-50 flex justify-center pt-6 px-4"
    >
      <div className="bg-black/60 backdrop-blur-xl border border-white/5 rounded-b-3xl rounded-t-3xl px-8 py-4 flex items-center gap-8">
        <div className="flex-shrink-0">
          <img src="/inkaa-logo.png" alt="Inkaa Studio" className="h-6 brightness-0 invert" />
        </div>
        <div className="hidden md:flex items-center gap-6 text-sm text-foreground/70">
          <a href="#" className="hover:text-primary transition-colors">Studio</a>
          <a href="#" className="hover:text-primary transition-colors">Collective</a>
          <a href="#" className="hover:text-primary transition-colors">Work</a>
          <a href="#" className="hover:text-primary transition-colors">Systems</a>
          <a href="#" className="hover:text-primary transition-colors">Products</a>
          <a href="#" className="hover:text-primary transition-colors">Journal</a>
        </div>
        <div className="flex-shrink-0">
          <button className="text-sm font-bold hover:text-primary transition-colors">Contact</button>
        </div>
      </div>
    </motion.nav>
  );
}
