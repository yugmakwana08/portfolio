import React, { useEffect, useRef, useState } from 'react';

interface Particle {
  x: number;
  y: number;
  size: number;
  speedX: number;
  speedY: number;
  color: string;
  opacity: number;
  life: number;
  maxLife: number;
}

export default function BackgroundFX() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [mouse, setMouse] = useState({ x: 0, y: 0 });
  const [isLowPower, setIsLowPower] = useState(false);

  useEffect(() => {
    // Basic performance checks
    if (typeof window !== 'undefined') {
      const isMobile = window.innerWidth < 768 || navigator.maxTouchPoints > 0;
      setIsLowPower(isMobile);
    }

    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationFrameId: number;
    let particles: Particle[] = [];

    const resizeCanvas = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };

    resizeCanvas();
    window.addEventListener('resize', resizeCanvas);

    // Track mouse coordinates relative to viewport
    const handleMouseMove = (e: MouseEvent) => {
      setMouse({ x: e.clientX, y: e.clientY });
    };
    window.addEventListener('mousemove', handleMouseMove);

    // Particle colors: Emerald & Amber Gold Embers
    const colors = [
      'rgba(16, 185, 129, ',  // Emerald
      'rgba(5,  150, 105, ',  // Deep Emerald
      'rgba(245, 158, 11, ',  // Amber
      'rgba(251, 191, 36, ',  // Light Gold
      'rgba(239, 68,  68, ',  // Subtle Red Ember
    ];

    const createParticle = (x: number, y: number, isInitial = false): Particle => {
      const size = Math.random() * 2.5 + 0.5;
      const maxLife = Math.random() * 200 + 100;
      return {
        x: x || Math.random() * canvas.width,
        y: y || (isInitial ? Math.random() * canvas.height : canvas.height + 20),
        size,
        speedX: (Math.random() - 0.5) * 0.4,
        speedY: -(Math.random() * 0.8 + 0.2), // Rising slowly
        color: colors[Math.floor(Math.random() * colors.length)],
        opacity: Math.random() * 0.5 + 0.1,
        life: isInitial ? Math.random() * maxLife : 0,
        maxLife,
      };
    };

    // Initialize particles
    const maxParticles = isLowPower ? 30 : 100;
    for (let i = 0; i < maxParticles; i++) {
      particles.push(createParticle(0, 0, true));
    }

    const drawBackground = () => {
      // Clear canvas
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      // Draw subtle ambient glow spots (mesh effect)
      // Spot 1: Emerald glow bottom-left
      let grad1 = ctx.createRadialGradient(
        0, canvas.height, 10,
        0, canvas.height, Math.max(canvas.width, canvas.height) * 0.6
      );
      grad1.addColorStop(0, 'rgba(6, 95, 70, 0.15)');
      grad1.addColorStop(0.5, 'rgba(16, 185, 129, 0.05)');
      grad1.addColorStop(1, 'rgba(0, 0, 0, 0)');
      ctx.fillStyle = grad1;
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      // Spot 2: Gold/Amber glow top-right
      let grad2 = ctx.createRadialGradient(
        canvas.width, 0, 10,
        canvas.width, 0, Math.max(canvas.width, canvas.height) * 0.7
      );
      grad2.addColorStop(0, 'rgba(217, 119, 6, 0.1)');
      grad2.addColorStop(0.5, 'rgba(245, 158, 11, 0.03)');
      grad2.addColorStop(1, 'rgba(0, 0, 0, 0)');
      ctx.fillStyle = grad2;
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      // Spot 3: Follows mouse with subtle delay
      if (!isLowPower) {
        let gradMouse = ctx.createRadialGradient(
          mouse.x, mouse.y, 0,
          mouse.x, mouse.y, 350
        );
        gradMouse.addColorStop(0, 'rgba(16, 185, 129, 0.06)');
        gradMouse.addColorStop(0.5, 'rgba(245, 158, 11, 0.02)');
        gradMouse.addColorStop(1, 'rgba(0, 0, 0, 0)');
        ctx.fillStyle = gradMouse;
        ctx.fillRect(0, 0, canvas.width, canvas.height);
      }
    };

    const animate = () => {
      drawBackground();

      // Update and draw particles
      particles.forEach((p, index) => {
        p.life++;
        p.x += p.x < mouse.x ? p.speedX + 0.05 : p.speedX - 0.05; // Gentle pull toward cursor
        p.y += p.speedY;
        
        // Flicker effect
        const opacityFlicker = Math.sin(p.life * 0.05) * 0.1;
        const currentOpacity = Math.max(0.01, Math.min(1, p.opacity + opacityFlicker) * (1 - p.life / p.maxLife));

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.fillStyle = p.color + currentOpacity + ')';
        
        // Glow on gold/amber particles
        if (p.color.includes('245') || p.color.includes('251')) {
          ctx.shadowBlur = 6;
          ctx.shadowColor = 'rgba(245, 158, 11, 0.8)';
        } else {
          ctx.shadowBlur = 4;
          ctx.shadowColor = 'rgba(16, 185, 129, 0.6)';
        }
        
        ctx.fill();
        ctx.shadowBlur = 0; // Reset shadow

        // Recycle dead or off-screen particles
        if (p.life >= p.maxLife || p.y < -10 || p.x < -10 || p.x > canvas.width + 10) {
          particles[index] = createParticle(Math.random() * canvas.width, canvas.height + 20);
        }
      });

      animationFrameId = requestAnimationFrame(animate);
    };

    animate();

    return () => {
      window.removeEventListener('resize', resizeCanvas);
      window.removeEventListener('mousemove', handleMouseMove);
      cancelAnimationFrame(animationFrameId);
    };
  }, [mouse, isLowPower]);

  return (
    <div id="background-container" className="fixed inset-0 w-full h-full -z-10 bg-[#040706] overflow-hidden select-none">
      {/* Cinematic grid overlay */}
      <div 
        id="bg-grid-overlay" 
        className="absolute inset-0 bg-[radial-gradient(ellipse_80%_80%_at_50%_-20%,rgba(16,185,129,0.08),rgba(0,0,0,0))]" 
      />
      
      {/* High-fidelity CRT/noise micro-texture grain */}
      <div 
        id="bg-noise" 
        className="absolute inset-0 opacity-[0.02] mix-blend-overlay pointer-events-none"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.8' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)'/%3E%3C/svg%3E")`,
        }}
      />

      <canvas 
        ref={canvasRef} 
        className="absolute inset-0 w-full h-full block pointer-events-none" 
      />
    </div>
  );
}
