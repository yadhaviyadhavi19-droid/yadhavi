import React, { useEffect, useState } from 'react';
import { motion, useSpring } from 'motion/react';

export const CursorGlow: React.FC = () => {
  const [isVisible, setIsVisible] = useState(false);
  const [isHoveringClickable, setIsHoveringClickable] = useState(false);

  const springConfig = { damping: 28, stiffness: 220, mass: 0.5 };
  const cursorX = useSpring(-100, springConfig);
  const cursorY = useSpring(-100, springConfig);

  useEffect(() => {
    // Only enable on fine pointer (mouse/trackpad), not touch
    if (window.matchMedia('(pointer: coarse)').matches) {
      return;
    }

    const handleMouseMove = (e: MouseEvent) => {
      cursorX.set(e.clientX);
      cursorY.set(e.clientY);
      if (!isVisible) setIsVisible(true);

      // Check if hovering over clickable element
      const target = e.target as HTMLElement | null;
      if (
        target &&
        (target.tagName === 'BUTTON' ||
          target.tagName === 'A' ||
          target.closest('button') ||
          target.closest('a') ||
          target.getAttribute('role') === 'button' ||
          target.classList.contains('cursor-pointer'))
      ) {
        setIsHoveringClickable(true);
      } else {
        setIsHoveringClickable(false);
      }
    };

    const handleMouseLeave = () => {
      setIsVisible(false);
    };

    window.addEventListener('mousemove', handleMouseMove);
    document.addEventListener('mouseleave', handleMouseLeave);

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      document.removeEventListener('mouseleave', handleMouseLeave);
    };
  }, [cursorX, cursorY, isVisible]);

  if (!isVisible) return null;

  return (
    <div className="fixed inset-0 pointer-events-none z-30 overflow-hidden">
      {/* Outer Soft Quantum Aura */}
      <motion.div
        style={{
          x: cursorX,
          y: cursorY,
          translateX: '-50%',
          translateY: '-50%',
        }}
        className={`fixed rounded-full blur-[70px] transition-all duration-300 ${
          isHoveringClickable
            ? 'w-72 h-72 bg-gradient-to-r from-cyan-400/20 via-sky-400/25 to-purple-500/20 scale-125'
            : 'w-48 h-48 bg-gradient-to-r from-cyan-500/12 via-sky-500/12 to-violet-500/10 scale-100'
        }`}
      />

      {/* Subtle Precision Dot */}
      <motion.div
        style={{
          x: cursorX,
          y: cursorY,
          translateX: '-50%',
          translateY: '-50%',
        }}
        className={`fixed rounded-full border border-cyan-400/40 transition-all duration-200 ${
          isHoveringClickable
            ? 'w-10 h-10 bg-cyan-400/10 scale-110 shadow-[0_0_15px_rgba(34,211,238,0.4)]'
            : 'w-4 h-4 bg-transparent scale-100'
        }`}
      />
    </div>
  );
};
