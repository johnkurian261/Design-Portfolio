'use client';

import React, { useEffect, useRef } from 'react';
import { useTheme } from 'next-themes';

interface Dot {
  x: number; // base grid x in 3D world space
  z: number; // depth index
  y: number; // current height offset
  targetY: number;
  vy: number;
}

export function InteractiveDotWave() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const { resolvedTheme } = useTheme();

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationFrameId: number;
    let width = 0;
    let height = 0;
    let dpr = 1;

    // Mouse tracking with smooth spring coordinates
    const mouse = {
      x: -9999,
      y: -9999,
      targetX: -9999,
      targetY: -9999,
      active: false,
    };

    let dots: Dot[] = [];
    let cols = 80;
    let rows = 48;

    const isMobile = window.innerWidth < 768;
    if (isMobile) {
      cols = 44;
      rows = 28;
    }

    const initGrid = () => {
      dots = [];
      for (let r = 0; r < rows; r++) {
        for (let c = 0; c < cols; c++) {
          dots.push({
            x: c,
            z: r,
            y: 0,
            targetY: 0,
            vy: 0,
          });
        }
      }
    };

    const handleResize = () => {
      if (!canvas || !canvas.parentElement) return;
      const rect = canvas.parentElement.getBoundingClientRect();
      width = rect.width;
      height = rect.height;
      dpr = Math.min(window.devicePixelRatio || 1, 2);

      canvas.width = width * dpr;
      canvas.height = height * dpr;
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;

      initGrid();
    };

    handleResize();
    window.addEventListener('resize', handleResize);

    // Mouse events on parent section
    const parent = canvas.parentElement;
    const handleMouseMove = (e: MouseEvent) => {
      if (!parent) return;
      const rect = parent.getBoundingClientRect();
      mouse.targetX = e.clientX - rect.left;
      mouse.targetY = e.clientY - rect.top;
      mouse.active = true;
    };

    const handleMouseLeave = () => {
      mouse.active = false;
      mouse.targetX = -9999;
      mouse.targetY = -9999;
    };

    if (parent) {
      parent.addEventListener('mousemove', handleMouseMove);
      parent.addEventListener('mouseleave', handleMouseLeave);
    }

    let time = 0;

    const render = () => {
      time += 0.02;

      // Smooth mouse interpolation
      if (mouse.active) {
        mouse.x += (mouse.targetX - mouse.x) * 0.12;
        mouse.y += (mouse.targetY - mouse.y) * 0.12;
      } else {
        mouse.x += (-9999 - mouse.x) * 0.08;
        mouse.y += (-9999 - mouse.y) * 0.08;
      }

      ctx.clearRect(0, 0, width * dpr, height * dpr);
      ctx.save();
      ctx.scale(dpr, dpr);

      const isDark = resolvedTheme !== 'light';
      // Monochrome color definitions
      const dotBaseColor = isDark ? 255 : 10;
      const influenceRadius = isMobile ? 180 : 260;

      // 3D Isometric / Perspective Grid Parameters
      const fov = 480;
      const horizonY = height * 0.38;
      const gridWidth = width * 1.45;
      const spacingX = gridWidth / (cols - 1);
      const startX = (width - gridWidth) / 2;

      for (let i = 0; i < dots.length; i++) {
        const dot = dots[i];

        // 3D coordinates: z goes from 0 (horizon/far) to rows-1 (near)
        const depthPercent = dot.z / (rows - 1);
        const scale = fov / (fov + (580 - depthPercent * 580));

        // Base 3D X
        const worldX = startX + dot.x * spacingX;
        const centerX = width / 2;
        const projX = centerX + (worldX - centerX) * scale;

        // Base 3D Y on plane
        const planeY = horizonY + depthPercent * (height * 0.62);

        // Continuous subtle organic wave
        const idleWave =
          Math.sin(dot.x * 0.18 + time * 1.1) * Math.cos(dot.z * 0.16 + time * 0.8) * 18 +
          Math.sin((dot.x + dot.z) * 0.12 + time * 1.4) * 12;

        // Interactive mouse ripple & displacement
        let mouseDisplacement = 0;
        if (mouse.x > -1000) {
          const dx = projX - mouse.x;
          const dy = planeY - mouse.y;
          const dist = Math.sqrt(dx * dx + dy * dy);

          if (dist < influenceRadius) {
            const normalizedDist = dist / influenceRadius;
            const bell = Math.cos(normalizedDist * (Math.PI / 2));
            const ripple = Math.sin(normalizedDist * Math.PI * 4.0 - time * 4.0) * 14;
            mouseDisplacement = -(bell * 48 + ripple * (1 - normalizedDist));
          }
        }

        // Spring physics for target height
        dot.targetY = idleWave + mouseDisplacement;
        const dy = dot.targetY - dot.y;
        dot.vy += dy * 0.08;
        dot.vy *= 0.82; // damping
        dot.y += dot.vy;

        const projY = planeY + dot.y * scale;

        // Perspective-based dot radius and opacity
        const baseRadius = 0.55 + depthPercent * 1.35;
        const radius = Math.max(0.45, baseRadius * scale);

        // Edge vignette fade
        const edgeXFade = Math.sin(Math.min(1, Math.max(0, dot.x / (cols - 1))) * Math.PI);
        const depthFade = 0.12 + depthPercent * 0.75;
        const alpha = Math.min(0.72, Math.max(0.03, edgeXFade * depthFade * (isDark ? 0.52 : 0.40)));

        // Render dot
        ctx.beginPath();
        ctx.arc(projX, projY, radius, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(${dotBaseColor}, ${dotBaseColor}, ${dotBaseColor}, ${alpha})`;
        ctx.fill();
      }

      ctx.restore();
      animationFrameId = requestAnimationFrame(render);
    };

    render();

    return () => {
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener('resize', handleResize);
      if (parent) {
        parent.removeEventListener('mousemove', handleMouseMove);
        parent.removeEventListener('mouseleave', handleMouseLeave);
      }
    };
  }, [resolvedTheme]);

  return (
    <canvas
      ref={canvasRef}
      className="absolute inset-0 pointer-events-none select-none z-0 overflow-hidden w-full h-full"
      aria-hidden="true"
    />
  );
}

export default InteractiveDotWave;
