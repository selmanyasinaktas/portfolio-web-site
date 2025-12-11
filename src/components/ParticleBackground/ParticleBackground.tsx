"use client";

import { useEffect, useRef } from "react";
import styles from "./ParticleBackground.module.css";

interface Particle {
  x: number;
  y: number;
  radius: number;
  velocity: {
    x: number;
    y: number;
  };
  opacity: number;
  draw: () => void;
  update: () => void;
}

interface ParticleNetworkOptions {
  velocity: number;
  density: number;
  netLineDistance: number;
  netLineColor: string;
  particleColors: string[];
}

export default function ParticleBackground({ children }: { children: React.ReactNode }) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const animationFrameRef = useRef<number>(0);
  const particlesRef = useRef<Particle[]>([]);
  const interactionParticleRef = useRef<Particle | null>(null);

  const options: ParticleNetworkOptions = {
    velocity: 1,
    density: 15000,
    netLineDistance: 200,
    netLineColor: '#929292',
    particleColors: ['#aaa']
  };

  const createParticle = (ctx: CanvasRenderingContext2D, canvas: HTMLCanvasElement, x?: number, y?: number): Particle => {
    const particle = {
      x: x || Math.random() * canvas.width,
      y: y || Math.random() * canvas.height,
      radius: Math.random() * (2.5 - 1.5) + 1.5,
      velocity: {
        x: (Math.random() - 0.5) * options.velocity,
        y: (Math.random() - 0.5) * options.velocity
      },
      opacity: 0,
      draw: function() {
        ctx.beginPath();
        ctx.fillStyle = options.particleColors[0];
        ctx.globalAlpha = this.opacity;
        ctx.arc(this.x, this.y, this.radius, 0, Math.PI * 2);
        ctx.fill();
      },
      update: function() {
        if (this.opacity < 1) {
          this.opacity += 0.01;
        }
        if (this.x > canvas.width + 100 || this.x < -100) {
          this.velocity.x = -this.velocity.x;
        }
        if (this.y > canvas.height + 100 || this.y < -100) {
          this.velocity.y = -this.velocity.y;
        }
        this.x += this.velocity.x;
        this.y += this.velocity.y;
      }
    };
    return particle;
  };

  const initParticles = (canvas: HTMLCanvasElement, ctx: CanvasRenderingContext2D) => {
    const quantity = (canvas.width * canvas.height) / options.density;
    particlesRef.current = Array.from({ length: quantity }, () => createParticle(ctx, canvas));
  };

  const drawConnections = (ctx: CanvasRenderingContext2D) => {
    const particles = particlesRef.current;
    for (let i = 0; i < particles.length; i++) {
      for (let j = particles.length - 1; j > i; j--) {
        const p1 = particles[i];
        const p2 = particles[j];
        const distance = Math.min(Math.abs(p1.x - p2.x), Math.abs(p1.y - p2.y));
        
        if (distance > options.netLineDistance) continue;
        
        const actualDistance = Math.sqrt(
          Math.pow(p1.x - p2.x, 2) + Math.pow(p1.y - p2.y, 2)
        );
        
        if (actualDistance > options.netLineDistance) continue;
        
        ctx.beginPath();
        ctx.strokeStyle = options.netLineColor;
        ctx.globalAlpha = (options.netLineDistance - actualDistance) / options.netLineDistance * p1.opacity * p2.opacity;
        ctx.lineWidth = 0.7;
        ctx.moveTo(p1.x, p1.y);
        ctx.lineTo(p2.x, p2.y);
        ctx.stroke();
      }
    }
  };

  const animate = (ctx: CanvasRenderingContext2D, canvas: HTMLCanvasElement) => {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    ctx.globalAlpha = 1;

    drawConnections(ctx);
    
    particlesRef.current.forEach(particle => {
      particle.update();
      particle.draw();
    });

    animationFrameRef.current = requestAnimationFrame(() => animate(ctx, canvas));
  };

  const handleMouseMove = (e: MouseEvent) => {
    if (!interactionParticleRef.current && canvasRef.current) {
      const ctx = canvasRef.current.getContext('2d');
      if (ctx) {
        interactionParticleRef.current = createParticle(ctx, canvasRef.current, e.offsetX, e.offsetY);
        particlesRef.current.push(interactionParticleRef.current);
      }
    }
    if (interactionParticleRef.current) {
      interactionParticleRef.current.x = e.offsetX;
      interactionParticleRef.current.y = e.offsetY;
    }
  };

  const handleMouseOut = () => {
    if (interactionParticleRef.current) {
      const index = particlesRef.current.indexOf(interactionParticleRef.current);
      if (index > -1) {
        particlesRef.current.splice(index, 1);
        interactionParticleRef.current = null;
      }
    }
  };

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d') as CanvasRenderingContext2D | null;
    if (!ctx) return;

    const resizeCanvas = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
      initParticles(canvas, ctx);
    };

    resizeCanvas();
    animate(ctx, canvas);

    canvas.addEventListener('mousemove', handleMouseMove);
    canvas.addEventListener('mouseout', handleMouseOut);
    window.addEventListener('resize', resizeCanvas);

    return () => {
      if (animationFrameRef.current) {
        cancelAnimationFrame(animationFrameRef.current);
      }
      canvas.removeEventListener('mousemove', handleMouseMove);
      canvas.removeEventListener('mouseout', handleMouseOut);
      window.removeEventListener('resize', resizeCanvas);
    };
  }, []);

  return (
    <div className="z-0">
      <div className={styles.particleNetworkAnimation}>
      <canvas ref={canvasRef} />
      {children}
      <div className={styles.glow1} />
      <div className={styles.glow2} />
      <div className={styles.glow3} />
    </div>
    </div>
  );
}
