import { Navbar } from '@/components/sections/Navbar';
import { Hero } from '@/components/sections/Hero';
import { About } from '@/components/sections/About';
import { StatsMarquee } from '@/components/sections/StatsMarquee';
import { Features } from '@/components/sections/Features';
import { WorkShowcase } from '@/components/sections/WorkShowcase';
import { StickyFeatureReveal } from '@/components/sections/StickyFeatureReveal';
import { ProductsEcosystem } from '@/components/sections/ProductsEcosystem';
import { Services } from '@/components/sections/Services';
import { ProcessTimeline } from '@/components/sections/ProcessTimeline';
import { Journal } from '@/components/sections/Journal';
import { Testimonials } from '@/components/sections/Testimonials';
import { CTA } from '@/components/sections/CTA';
import { Footer } from '@/components/sections/Footer';
import { CursorSpotlight } from '@/components/CursorSpotlight';

export function Home() {
  return (
    <main className="w-full bg-white" style={{ position: 'relative' }}>
      <CursorSpotlight />
      <Navbar />
      <Hero />
      <About />
      <StatsMarquee />
      <Features />
      <WorkShowcase />
      <StickyFeatureReveal />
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
