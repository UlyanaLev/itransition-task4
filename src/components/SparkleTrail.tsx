import { useEffect, useRef } from "react";

interface SparkleTrailProps {
  disabled?: boolean;
}

interface Sparkle {
  x: number;
  y: number;
  size: number;
  alpha: number;
  vx: number;
  vy: number;
}

const MAX_SPARKLES = 24;
const SPAWN_INTERVAL_MS = 45;

export function SparkleTrail({ disabled = false }: SparkleTrailProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    if (disabled) return;
    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    const coarsePointer = window.matchMedia("(pointer: coarse)").matches;
    if (reducedMotion || coarsePointer) return;

    const canvas = canvasRef.current;
    const context = canvas?.getContext("2d");
    if (!canvas || !context) return;

    let width = window.innerWidth;
    let height = window.innerHeight;
    let frameId = 0;
    let lastSpawn = 0;
    const sparkles: Sparkle[] = [];

    const resize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = width;
      canvas.height = height;
    };

    const clearAll = () => {
      sparkles.length = 0;
      context.clearRect(0, 0, width, height);
    };

    const handleMove = (event: MouseEvent) => {
      const now = performance.now();
      if (now - lastSpawn < SPAWN_INTERVAL_MS) return;
      lastSpawn = now;
      if (sparkles.length >= MAX_SPARKLES) sparkles.shift();
      sparkles.push({
        x: event.clientX,
        y: event.clientY,
        size: 2 + Math.random() * 2.5,
        alpha: 0.9,
        vx: (Math.random() - 0.5) * 0.4,
        vy: -0.35 - Math.random() * 0.45,
      });
    };

    const render = () => {
      context.clearRect(0, 0, width, height);
      for (
        let sparkleIndex = sparkles.length - 1;
        sparkleIndex >= 0;
        sparkleIndex -= 1
      ) {
        const sparkle = sparkles[sparkleIndex];
        sparkle.x += sparkle.vx;
        sparkle.y += sparkle.vy;
        sparkle.alpha -= 0.03;
        if (sparkle.alpha <= 0) {
          sparkles.splice(sparkleIndex, 1);
          continue;
        }
        context.fillStyle = `rgba(165, 180, 252, ${sparkle.alpha})`;
        context.beginPath();
        context.arc(sparkle.x, sparkle.y, sparkle.size, 0, Math.PI * 2);
        context.fill();
      }
      frameId = window.requestAnimationFrame(render);
    };

    resize();
    window.addEventListener("resize", resize);
    window.addEventListener("mousemove", handleMove);
    document.addEventListener("mouseleave", clearAll);
    window.addEventListener("blur", clearAll);
    frameId = window.requestAnimationFrame(render);

    return () => {
      window.cancelAnimationFrame(frameId);
      window.removeEventListener("resize", resize);
      window.removeEventListener("mousemove", handleMove);
      document.removeEventListener("mouseleave", clearAll);
      window.removeEventListener("blur", clearAll);
      clearAll();
    };
  }, [disabled]);

  if (disabled) return null;

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-30"
    />
  );
}
