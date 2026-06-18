import { useEffect, useRef } from 'react';
import { useTheme } from '../../hooks/useTheme';
import styles from './WebBackground.module.css';

export default function AnimatedBackground() {
  const canvasRef = useRef(null);
  const { theme } = useTheme();

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');
    let animId;
    const mouse = { x: -500, y: -500 };
    const target = { x: -500, y: -500 };
    let particles = [];

    const resize = () => {
      const dpr = window.devicePixelRatio || 1;
      canvas.width = window.innerWidth * dpr;
      canvas.height = window.innerHeight * dpr;
      canvas.style.width = window.innerWidth + 'px';
      canvas.style.height = window.innerHeight + 'px';
      ctx.scale(dpr, dpr);
    };
    resize();
    window.addEventListener('resize', resize);

    const isDark = theme === 'dark';
    const dotColor = isDark ? 'rgba(255,255,255,0.05)' : 'rgba(0,0,0,0.04)';
    const accentColor = isDark ? 'rgba(226,54,54,0.12)' : 'rgba(196,30,30,0.08)';
    const spacing = 32;
    const PARTICLE_COUNT = 30;

    class Particle {
      constructor() {
        this.x = Math.random() * window.innerWidth;
        this.y = Math.random() * window.innerHeight;
        this.vx = (Math.random() - 0.5) * 0.4;
        this.vy = (Math.random() - 0.5) * 0.4;
        this.size = Math.random() * 2.5 + 1.5;
        this.alpha = Math.random() * 0.4 + 0.1;
      }
      update() {
        this.x += this.vx;
        this.y += this.vy;
        if (this.x < -20 || this.x > window.innerWidth + 20) this.vx *= -1;
        if (this.y < -20 || this.y > window.innerHeight + 20) this.vy *= -1;

        const dx = target.x - this.x;
        const dy = target.y - this.y;
        const dist = Math.sqrt(dx * dx + dy * dy);
        if (dist < 160) {
          const force = (160 - dist) / 160;
          this.x += dx * force * 0.003;
          this.y += dy * force * 0.003;
        }
      }
      draw() {
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
        ctx.fillStyle = isDark
          ? `rgba(226,54,54,${this.alpha})`
          : `rgba(196,30,30,${this.alpha})`;
        ctx.fill();
      }
    }

    for (let i = 0; i < PARTICLE_COUNT; i++) {
      particles.push(new Particle());
    }

    const animate = () => {
      ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);

      // Smooth mouse
      mouse.x += (target.x - mouse.x) * 0.04;
      mouse.y += (target.y - mouse.y) * 0.04;

      // Dot grid
      const cols = Math.ceil(window.innerWidth / spacing) + 1;
      const rows = Math.ceil(window.innerHeight / spacing) + 1;
      for (let i = 0; i < cols; i++) {
        for (let j = 0; j < rows; j++) {
          const x = i * spacing;
          const y = j * spacing;
          const dx = mouse.x - x;
          const dy = mouse.y - y;
          const dist = Math.sqrt(dx * dx + dy * dy);
          const maxDist = 130;

          ctx.beginPath();
          if (dist < maxDist) {
            const s = 1 - dist / maxDist;
            ctx.arc(x, y, 1.2 + s * 2, 0, Math.PI * 2);
            ctx.fillStyle = accentColor;
          } else {
            ctx.arc(x, y, 1, 0, Math.PI * 2);
            ctx.fillStyle = dotColor;
          }
          ctx.fill();
        }
      }

      // Mouse glow
      if (mouse.x > 0 && mouse.y > 0) {
        const grad = ctx.createRadialGradient(mouse.x, mouse.y, 0, mouse.x, mouse.y, 160);
        grad.addColorStop(0, isDark ? 'rgba(226,54,54,0.06)' : 'rgba(196,30,30,0.04)');
        grad.addColorStop(1, 'rgba(0,0,0,0)');
        ctx.fillStyle = grad;
        ctx.beginPath();
        ctx.arc(mouse.x, mouse.y, 160, 0, Math.PI * 2);
        ctx.fill();
      }

      // Floating particles
      particles.forEach((p) => {
        p.update();
        p.draw();
      });

      // Connection lines between nearby particles
      for (let i = 0; i < particles.length; i++) {
        for (let j = i + 1; j < particles.length; j++) {
          const dx = particles[i].x - particles[j].x;
          const dy = particles[i].y - particles[j].y;
          const dist = Math.sqrt(dx * dx + dy * dy);
          if (dist < 100) {
            ctx.beginPath();
            ctx.moveTo(particles[i].x, particles[i].y);
            ctx.lineTo(particles[j].x, particles[j].y);
            ctx.strokeStyle = isDark
              ? `rgba(226,54,54,${(1 - dist / 100) * 0.07})`
              : `rgba(196,30,30,${(1 - dist / 100) * 0.05})`;
            ctx.lineWidth = 0.6;
            ctx.stroke();
          }
        }
      }

      animId = requestAnimationFrame(animate);
    };

    const onMove = (e) => {
      target.x = e.clientX;
      target.y = e.clientY;
    };
    window.addEventListener('mousemove', onMove);
    animate();

    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener('resize', resize);
      window.removeEventListener('mousemove', onMove);
    };
  }, [theme]);

  return (
    <>
      <canvas ref={canvasRef} className={styles.canvas} />
      <div className={styles.bg}>
        <div className={styles.cityline} />
        <div className={styles.particles}>
          {['🕷️', '🕸️', '🕷️', '🕸️', '🕷️'].map((emoji, i) => (
            <span
              key={i}
              className={styles.particle}
              style={{
                left: `${8 + i * 20}%`,
                animationDelay: `${i * 2.8}s`,
                animationDuration: `${14 + i * 3}s`,
                fontSize: `${18 + i * 8}px`,
              }}
            >
              {emoji}
            </span>
          ))}
        </div>
      </div>
    </>
  );
}
