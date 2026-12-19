import React, { useEffect, useRef, useState } from 'react';

const MAX_DIST = 130;
const MAX_DIST_SQ = MAX_DIST * MAX_DIST;

/**
 * InteractiveBackground
 * GPU-accelerated canvas background with subtle floating tech nodes & particles on desktop.
 * Uses a lightweight static CSS dot-grid & radial gradients on mobile / reduced-motion devices.
 */
export default function InteractiveBackground() {
  const canvasRef = useRef(null);
  const [enableCanvas, setEnableCanvas] = useState(false);

  useEffect(() => {
    const desktopQuery = window.matchMedia('(min-width: 768px) and (pointer: fine)');
    const reducedMotionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');

    const updateMode = () => {
      setEnableCanvas(desktopQuery.matches && !reducedMotionQuery.matches);
    };

    updateMode();
    desktopQuery.addEventListener?.('change', updateMode);
    reducedMotionQuery.addEventListener?.('change', updateMode);

    return () => {
      desktopQuery.removeEventListener?.('change', updateMode);
      reducedMotionQuery.removeEventListener?.('change', updateMode);
    };
  }, []);

  useEffect(() => {
    if (!enableCanvas) return;

    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationFrameId = null;
    let resizeTimeout = null;
    let isRunning = !document.hidden;
    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    const handleResize = () => {
      if (resizeTimeout) clearTimeout(resizeTimeout);
      resizeTimeout = setTimeout(() => {
        const nextWidth = window.innerWidth;
        const nextHeight = window.innerHeight;
        if (nextWidth === width && Math.abs(nextHeight - height) < 120) return;

        width = canvas.width = nextWidth;
        height = canvas.height = nextHeight;

        particles.forEach((p) => {
          if (p.x > width) p.x = Math.random() * width;
          if (p.y > height) p.y = Math.random() * height;
        });
      }, 150);
    };

    // Generate particles
    const particleCount = Math.min(Math.floor((width * height) / 22000), 55);
    const particles = [];

    for (let i = 0; i < particleCount; i++) {
      particles.push({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * 0.45,
        vy: (Math.random() - 0.5) * 0.45,
        radius: Math.random() * 2 + 1,
        // 80% steel blue, 20% cream gold
        isAccent: Math.random() > 0.8,
      });
    }

    const draw = () => {
      if (!isRunning) return;

      ctx.clearRect(0, 0, width, height);

      // Draw subtle connections using squared distance first to avoid unnecessary Math.sqrt
      ctx.lineWidth = 0.8;
      for (let i = 0; i < particles.length; i++) {
        const p1 = particles[i];
        for (let j = i + 1; j < particles.length; j++) {
          const p2 = particles[j];
          const dx = p1.x - p2.x;
          const dy = p1.y - p2.y;
          const distSq = dx * dx + dy * dy;

          if (distSq < MAX_DIST_SQ) {
            const dist = Math.sqrt(distSq);
            const alpha = (1 - dist / MAX_DIST) * 0.12;
            ctx.beginPath();
            ctx.moveTo(p1.x, p1.y);
            ctx.lineTo(p2.x, p2.y);
            ctx.strokeStyle = `rgba(34, 57, 111, ${alpha})`;
            ctx.stroke();
          }
        }
      }

      // Draw particles
      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];
        p.x += p.vx;
        p.y += p.vy;

        if (p.x < 0) p.x = width;
        if (p.x > width) p.x = 0;
        if (p.y < 0) p.y = height;
        if (p.y > height) p.y = 0;

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
        ctx.fillStyle = p.isAccent
          ? 'rgba(252, 241, 208, 0.4)'
          : 'rgba(34, 57, 111, 0.5)';
        ctx.fill();
      }

      animationFrameId = requestAnimationFrame(draw);
    };

    const handleVisibilityChange = () => {
      if (document.hidden) {
        isRunning = false;
        if (animationFrameId) {
          cancelAnimationFrame(animationFrameId);
          animationFrameId = null;
        }
      } else if (!isRunning) {
        isRunning = true;
        animationFrameId = requestAnimationFrame(draw);
      }
    };

    window.addEventListener('resize', handleResize, { passive: true });
    document.addEventListener('visibilitychange', handleVisibilityChange);

    if (isRunning) {
      draw();
    }

    return () => {
      isRunning = false;
      if (resizeTimeout) clearTimeout(resizeTimeout);
      window.removeEventListener('resize', handleResize);
      document.removeEventListener('visibilitychange', handleVisibilityChange);
      if (animationFrameId) cancelAnimationFrame(animationFrameId);
    };
  }, [enableCanvas]);

  return (
    <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden bg-tech-grid">
      {/* Lightweight radial-gradient ambient glow on mobile (zero filter: blur cost) */}
      <div
        className="md:hidden absolute inset-0 pointer-events-none"
        style={{
          background:
            'radial-gradient(circle at 25% 25%, rgba(34, 57, 111, 0.28) 0%, transparent 45%), radial-gradient(circle at 75% 68%, rgba(252, 241, 208, 0.06) 0%, transparent 40%)',
        }}
      />

      {/* Full ambient glow + animated canvas on desktop only */}
      <div className="hidden md:block absolute top-1/4 left-1/4 w-96 h-96 bg-[#22396F]/15 rounded-full blur-3xl -translate-x-1/2 -translate-y-1/2 pointer-events-none" />
      <div className="hidden md:block absolute bottom-1/3 right-1/4 w-96 h-96 bg-[#FCF1D0]/5 rounded-full blur-3xl translate-x-1/2 pointer-events-none" />
      {enableCanvas && (
        <canvas ref={canvasRef} className="absolute inset-0 block w-full h-full opacity-60" />
      )}
    </div>
  );
}
