'use client';

import { useEffect, useRef } from 'react';

export default function CustomCursor() {
  const cursorRef = useRef(null);
  const posRef = useRef({ x: 0, y: 0 });
  const mouseRef = useRef({ x: 0, y: 0 });
  const isHoveringRef = useRef(false);

  useEffect(() => {
    const handleMouseMove = (e) => {
      mouseRef.current = { x: e.clientX, y: e.clientY };
      const target = e.target;
      const isInteractive =
        target.closest('a') ||
        target.closest('button') ||
        target.closest('[data-interactive]');
      
      if (isHoveringRef.current !== !!isInteractive) {
        isHoveringRef.current = !!isInteractive;
        updateCursorStyle();
      }
    };

    const handleMouseLeave = () => {
      if (isHoveringRef.current) {
        isHoveringRef.current = false;
        updateCursorStyle();
      }
    };

    const updateCursorStyle = () => {
      if (cursorRef.current) {
        if (isHoveringRef.current) {
          cursorRef.current.style.width = '36px';
          cursorRef.current.style.height = '36px';
          cursorRef.current.style.background = 'transparent';
          cursorRef.current.style.border = '1.5px solid #3b82f6';
          cursorRef.current.style.borderRadius = '0px';
          cursorRef.current.style.boxShadow = '0 0 20px rgba(59, 130, 246, 0.4), inset 0 0 8px rgba(59, 130, 246, 0.15)';
        } else {
          cursorRef.current.style.width = '16px';
          cursorRef.current.style.height = '16px';
          cursorRef.current.style.background = 'radial-gradient(circle, #3b82f6 0%, rgba(59,130,246,0.3) 60%, transparent 100%)';
          cursorRef.current.style.border = 'none';
          cursorRef.current.style.borderRadius = '50%';
          cursorRef.current.style.boxShadow = '0 0 12px rgba(59, 130, 246, 0.5)';
        }
      }
    };

    let animationId;
    const animate = () => {
      const { x: currentX, y: currentY } = posRef.current;
      const { x: targetX, y: targetY } = mouseRef.current;
      
      posRef.current.x = currentX + (targetX - currentX) * 0.15;
      posRef.current.y = currentY + (targetY - currentY) * 0.15;
      
      if (cursorRef.current) {
        cursorRef.current.style.left = posRef.current.x + 'px';
        cursorRef.current.style.top = posRef.current.y + 'px';
      }
      
      animationId = requestAnimationFrame(animate);
    };

    window.addEventListener('mousemove', handleMouseMove);
    window.addEventListener('mouseleave', handleMouseLeave);
    animationId = requestAnimationFrame(animate);

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mouseleave', handleMouseLeave);
      cancelAnimationFrame(animationId);
    };
  }, []);

  return (
    <>
      {/* Main cursor dot */}
      <div
        ref={cursorRef}
        className="fixed pointer-events-none z-50"
        style={{
          transform: 'translate(-50%, -50%)',
          transition: 'width 0.2s, height 0.2s, background 0.2s, border 0.2s, box-shadow 0.2s',
          mixBlendMode: 'screen',
        }}
      />
    </>
  );
}
