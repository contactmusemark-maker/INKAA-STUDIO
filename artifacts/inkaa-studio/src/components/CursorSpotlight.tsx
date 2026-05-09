import { useEffect } from 'react';
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion';

export function CursorSpotlight() {
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const smoothX = useSpring(mouseX, { stiffness: 200, damping: 50 });
  const smoothY = useSpring(mouseY, { stiffness: 200, damping: 50 });

  const x = useTransform(smoothX, (val) => val - 300);
  const y = useTransform(smoothY, (val) => val - 300);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      mouseX.set(e.clientX);
      mouseY.set(e.clientY);
    };

    document.addEventListener('mousemove', handleMouseMove);
    return () => {
      document.removeEventListener('mousemove', handleMouseMove);
    };
  }, [mouseX, mouseY]);

  return (
    <div className="fixed inset-0 pointer-events-none z-30 overflow-hidden">
      <motion.div
        className="absolute top-0 left-0 w-[600px] h-[600px] rounded-full"
        style={{
          x,
          y,
          background: 'radial-gradient(circle, rgba(255,90,79,0.06) 0%, transparent 70%)',
          willChange: 'transform'
        }}
      />
    </div>
  );
}
