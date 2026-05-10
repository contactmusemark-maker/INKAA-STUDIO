import { AppleReveal, appleRevealItem, ScaleOnScroll } from '@/components/animations';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';

const V1 = 'https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260406_133058_0504132a-0cf3-4450-a370-8ea3b05c95d4.mp4';
const V2 = 'https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260405_171521_25968ba2-b594-4b32-aab7-f6b69398a6fa.mp4';
const V3 = 'https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260314_131748_f2ca2a28-fed7-44c8-b9a9-bd9acdd5ec31.mp4';

function smoothScrollTo(id: string) {
  const el = document.querySelector(id);
  if (el) el.scrollIntoView({ behavior: 'smooth' });
}

const features = [
  {
    eyebrow: 'Visual Intelligence',
    title: 'Visual worlds designed for emotional impact.',
    desc: "We craft immersive visual systems that don't just look beautiful — they feel inevitable. Every gradient, every shadow, every frame serves a purpose.",
    video: V1,
    align: 'right',
    specs: ['50+ templates', 'Real-time AI', 'Cross-platform'],
    cta: { label: 'See our work', target: '#work' },
  },
  {
    eyebrow: 'AI Creative Engine',
    title: 'Intelligence that amplifies human creativity.',
    desc: "Our AI systems don't replace creative judgment — they accelerate it. Intelligent visual generation, cinematic prompt systems, AI-assisted creative workflows.",
    video: V2,
    align: 'left',
    specs: ['Generative Models', 'Context Aware', 'Auto-optimization'],
    cta: { label: 'Explore the ecosystem', target: '#ecosystem' },
  },
  {
    eyebrow: 'Immersive Motion',
    title: 'Motion that feels like memory.',
    desc: 'Cinematic animations, fluid interactions, motion storytelling, immersive transitions. Every movement has intention, every transition has emotion.',
    video: V3,
    align: 'right',
    specs: ['60fps Physics', 'Spring Animations', 'Scroll Driven'],
    cta: { label: 'Start a project', target: '#contact' },
  },
];

export function Features() {
  return (
    <section id="features" className="w-full bg-white">
      {features.map((feature, i) => (
        <div
          key={i}
          className="py-32 md:py-40 px-6 min-h-screen flex items-center border-t border-gray-100"
        >
          <div className="max-w-7xl mx-auto w-full grid grid-cols-1 md:grid-cols-2 gap-16 md:gap-24 items-center">

            {/* Text */}
            <div className={`flex flex-col ${feature.align === 'left' ? 'md:order-last' : ''}`}>
              <AppleReveal className="flex flex-col items-start">
                <motion.span
                  variants={appleRevealItem}
                  className="text-[#FF5A4F] text-sm font-semibold tracking-widest uppercase block mb-6"
                >
                  {feature.eyebrow}
                </motion.span>
                <motion.h3
                  variants={appleRevealItem}
                  className="text-4xl md:text-5xl font-semibold text-[#111827] tracking-tight leading-tight mb-6"
                >
                  {feature.title}
                </motion.h3>
                <motion.p
                  variants={appleRevealItem}
                  className="text-lg text-[#6B7280] leading-relaxed mb-8"
                >
                  {feature.desc}
                </motion.p>
                <motion.button
                  variants={appleRevealItem}
                  onClick={() => smoothScrollTo(feature.cta.target)}
                  className="inline-flex items-center gap-2 text-[#FF5A4F] font-semibold hover:opacity-80 transition-opacity mb-12"
                >
                  {feature.cta.label} <ArrowRight size={18} />
                </motion.button>
                <motion.div
                  variants={appleRevealItem}
                  className="flex items-center divide-x divide-gray-200 w-full"
                >
                  {feature.specs.map((spec, sIdx) => (
                    <div
                      key={sIdx}
                      className={`px-4 text-xs font-medium text-gray-500 uppercase tracking-wide ${sIdx === 0 ? 'pl-0' : ''}`}
                    >
                      {spec}
                    </div>
                  ))}
                </motion.div>
              </AppleReveal>
            </div>

            {/* Video */}
            <div
              className={`rounded-[2rem] overflow-hidden h-[400px] md:h-[520px] shadow-2xl relative bg-[#111] ${feature.align === 'left' ? 'md:order-first' : ''}`}
            >
              <ScaleOnScroll className="w-full h-full">
                <video
                  autoPlay
                  muted
                  loop
                  playsInline
                  className="w-full h-full object-cover"
                >
                  <source src={feature.video} type="video/mp4" />
                </video>
              </ScaleOnScroll>
            </div>

          </div>
        </div>
      ))}
    </section>
  );
}
