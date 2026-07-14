"use client";

import { useEffect, useRef } from "react";

export function GlobeCanvas() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animationFrameId: number;
    let width = (canvas.width = canvas.parentElement?.offsetWidth || window.innerWidth);
    let height = (canvas.height = canvas.parentElement?.offsetHeight || 600);

    const handleResize = () => {
      if (!canvas) return;
      width = canvas.width = canvas.parentElement?.offsetWidth || window.innerWidth;
      height = canvas.height = canvas.parentElement?.offsetHeight || 600;
    };

    window.addEventListener("resize", handleResize);

    // Particle Orb Parameters
    const numParticles = 240;
    const radius = Math.min(width, height) * 0.28;
    const particles: { x: number; y: number; z: number; baseSize: number }[] = [];

    // Create 3D spherical point cloud distribution
    for (let i = 0; i < numParticles; i++) {
      const theta = Math.acos(2 * Math.random() - 1);
      const phi = 2 * Math.PI * Math.random();
      particles.push({
        x: radius * Math.sin(theta) * Math.cos(phi),
        y: radius * Math.sin(theta) * Math.sin(phi),
        z: radius * Math.cos(theta),
        baseSize: Math.random() * 1.8 + 1.2,
      });
    }

    let angleX = 0.002;
    let angleY = 0.003;

    const render = () => {
      ctx.clearRect(0, 0, width, height);

      const centerX = width / 2;
      const centerY = height / 2;

      // Rotate points along X and Y axes
      particles.forEach((p) => {
        // Rotate Y
        const cosY = Math.cos(angleY);
        const sinY = Math.sin(angleY);
        const x1 = p.x * cosY - p.z * sinY;
        const z1 = p.z * cosY + p.x * sinY;

        // Rotate X
        const cosX = Math.cos(angleX);
        const sinX = Math.sin(angleX);
        const y1 = p.y * cosX - z1 * sinX;
        const z2 = z1 * cosX + p.y * sinX;

        p.x = x1;
        p.y = y1;
        p.z = z2;

        // Perspective projection
        const perspective = radius / (radius + p.z + 100);
        const screenX = centerX + p.x * perspective;
        const screenY = centerY + p.y * perspective;
        const alpha = Math.max(0.15, (p.z + radius) / (2 * radius));

        ctx.beginPath();
        ctx.arc(screenX, screenY, p.baseSize * perspective * 1.5, 0, Math.PI * 2);
        
        // Gradient color based on depth
        if (p.z > 0) {
          ctx.fillStyle = `rgba(59, 130, 246, ${alpha * 0.95})`;
          ctx.shadowBlur = 10;
          ctx.shadowColor = "#3b82f6";
        } else {
          ctx.fillStyle = `rgba(139, 92, 246, ${alpha * 0.7})`;
          ctx.shadowBlur = 4;
          ctx.shadowColor = "#8b5cf6";
        }
        ctx.fill();
      });

      // Draw subtle connecting lines between nearby points
      for (let i = 0; i < particles.length; i++) {
        for (let j = i + 1; j < particles.length; j += 4) {
          const dx = particles[i].x - particles[j].x;
          const dy = particles[i].y - particles[j].y;
          const dz = particles[i].z - particles[j].z;
          const dist = Math.sqrt(dx * dx + dy * dy + dz * dz);

          if (dist < radius * 0.45) {
            const alpha = (1 - dist / (radius * 0.45)) * 0.2;
            const p1 = particles[i];
            const p2 = particles[j];
            const perspective1 = radius / (radius + p1.z + 100);
            const perspective2 = radius / (radius + p2.z + 100);

            ctx.beginPath();
            ctx.moveTo(centerX + p1.x * perspective1, centerY + p1.y * perspective1);
            ctx.lineTo(centerX + p2.x * perspective2, centerY + p2.y * perspective2);
            ctx.strokeStyle = `rgba(6, 182, 212, ${alpha})`;
            ctx.lineWidth = 0.6;
            ctx.stroke();
          }
        }
      }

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
      className="absolute inset-0 w-full h-full pointer-events-none opacity-80 z-0"
    />
  );
}
