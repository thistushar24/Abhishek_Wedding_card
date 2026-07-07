"use client";

import React, { useEffect, useRef } from "react";

interface Particle {
  x: number;
  y: number;
  size: number;
  speedX: number;
  speedY: number;
  opacity: number;
  type: "gold" | "petal" | "diya";
  angle: number;
  spinSpeed: number;
}

export default function FloatingParticles() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animationFrameId: number;
    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    const handleResize = () => {
      if (!canvas) return;
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };

    window.addEventListener("resize", handleResize, { passive: true });

    const particles: Particle[] = [];
    // Smartphone optimized particle count for 60 FPS battery-friendly performance
    const count = Math.min(Math.floor(width / 35), width < 640 ? 20 : 45);

    for (let i = 0; i < count; i++) {
      const typeRand = Math.random();
      const type: "gold" | "petal" | "diya" =
        typeRand > 0.6 ? "petal" : typeRand > 0.2 ? "gold" : "diya";

      particles.push({
        x: Math.random() * width,
        y: Math.random() * height,
        size: type === "petal" ? Math.random() * 6 + 5 : type === "diya" ? Math.random() * 3 + 2.5 : Math.random() * 2 + 1,
        speedX: (Math.random() - 0.5) * (width < 640 ? 0.25 : 0.4),
        speedY: type === "petal" ? Math.random() * 0.4 + 0.2 : (Math.random() - 0.5) * 0.2 - 0.15,
        opacity: Math.random() * 0.5 + 0.2,
        type,
        angle: Math.random() * Math.PI * 2,
        spinSpeed: (Math.random() - 0.5) * 0.015,
      });
    }

    const render = () => {
      ctx.clearRect(0, 0, width, height);

      particles.forEach((p) => {
        p.x += p.speedX;
        p.y += p.speedY;
        p.angle += p.spinSpeed;

        if (p.x < -20) p.x = width + 20;
        if (p.x > width + 20) p.x = -20;
        if (p.y < -20) p.y = height + 20;
        if (p.y > height + 20) p.y = -20;

        ctx.save();
        ctx.translate(p.x, p.y);
        ctx.rotate(p.angle);
        ctx.globalAlpha = p.opacity;

        if (p.type === "gold") {
          ctx.fillStyle = "#D4AF37";
          ctx.beginPath();
          ctx.arc(0, 0, p.size, 0, Math.PI * 2);
          ctx.fill();
        } else if (p.type === "petal") {
          ctx.fillStyle = "rgba(243, 229, 171, 0.55)";
          ctx.strokeStyle = "#D4AF37";
          ctx.lineWidth = 0.5;
          ctx.beginPath();
          ctx.ellipse(0, 0, p.size, p.size * 0.5, 0, 0, Math.PI * 2);
          ctx.fill();
          ctx.stroke();
        } else if (p.type === "diya") {
          const grad = ctx.createRadialGradient(0, 0, 0, 0, 0, p.size * 2.5);
          grad.addColorStop(0, "rgba(255, 230, 150, 0.9)");
          grad.addColorStop(0.5, "rgba(212, 175, 55, 0.5)");
          grad.addColorStop(1, "rgba(212, 175, 55, 0)");
          ctx.fillStyle = grad;
          ctx.beginPath();
          ctx.arc(0, 0, p.size * 2.5, 0, Math.PI * 2);
          ctx.fill();
        }

        ctx.restore();
      });

      animationFrameId = requestAnimationFrame(render);
    };

    render();

    return () => {
      window.removeEventListener("resize", handleResize);
      cancelAnimationFrame(animationFrameId);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 pointer-events-none z-10 opacity-75 sm:opacity-80"
    />
  );
}
