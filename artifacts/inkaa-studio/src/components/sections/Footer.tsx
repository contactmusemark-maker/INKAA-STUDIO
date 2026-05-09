export function Footer() {
  return (
    <footer className="w-full bg-[#050505] border-t border-white/5 pt-24 pb-12 px-8">
      <div className="max-w-7xl mx-auto flex flex-col gap-24">
        <div className="flex flex-col md:flex-row justify-between items-start gap-16">
          <div className="flex flex-col gap-6">
            <img src="/inkaa-logo.png" alt="Inkaa Studio" className="h-8 brightness-0 invert w-fit" />
            <p className="text-foreground/50 max-w-sm">A futuristic global creative collective and digital studio.</p>
          </div>
          
          <div className="grid grid-cols-2 md:grid-cols-3 gap-12 lg:gap-24 text-sm">
            <div className="flex flex-col gap-4">
              <h4 className="font-bold text-white">Studio</h4>
              <a href="#" className="text-foreground/60 hover:text-primary transition-colors">Work</a>
              <a href="#" className="text-foreground/60 hover:text-primary transition-colors">Services</a>
              <a href="#" className="text-foreground/60 hover:text-primary transition-colors">Journal</a>
            </div>
            <div className="flex flex-col gap-4">
              <h4 className="font-bold text-white">Products</h4>
              <a href="#" className="text-foreground/60 hover:text-primary transition-colors">Inkaa Space</a>
              <a href="#" className="text-foreground/60 hover:text-primary transition-colors">Inkaa Core</a>
              <a href="#" className="text-foreground/60 hover:text-primary transition-colors">Inkaa Mind</a>
            </div>
            <div className="flex flex-col gap-4">
              <h4 className="font-bold text-white">Social</h4>
              <a href="#" className="text-foreground/60 hover:text-primary transition-colors">Instagram</a>
              <a href="#" className="text-foreground/60 hover:text-primary transition-colors">Twitter / X</a>
              <a href="#" className="text-foreground/60 hover:text-primary transition-colors">LinkedIn</a>
            </div>
          </div>
        </div>
        
        <div className="flex flex-col md:flex-row justify-between items-center gap-6 border-t border-white/5 pt-8 text-sm text-foreground/40">
          <p>© 2025 Inkaa Studio. All rights reserved.</p>
          <div className="flex gap-6">
            <a href="#" className="hover:text-white transition-colors">Privacy</a>
            <a href="#" className="hover:text-white transition-colors">Terms</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
