export function Footer() {
  return (
    <footer className="w-full bg-[#111827] pt-24 pb-12 px-8 text-white">
      <div className="max-w-7xl mx-auto flex flex-col gap-24">
        <div className="flex flex-col md:flex-row justify-between items-start gap-16">
          <div className="flex flex-col gap-6">
            <img src="/inkaa-logo.png" alt="Inkaa Studio" className="h-8 brightness-0 invert w-fit" />
            <p className="text-gray-400 max-w-sm">A futuristic global creative collective and digital studio.</p>
          </div>
          
          <div className="grid grid-cols-2 md:grid-cols-3 gap-12 lg:gap-24 text-sm">
            <div className="flex flex-col gap-4">
              <h4 className="font-bold text-white">Studio</h4>
              <a href="#" className="text-gray-400 hover:text-[#FF5A4F] transition-colors">Work</a>
              <a href="#" className="text-gray-400 hover:text-[#FF5A4F] transition-colors">Services</a>
              <a href="#" className="text-gray-400 hover:text-[#FF5A4F] transition-colors">Journal</a>
            </div>
            <div className="flex flex-col gap-4">
              <h4 className="font-bold text-white">Products</h4>
              <a href="#" className="text-gray-400 hover:text-[#FF5A4F] transition-colors">Inkaa Space</a>
              <a href="#" className="text-gray-400 hover:text-[#FF5A4F] transition-colors">Inkaa Core</a>
              <a href="#" className="text-gray-400 hover:text-[#FF5A4F] transition-colors">Inkaa Mind</a>
            </div>
            <div className="flex flex-col gap-4">
              <h4 className="font-bold text-white">Social</h4>
              <a href="#" className="text-gray-400 hover:text-[#FF5A4F] transition-colors">Instagram</a>
              <a href="#" className="text-gray-400 hover:text-[#FF5A4F] transition-colors">Twitter / X</a>
              <a href="#" className="text-gray-400 hover:text-[#FF5A4F] transition-colors">LinkedIn</a>
            </div>
          </div>
        </div>
        
        <div className="flex flex-col md:flex-row justify-between items-center gap-6 border-t border-white/10 pt-8 text-sm text-gray-500">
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
