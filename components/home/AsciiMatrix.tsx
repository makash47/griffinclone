"use client";
import { useEffect, useRef } from "react";
const SYMBOLS = ["·", "/", "$", "£"];

export function AsciiMatrix() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animationFrameId: number;
    let time = 0;

    // Keep canvas sharp on resize
    const resize = () => {
      canvas.width = canvas.offsetWidth;
      canvas.height = canvas.offsetHeight;
    };
    resize();
    window.addEventListener("resize", resize);

    const spacing = 16; // Tighter grid like Griffin

    const draw = () => {
      // 1. Clear previous frame
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      ctx.font = "15px monospace";
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";

      // 2. Loop through grid
      for (let y = spacing; y < canvas.height; y += spacing) {
        for (let x = spacing; x < canvas.width; x += spacing) {
          // Layered waves create organic drifting clouds of symbols
          const wave1 = Math.sin(x * 0.025 + time);
          const wave2 = Math.cos(y * 0.015 - time * 0.8);
          const wave3 = Math.sin((x + y) * 0.008 + time * 0.5);

          // Combine waves into a smooth 0 -> 1 value
          const value = (wave1 + wave2 + wave3 + 3) / 6;

          // Map value to symbol index
          const index = Math.min(
            SYMBOLS.length - 1,
            Math.floor(value * SYMBOLS.length)
          );
          const char = SYMBOLS[index];

          if (char === "£") {
            ctx.fillStyle = "rgba(234, 229, 220, 0.65)";
          } else if (char === "$") {
            ctx.fillStyle = "rgba(234, 229, 220, 0.35)";
          } else if (char === "/") {
            ctx.fillStyle = "rgba(234, 229, 220, 0.18)";
          } else {
            ctx.fillStyle = "rgba(234, 229, 220, 0.08)";
          }

          ctx.fillText(char, x, y);
        }
      }
      time += 0.015;
      animationFrameId = requestAnimationFrame(draw);
    };

    draw();

    return () => {
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener("resize", resize);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="h-[280px] w-full bg-[#0A0A0A] block mt-6 border-y border-white/10"
    />
  );
}