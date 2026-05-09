export function Footer() {
  return (
    <footer className="bg-[#111827] border-t border-white/5 pt-20 pb-12 px-6">
      <div className="max-w-7xl mx-auto">
        
        <div className="flex flex-col md:flex-row justify-between items-start gap-16 mb-20">
          <div className="flex flex-col gap-2">
            <img src="/inkaa-logo.png" alt="Inkaa Studio" className="h-6 brightness-0 invert w-fit" />
            <h3 className="text-white font-semibold mt-3">Inkaa Studio</h3>
            <p className="text-white/40 text-sm">A futuristic creative collective.</p>
          </div>
          
          <div className="w-full md:w-auto">
            <h4 className="text-white font-semibold mb-3">Stay inspired.</h4>
            <form className="flex gap-2 w-full md:w-[400px]">
              <input 
                type="email" 
                placeholder="your@email.com" 
                className="flex-1 rounded-full bg-white/5 border border-white/10 px-6 py-3 text-white/90 text-sm placeholder:text-white/30 outline-none focus:border-[#FF5A4F]/50 transition-colors"
              />
              <button 
                type="submit"
                className="rounded-full bg-[#FF5A4F] text-white px-6 py-3 text-sm font-medium hover:bg-[#FF8A7A] transition-colors"
              >
                Subscribe
              </button>
            </form>
          </div>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-12 mb-20">
          <div>
            <h4 className="text-white/40 text-xs uppercase tracking-widest font-semibold mb-6">Studio</h4>
            <div className="flex flex-col gap-3">
              <a href="#" className="text-white/70 hover:text-white text-sm transition-colors">Work</a>
              <a href="#" className="text-white/70 hover:text-white text-sm transition-colors">Services</a>
              <a href="#" className="text-white/70 hover:text-white text-sm transition-colors">Journal</a>
              <a href="#" className="text-white/70 hover:text-white text-sm transition-colors">Process</a>
            </div>
          </div>
          
          <div>
            <h4 className="text-white/40 text-xs uppercase tracking-widest font-semibold mb-6">Products</h4>
            <div className="flex flex-col gap-3">
              <a href="#" className="text-white/70 hover:text-white text-sm transition-colors">Inkaa Space</a>
              <a href="#" className="text-white/70 hover:text-white text-sm transition-colors">Inkaa Core</a>
              <a href="#" className="text-white/70 hover:text-white text-sm transition-colors">Inkaa Mind</a>
              <a href="#" className="text-white/70 hover:text-white text-sm transition-colors">Inkaa Care</a>
            </div>
          </div>

          <div>
            <h4 className="text-white/40 text-xs uppercase tracking-widest font-semibold mb-6">Connect</h4>
            <div className="flex flex-col gap-3">
              <a href="#" className="text-white/70 hover:text-white text-sm transition-colors">Instagram</a>
              <a href="#" className="text-white/70 hover:text-white text-sm transition-colors">Twitter</a>
              <a href="#" className="text-white/70 hover:text-white text-sm transition-colors">LinkedIn</a>
              <a href="#" className="text-white/70 hover:text-white text-sm transition-colors">Behance</a>
            </div>
          </div>

          <div>
            <h4 className="text-white/40 text-xs uppercase tracking-widest font-semibold mb-6">Legal</h4>
            <div className="flex flex-col gap-3">
              <a href="#" className="text-white/70 hover:text-white text-sm transition-colors">Privacy</a>
              <a href="#" className="text-white/70 hover:text-white text-sm transition-colors">Terms</a>
              <a href="#" className="text-white/70 hover:text-white text-sm transition-colors">Cookies</a>
              <a href="#" className="text-white/70 hover:text-white text-sm transition-colors">Sitemap</a>
            </div>
          </div>
        </div>

        <div className="flex flex-col sm:flex-row justify-between items-center gap-4 border-t border-white/5 pt-8 text-white/30 text-xs">
          <p>© 2025 Inkaa Studio. All rights reserved.</p>
          <p>Designed with intention.</p>
        </div>

      </div>
    </footer>
  );
}
