import React, { useEffect, useState, useRef } from 'react';

export default function CustomCursor() {
  const [position, setPosition] = useState({ x: 0, y: 0 });
  const [trail, setTrail] = useState({ x: 0, y: 0 });
  const [isHovered, setIsHovered] = useState(false);
  const [isVisible, setIsVisible] = useState(false);
  const [isMobile, setIsMobile] = useState(true);

  const requestRef = useRef<number | null>(null);
  const targetRef = useRef({ x: 0, y: 0 });
  const currentRef = useRef({ x: 0, y: 0 });

  useEffect(() => {
    // Check if device is mobile or has touch capabilities
    const checkDevice = () => {
      const hasTouch = 'ontouchstart' in window || navigator.maxTouchPoints > 0;
      setIsMobile(hasTouch);
    };

    checkDevice();
    window.addEventListener('resize', checkDevice);

    if (isMobile) return;

    const handleMouseMove = (e: MouseEvent) => {
      targetRef.current = { x: e.clientX, y: e.clientY };
      setPosition({ x: e.clientX, y: e.clientY });
      if (!isVisible) setIsVisible(true);
    };

    const handleMouseLeave = () => {
      setIsVisible(false);
    };

    const handleMouseEnter = () => {
      setIsVisible(true);
    };

    // Smooth trail calculation
    const updateTrail = () => {
      const ease = 0.15; // Delay factor
      currentRef.current.x += (targetRef.current.x - currentRef.current.x) * ease;
      currentRef.current.y += (targetRef.current.y - currentRef.current.y) * ease;
      setTrail({ x: currentRef.current.x, y: currentRef.current.y });
      requestRef.current = requestAnimationFrame(updateTrail);
    };

    // Hook up hovers
    const addHoverEvents = () => {
      const interactives = document.querySelectorAll('a, button, input, textarea, [role="button"], .interactive-hover');
      interactives.forEach((el) => {
        el.addEventListener('mouseenter', () => setIsHovered(true));
        el.addEventListener('mouseleave', () => setIsHovered(false));
      });
    };

    window.addEventListener('mousemove', handleMouseMove);
    document.addEventListener('mouseleave', handleMouseLeave);
    document.addEventListener('mouseenter', handleMouseEnter);
    
    // Periodically re-bind event listeners to catch newly mounted interactive elements
    const interval = setInterval(addHoverEvents, 1000);
    addHoverEvents();

    requestRef.current = requestAnimationFrame(updateTrail);

    return () => {
      window.removeEventListener('resize', checkDevice);
      window.removeEventListener('mousemove', handleMouseMove);
      document.removeEventListener('mouseleave', handleMouseLeave);
      document.removeEventListener('mouseenter', handleMouseEnter);
      if (requestRef.current) cancelAnimationFrame(requestRef.current);
      clearInterval(interval);
    };
  }, [isMobile, isVisible]);

  if (isMobile || !isVisible) return null;

  return (
    <>
      {/* Central dot */}
      <div
        id="custom-cursor-dot"
        className="fixed top-0 left-0 w-2 h-2 rounded-full pointer-events-none z-50 bg-emerald-400 mix-blend-screen transition-transform duration-100 ease-out -translate-x-1/2 -translate-y-1/2"
        style={{
          left: `${position.x}px`,
          top: `${position.y}px`,
          transform: `translate(-50%, -50%) scale(${isHovered ? 2 : 1})`,
        }}
      />
      {/* Outer lagged ring */}
      <div
        id="custom-cursor-ring"
        className="fixed top-0 left-0 rounded-full pointer-events-none z-50 mix-blend-screen -translate-x-1/2 -translate-y-1/2 transition-all duration-150 ease-out"
        style={{
          left: `${trail.x}px`,
          top: `${trail.y}px`,
          width: isHovered ? '56px' : '32px',
          height: isHovered ? '56px' : '32px',
          border: isHovered ? '2px solid rgba(245, 158, 11, 0.6)' : '1.5px solid rgba(16, 185, 129, 0.4)',
          backgroundColor: isHovered ? 'rgba(16, 185, 129, 0.1)' : 'transparent',
          boxShadow: isHovered 
            ? '0 0 16px rgba(16, 185, 129, 0.4), inset 0 0 8px rgba(245, 158, 11, 0.2)' 
            : '0 0 8px rgba(16, 185, 129, 0.15)',
          transform: 'translate(-50%, -50%)',
        }}
      />
    </>
  );
}
