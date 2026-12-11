import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';

export const CustomCursor: React.FC = () => {
  const [mousePosition, setMousePosition] = useState({ x: -100, y: -100 });
  const [cursorType, setCursorType] = useState<'default' | 'pointer' | 'view' | 'drag'>('default');
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    // Only enable on desktop devices with fine pointer
    if (window.matchMedia('(hover: none) or (pointer: coarse)').matches) {
      return;
    }

    const onMouseMove = (e: MouseEvent) => {
      setMousePosition({ x: e.clientX, y: e.clientY });
      if (!isVisible) setIsVisible(true);

      const target = e.target as HTMLElement | null;
      if (!target) return;

      const cursorTarget = target.closest('[data-cursor]') as HTMLElement | null;
      if (cursorTarget) {
        const type = cursorTarget.getAttribute('data-cursor') as any;
        setCursorType(type || 'pointer');
      } else if (target.closest('a, button, input, textarea, select, [role="button"]')) {
        setCursorType('pointer');
      } else {
        setCursorType('default');
      }
    };

    const onMouseLeave = () => setIsVisible(false);
    const onMouseEnter = () => setIsVisible(true);

    window.addEventListener('mousemove', onMouseMove);
    document.addEventListener('mouseleave', onMouseLeave);
    document.addEventListener('mouseenter', onMouseEnter);

    return () => {
      window.removeEventListener('mousemove', onMouseMove);
      document.removeEventListener('mouseleave', onMouseLeave);
      document.removeEventListener('mouseenter', onMouseEnter);
    };
  }, [isVisible]);

  if (!isVisible) return null;

  return (
    <div className="hidden lg:block pointer-events-none fixed inset-0 z-[9998] overflow-hidden">
      {/* Central pinpoint dot */}
      <motion.div
        className="fixed top-0 left-0 w-2 h-2 rounded-full bg-emerald-600 dark:bg-emerald-400 pointer-events-none z-[9999]"
        animate={{
          x: mousePosition.x - 4,
          y: mousePosition.y - 4,
          scale: cursorType === 'view' ? 0 : 1,
        }}
        transition={{
          type: 'spring',
          damping: 30,
          stiffness: 400,
          mass: 0.1,
        }}
      />

      {/* Trailing Outer Ring */}
      <motion.div
        className="fixed top-0 left-0 rounded-full flex items-center justify-center font-mono text-[10px] tracking-wider uppercase font-bold pointer-events-none"
        animate={{
          x: mousePosition.x - (cursorType === 'view' ? 36 : cursorType === 'pointer' ? 24 : 16),
          y: mousePosition.y - (cursorType === 'view' ? 36 : cursorType === 'pointer' ? 24 : 16),
          width: cursorType === 'view' ? 72 : cursorType === 'pointer' ? 48 : 32,
          height: cursorType === 'view' ? 72 : cursorType === 'pointer' ? 48 : 32,
          backgroundColor:
            cursorType === 'view'
              ? 'rgba(5, 150, 105, 0.9)'
              : cursorType === 'pointer'
              ? 'rgba(16, 185, 129, 0.16)'
              : 'rgba(5, 150, 105, 0.05)',
          borderColor:
            cursorType === 'view'
              ? 'rgba(16, 185, 129, 0.9)'
              : cursorType === 'pointer'
              ? 'rgba(5, 150, 105, 0.65)'
              : 'rgba(5, 150, 105, 0.35)',
          borderWidth: cursorType === 'view' ? '2px' : '1px',
          backdropFilter: cursorType === 'view' ? 'blur(4px)' : 'none',
        }}
        transition={{
          type: 'spring',
          damping: 25,
          stiffness: 250,
          mass: 0.2,
        }}
      >
        {cursorType === 'view' && (
          <motion.span
            initial={{ opacity: 0, scale: 0.5 }}
            animate={{ opacity: 1, scale: 1 }}
            className="text-white drop-shadow select-none font-bold tracking-widest text-[11px]"
          >
            VIEW
          </motion.span>
        )}
      </motion.div>
    </div>
  );
};
