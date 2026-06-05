/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useEffect, useRef } from 'react';

interface Particle {
  x: number;
  y: number;
  z: number;
  baseColor: string;
  size: number;
  pulseSpeed: number;
  pulsePhase: number;
}

export default function ThreeDBackground() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationFrameId: number;
    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    // Dynamic resize handler
    const handleResize = () => {
      if (!canvas) return;
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };
    window.addEventListener('resize', handleResize);

    // Initialize exquisite 3D particles
    const particlesCount = 75;
    const particles: Particle[] = [];
    const colors = [
      'rgba(139, 92, 246, 0.75)', // brand purple
      'rgba(6, 182, 212, 0.75)',  // brand cyan
      'rgba(236, 72, 153, 0.65)',  // brand magenta
      'rgba(16, 185, 129, 0.65)',  // brand emerald
    ];

    for (let i = 0; i < particlesCount; i++) {
      particles.push({
        x: (Math.random() - 0.5) * 800,
        y: (Math.random() - 0.5) * 800,
        z: (Math.random() - 0.5) * 800,
        baseColor: colors[i % colors.length],
        size: Math.random() * 2 + 1.5,
        pulseSpeed: 0.02 + Math.random() * 0.03,
        pulsePhase: Math.random() * Math.PI * 2,
      });
    }

    // Camera parameters
    let angleY = 0.001; // Constant rotation speeds
    let angleX = 0.0006;
    let angleZ = 0.0004;

    const fov = 400; // Perspective zoom distance

    const render = () => {
      // Clear with dark subtle fade trails
      ctx.fillStyle = 'rgba(2, 2, 2, 0.12)';
      ctx.fillRect(0, 0, width, height);

      // Draw pristine delicate tech grid "+" coordinate markers that breathe on a slow harmonic wave
      ctx.strokeStyle = 'rgba(255, 255, 255, 0.08)';
      ctx.lineWidth = 0.8;
      const spacingX = width / 6;
      const spacingY = height / 4;
      const gridTime = Date.now() * 0.0003;

      for (let gridX = spacingX; gridX < width; gridX += spacingX) {
        for (let gridY = spacingY; gridY < height; gridY += spacingY) {
          // Dynamic coordinates float breathing pattern
          const pulse = Math.sin(gridTime + (gridX * 0.001) + (gridY * 0.0015));
          const length = 4.5 + pulse * 2;
          
          ctx.beginPath();
          // Horizontal line of the coordinate cross hair
          ctx.moveTo(gridX - length, gridY);
          ctx.lineTo(gridX + length, gridY);
          // Vertical line of the coordinate cross hair
          ctx.moveTo(gridX, gridY - length);
          ctx.lineTo(gridX, gridY + length);
          ctx.stroke();
          
          // Micro glowing point at the helper grid center
          if (pulse > 0.8) {
            ctx.fillStyle = 'rgba(6, 182, 212, 0.25)'; // cyber cyan
            ctx.beginPath();
            ctx.arc(gridX, gridY, 1.2, 0, Math.PI * 2);
            ctx.fill();
          }
        }
      }

      // Rotate particles and map their 3D coordinates to 2D
      const cosY = Math.cos(angleY);
      const sinY = Math.sin(angleY);
      const cosX = Math.cos(angleX);
      const sinX = Math.sin(angleX);
      const cosZ = Math.cos(angleZ);
      const sinZ = Math.sin(angleZ);

      // Store projected 2D coordinates for vector rendering
      const projected: Array<{ x: number; y: number; z: number; color: string; size: number }> = [];

      particles.forEach((p) => {
        // Rotate Y
        let x1 = p.x * cosY - p.z * sinY;
        let z1 = p.z * cosY + p.x * sinY;

        // Rotate X
        let y2 = p.y * cosX - z1 * sinX;
        let z2 = z1 * cosX + p.y * sinX;

        // Rotate Z
        let x3 = x1 * cosZ - y2 * sinZ;
        let y3 = y2 * cosZ + x1 * sinZ;

        // Apply updated 3D coordinates
        p.x = x3;
        p.y = y3;
        p.z = z2;

        // Perspective mapping math
        const finalDistance = z2 + 1000; // Distance offset
        if (finalDistance > 50) {
          const scale = fov / finalDistance;
          const projX = x3 * scale + width / 2;
          const projY = y3 * scale + height / 2;

          // Animate particle pulse size
          p.pulsePhase += p.pulseSpeed;
          const pulseFactor = Math.sin(p.pulsePhase) * 0.5 + 1;

          projected.push({
            x: projX,
            y: projY,
            z: z2,
            color: p.baseColor,
            size: p.size * scale * pulseFactor * 0.85,
          });
        }
      });

      // Filter particles within margins and draw connecting constellation lattice threads
      for (let i = 0; i < projected.length; i++) {
        const p1 = projected[i];
        for (let j = i + 1; j < projected.length; j++) {
          const p2 = projected[j];
          const distSq = Math.pow(p1.x - p2.x, 2) + Math.pow(p1.y - p2.y, 2);

          // Render link threads if distance fits
          if (distSq < 15000) {
            const opacity = (1 - Math.sqrt(distSq) / 125) * 0.16;
            ctx.strokeStyle = `rgba(139, 92, 246, ${opacity})`;
            ctx.lineWidth = 0.5;
            ctx.beginPath();
            ctx.moveTo(p1.x, p1.y);
            ctx.lineTo(p2.x, p2.y);
            ctx.stroke();
          }
        }
      }

      // Draw the nodes
      projected.sort((a, b) => b.z - a.z); // Z-ordering sort for depth logic
      projected.forEach((p) => {
        ctx.beginPath();
        const grad = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, p.size * 2.5);
        grad.addColorStop(0, '#ffffff');
        grad.addColorStop(0.35, p.color);
        grad.addColorStop(1, 'rgba(0, 0, 0, 0)');
        
        ctx.fillStyle = grad;
        ctx.arc(p.x, p.y, p.size * 3, 0, Math.PI * 2);
        ctx.fill();
      });

      animationFrameId = requestAnimationFrame(render);
    };

    render();

    return () => {
      window.removeEventListener('resize', handleResize);
      cancelAnimationFrame(animationFrameId);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="absolute inset-0 w-full h-full pointer-events-none z-0"
      style={{ mixBlendMode: 'screen', opacity: 0.45 }}
    />
  );
}
