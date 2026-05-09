import { Navbar } from '@/components/sections/Navbar';
import { Hero } from '@/components/sections/Hero';
import { About } from '@/components/sections/About';
import { Features } from '@/components/sections/Features';
import { WorkShowcase } from '@/components/sections/WorkShowcase';
import { ProductsEcosystem } from '@/components/sections/ProductsEcosystem';
import { Services } from '@/components/sections/Services';
import { ProcessTimeline } from '@/components/sections/ProcessTimeline';
import { Journal } from '@/components/sections/Journal';
import { Testimonials } from '@/components/sections/Testimonials';
import { CTA } from '@/components/sections/CTA';
import { Footer } from '@/components/sections/Footer';

export function Home() {
  return (
    <main className="w-full bg-[#FFF3F2]" style={{ position: 'relative' }}>
      <Navbar />
      <Hero />
      <About />
      <Features />
      <WorkShowcase />
      <ProductsEcosystem />
      <Services />
      <ProcessTimeline />
      <Journal />
      <Testimonials />
      <CTA />
      <Footer />
    </main>
  );
}
