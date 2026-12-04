"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import { Icon } from "@/components/Icon";

interface Heart {
  x: number;
  y: number;
  size: number;
  speed: number;
  opacity: number;
  rotation: number;
  rotationSpeed: number;
}

export default function ThankYouPage() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const heartsRef = useRef<Heart[]>([]);
  const animationIdRef = useRef<number>();

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let lastTime = 0;

    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    resize();
    window.addEventListener("resize", resize);

    const createHeart = (): Heart => ({
      x: Math.random() * canvas.width,
      y: -20,
      size: Math.random() * 12 + 6,
      speed: Math.random() * 1.5 + 0.5,
      opacity: Math.random() * 0.4 + 0.15,
      rotation: Math.random() * Math.PI * 2,
      rotationSpeed: (Math.random() - 0.5) * 0.02,
    });

    // Initialize with some hearts
    heartsRef.current = Array.from({ length: 25 }, createHeart);

    const animate = (time: number) => {
      if (!ctx) return;
      const dt = time - lastTime;
      lastTime = time;

      ctx.clearRect(0, 0, canvas.width, canvas.height);

      heartsRef.current = heartsRef.current.map((heart) => {
        const newY = heart.y + heart.speed * (dt / 16);
        const newRotation = heart.rotation + heart.rotationSpeed * (dt / 16);

        // Draw heart
        ctx.save();
        ctx.translate(heart.x, newY);
        ctx.rotate(newRotation);
        ctx.globalAlpha = heart.opacity;
        ctx.fillStyle = "#e86c6c";

        const s = heart.size;
        ctx.beginPath();
        ctx.moveTo(0, s * 0.3);
        ctx.bezierCurveTo(0, -s * 0.2, -s, -s * 0.2, -s, s * 0.3);
        ctx.bezierCurveTo(-s, s * 0.8, 0, s * 1.5, 0, s * 1.5);
        ctx.bezierCurveTo(0, s * 1.5, s, s * 0.8, s, s * 0.3);
        ctx.bezierCurveTo(s, -s * 0.2, 0, -s * 0.2, 0, s * 0.3);
        ctx.fill();
        ctx.restore();

        // Reset if off screen
        if (newY > canvas.height + 20) {
          return { ...createHeart(), x: Math.random() * canvas.width, y: -20 };
        }
        return { ...heart, y: newY, rotation: newRotation };
      });

      animationIdRef.current = requestAnimationFrame(animate);
    };

    animationIdRef.current = requestAnimationFrame(animate);

    return () => {
      window.removeEventListener("resize", resize);
      if (animationIdRef.current) cancelAnimationFrame(animationIdRef.current);
    };
  }, []);

  return (
    <div className="relative min-h-screen flex items-center justify-center bg-sand overflow-hidden">
      <canvas ref={canvasRef} className="fixed inset-0 pointer-events-none" aria-hidden="true" />

      <div className="relative z-10 text-center px-6">
        {/* Large heart icon */}
        <div className="mb-8 flex justify-center">
          <div className="relative size-32 md:size-48">
            <svg
              viewBox="0 0 24 24"
              fill="currentColor"
              className="w-full h-full text-ember animate-pulse"
              aria-hidden="true"
            >
              <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
            </svg>
            {/* Subtle glow rings */}
            <div className="absolute inset-0 rounded-full border-2 border-ember/30 animate-[ping_2s_ease-out_infinite]" />
            <div className="absolute inset-4 rounded-full border-2 border-ember/20 animate-[ping_3s_ease-out_infinite]" />
          </div>
        </div>

        <h1 className="mb-4 font-serif text-4xl md:text-6xl text-deep">
          Paldies par Tavu atbalstu!
        </h1>
        <p className="mb-10 max-w-xl mx-auto text-lg md:text-xl text-muted leading-relaxed">
          Tava ziedojums palīdz mums turpināt draudzes darbu Liepājā. Dievs svētī Tavu dāvanu!
        </p>

        <Link
          href="/"
          className="inline-flex items-center gap-2 rounded-[16px] bg-sea px-8 py-3.5 text-base font-semibold text-white transition hover:bg-sea/90"
        >
          <Icon name="home" size={20} />
          Atgriezties uz sākumlapu
        </Link>
      </div>
    </div>
  );
}