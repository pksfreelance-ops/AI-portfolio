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
        className="h-full bg-gradient-to-r from-emerald-600 via-emerald-500 to-teal-500 dark:from-emerald-500 dark:via-teal-400 dark:to-cyan-400 origin-left shadow-[0_0_12px_rgba(5,150,105,0.5)] dark:shadow-[0_0_12px_rgba(16,185,129,0.7)]"
        style={{ scaleX }}
      />
    </div>
  );
};
