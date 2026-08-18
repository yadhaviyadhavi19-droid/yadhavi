import React, { useEffect, useRef } from 'react';

interface Particle {
  x: number;
  y: number;
  size: number;
  speedX: number;
  speedY: number;
  color: string;
  alpha: number;
  maxAlpha: number;
  pulseSpeed: number;
  depth: number; // 0.05 (deepest background) to 0.6 (foreground dust)
}

interface ShootingStar {
  x: number;
  y: number;
  length: number;
  speed: number;
  angle: number;
  opacity: number;
  active: boolean;
}

export const CosmicBackground: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const mouseRef = useRef<{ x: number; y: number; active: boolean }>({ x: 0, y: 0, active: false });
  const scrollRef = useRef<{ current: number; target: number }>({ current: 0, target: 0 });
  const orb1Ref = useRef<HTMLDivElement | null>(null);
  const orb2Ref = useRef<HTMLDivElement | null>(null);
  const orb3Ref = useRef<HTMLDivElement | null>(null);
  const gridRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationFrameId: number;
    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    const handleResize = () => {
      if (!canvas) return;
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };

    const handleScroll = () => {
      scrollRef.current.target = window.scrollY || window.pageYOffset || 0;
    };

    window.addEventListener('resize', handleResize);
    window.addEventListener('scroll', handleScroll, { passive: true });

    const handleMouseMove = (e: MouseEvent) => {
      mouseRef.current = {
        x: e.clientX,
        y: e.clientY,
        active: true,
      };
    };

    const handleMouseLeave = () => {
      mouseRef.current.active = false;
    };

    window.addEventListener('mousemove', handleMouseMove);
    window.addEventListener('mouseleave', handleMouseLeave);

    // Create layered stars with multi-plane depth
    const particleCount = Math.min(140, Math.floor((width * height) / 10000));
    const particles: Particle[] = [];
    const colors = ['#38bdf8', '#818cf8', '#c084fc', '#ffffff', '#22d3ee'];

    for (let i = 0; i < particleCount; i++) {
      const maxAlpha = Math.random() * 0.7 + 0.3;
      // 3 Depth tiers: 60% deep (slowest), 30% mid, 10% near (fastest)
      const randDepth = Math.random();
      let depth = 0.08;
      if (randDepth > 0.6) depth = 0.22;
      if (randDepth > 0.9) depth = 0.48;

      particles.push({
        x: Math.random() * width,
        y: Math.random() * height,
        size: depth > 0.3 ? Math.random() * 2.2 + 1.2 : Math.random() * 1.5 + 0.5,
        speedX: (Math.random() - 0.5) * 0.2,
        speedY: (Math.random() - 0.5) * 0.2,
        color: colors[Math.floor(Math.random() * colors.length)],
        alpha: Math.random() * maxAlpha,
        maxAlpha,
        pulseSpeed: (Math.random() * 0.02 + 0.005) * (Math.random() > 0.5 ? 1 : -1),
        depth,
      });
    }

    // Shooting stars
    const shootingStars: ShootingStar[] = [];
    const createShootingStar = () => {
      if (Math.random() < 0.015 && shootingStars.length < 3) {
        shootingStars.push({
          x: Math.random() * width * 0.8,
          y: Math.random() * height * 0.4,
          length: Math.random() * 80 + 40,
          speed: Math.random() * 8 + 6,
          angle: Math.PI / 4 + (Math.random() - 0.5) * 0.2,
          opacity: 1,
          active: true,
        });
      }
    };

    let time = 0;

    const render = () => {
      time += 0.01;

      // Smooth scroll lerp for fluid 60fps parallax
      scrollRef.current.current += (scrollRef.current.target - scrollRef.current.current) * 0.08;
      const smoothScroll = scrollRef.current.current;

      // Update background ambient orbs and grid parallax
      if (orb1Ref.current) {
        orb1Ref.current.style.transform = `translate3d(0, ${smoothScroll * 0.12}px, 0)`;
      }
      if (orb2Ref.current) {
        orb2Ref.current.style.transform = `translate3d(0, ${-smoothScroll * 0.08}px, 0)`;
      }
      if (orb3Ref.current) {
        orb3Ref.current.style.transform = `translate3d(0, ${smoothScroll * 0.18}px, 0)`;
      }
      if (gridRef.current) {
        gridRef.current.style.transform = `translate3d(0, ${(smoothScroll * 0.06) % 60}px, 0)`;
      }

      ctx.clearRect(0, 0, width, height);

      // Deep space nebula background (slowest layer - 0.03x scroll)
      const nebulaOffsetY = (smoothScroll * 0.03) % height;
      const grad = ctx.createRadialGradient(
        width * 0.3 + Math.sin(time * 0.3) * 60,
        height * 0.4 + Math.cos(time * 0.2) * 50 - nebulaOffsetY * 0.5,
        50,
        width * 0.5,
        height * 0.5,
        width * 0.8
      );
      grad.addColorStop(0, 'rgba(15, 23, 42, 0.95)');
      grad.addColorStop(0.4, 'rgba(7, 12, 29, 0.98)');
      grad.addColorStop(1, 'rgba(2, 6, 23, 1)');
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, width, height);

      // Subtle cyan/purple aura glows in corners
      const cyanAura = ctx.createRadialGradient(
        width * 0.85,
        height * 0.15 + smoothScroll * 0.05,
        0,
        width * 0.85,
        height * 0.15 + smoothScroll * 0.05,
        width * 0.4
      );
      cyanAura.addColorStop(0, 'rgba(6, 182, 212, 0.07)');
      cyanAura.addColorStop(1, 'transparent');
      ctx.fillStyle = cyanAura;
      ctx.fillRect(0, 0, width, height);

      const purpleAura = ctx.createRadialGradient(
        width * 0.15,
        height * 0.85 - smoothScroll * 0.05,
        0,
        width * 0.15,
        height * 0.85 - smoothScroll * 0.05,
        width * 0.45
      );
      purpleAura.addColorStop(0, 'rgba(147, 51, 234, 0.06)');
      purpleAura.addColorStop(1, 'transparent');
      ctx.fillStyle = purpleAura;
      ctx.fillRect(0, 0, width, height);

      // Render & update particles with Multi-Layer Parallax
      particles.forEach((p, idx) => {
        p.x += p.speedX;
        p.y += p.speedY;

        // Wrap around screen
        if (p.x < 0) p.x = width;
        if (p.x > width) p.x = 0;
        if (p.y < 0) p.y = height;
        if (p.y > height) p.y = 0;

        // Compute parallax vertical position based on particle depth
        const parallaxY = (p.y - (smoothScroll * p.depth)) % height;
        const renderedY = parallaxY < 0 ? parallaxY + height : parallaxY;

        // Twinkle
        p.alpha += p.pulseSpeed;
        if (p.alpha > p.maxAlpha || p.alpha < 0.1) {
          p.pulseSpeed = -p.pulseSpeed;
        }

        // Mouse gentle repulsion / connection
        if (mouseRef.current.active) {
          const dx = p.x - mouseRef.current.x;
          const dy = renderedY - mouseRef.current.y;
          const dist = Math.sqrt(dx * dx + dy * dy);
          if (dist < 120 && dist > 0) {
            const force = (120 - dist) / 120;
            p.x += (dx / dist) * force * 0.8;
            p.y += (dy / dist) * force * 0.8;
          }
        }

        ctx.save();
        ctx.globalAlpha = Math.max(0.05, Math.min(1, p.alpha));
        ctx.fillStyle = p.color;
        ctx.beginPath();
        ctx.arc(p.x, renderedY, p.size, 0, Math.PI * 2);
        ctx.fill();

        // Extra glowing core for larger foreground stars
        if (p.depth > 0.3) {
          ctx.shadowBlur = 10;
          ctx.shadowColor = p.color;
          ctx.beginPath();
          ctx.arc(p.x, renderedY, p.size * 0.6, 0, Math.PI * 2);
          ctx.fill();
        }
        ctx.restore();

        // Connect nearby particles within similar depth tiers with constellation lines
        for (let j = idx + 1; j < particles.length; j++) {
          const p2 = particles[j];
          if (Math.abs(p.depth - p2.depth) > 0.15) continue; // only connect same depth layer

          const p2ParallaxY = (p2.y - (smoothScroll * p2.depth)) % height;
          const renderedY2 = p2ParallaxY < 0 ? p2ParallaxY + height : p2ParallaxY;

          const dx = p.x - p2.x;
          const dy = renderedY - renderedY2;
          const dist = Math.sqrt(dx * dx + dy * dy);

          if (dist < 75) {
            ctx.save();
            ctx.strokeStyle = '#38bdf8';
            ctx.globalAlpha = (1 - dist / 75) * 0.12 * (p.depth + 0.2);
            ctx.lineWidth = 0.6;
            ctx.beginPath();
            ctx.moveTo(p.x, renderedY);
            ctx.lineTo(p2.x, renderedY2);
            ctx.stroke();
            ctx.restore();
          }
        }
      });

      // Shooting stars
      createShootingStar();
      for (let i = shootingStars.length - 1; i >= 0; i--) {
        const star = shootingStars[i];
        if (!star.active) continue;

        const endX = star.x - Math.cos(star.angle) * star.length;
        const endY = star.y - Math.sin(star.angle) * star.length;

        const starGrad = ctx.createLinearGradient(star.x, star.y, endX, endY);
        starGrad.addColorStop(0, `rgba(255, 255, 255, ${star.opacity})`);
        starGrad.addColorStop(0.3, `rgba(56, 189, 248, ${star.opacity * 0.8})`);
        starGrad.addColorStop(1, 'rgba(56, 189, 248, 0)');

        ctx.save();
        ctx.strokeStyle = starGrad;
        ctx.lineWidth = 1.6;
        ctx.beginPath();
        ctx.moveTo(star.x, star.y);
        ctx.lineTo(endX, endY);
        ctx.stroke();
        ctx.restore();

        star.x += Math.cos(star.angle) * star.speed;
        star.y += Math.sin(star.angle) * star.speed;
        star.opacity -= 0.015;

        if (star.opacity <= 0 || star.x > width || star.y > height) {
          shootingStars.splice(i, 1);
        }
      }

      animationFrameId = requestAnimationFrame(render);
    };

    render();

    return () => {
      window.removeEventListener('resize', handleResize);
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mouseleave', handleMouseLeave);
      cancelAnimationFrame(animationFrameId);
    };
  }, []);

  return (
    <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden bg-[#02040a]">
      {/* 3D Multi-Layered Starfield Canvas */}
      <canvas ref={canvasRef} className="absolute inset-0 w-full h-full" />

      {/* Layer 1: Ambient Glowing Light Orbs with Parallax */}
      <div
        ref={orb1Ref}
        className="absolute top-[-10%] left-[-10%] w-[45%] h-[45%] bg-cyan-900/30 rounded-full blur-[140px] pointer-events-none will-change-transform"
      />
      <div
        ref={orb2Ref}
        className="absolute bottom-[-5%] right-[-5%] w-[40%] h-[40%] bg-violet-900/25 rounded-full blur-[130px] pointer-events-none will-change-transform"
      />
      <div
        ref={orb3Ref}
        className="absolute top-[40%] right-[10%] w-[30%] h-[30%] bg-sky-900/15 rounded-full blur-[110px] pointer-events-none will-change-transform"
      />

      {/* Layer 2: Frosted Grid Overlay with Independent Parallax */}
      <div
        ref={gridRef}
        className="absolute inset-0 pointer-events-none opacity-40 will-change-transform"
        style={{
          backgroundImage:
            'linear-gradient(to right, rgba(30, 41, 59, 0.25) 1px, transparent 1px), linear-gradient(to bottom, rgba(30, 41, 59, 0.25) 1px, transparent 1px)',
          backgroundSize: '60px 60px',
        }}
      />

      {/* Vignette */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_0%,rgba(2,4,10,0.6)_100%)] pointer-events-none" />
    </div>
  );
};
