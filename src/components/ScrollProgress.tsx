import React from 'react';
import { motion, useScroll, useSpring } from 'framer-motion';

export const ScrollProgress: React.FC = () => {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001
  });

  return (
    <div className="fixed top-0 left-0 right-0 h-[3px] z-[9990] bg-transparent pointer-events-none">
      <motion.div
        className="h-full bg-gradient-to-r from-purple-600 via-blue-500 to-cyan-400 origin-left shadow-[0_0_12px_rgba(124,58,237,0.8)]"
        style={{ scaleX }}
      />
    </div>
  );
};
