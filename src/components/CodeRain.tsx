"use client";

import { useEffect, useRef } from "react";

const GLYPHS = "01<>{}[]()=;:+*#$_/\\|λθ∇∂∑παβ&%!~^".split("");

const PAYLOADS = [
  "REINFORCEMENT LEARNING",
  "DEEP LEARNING",
  "BACKPROPAGATION",
  "GRADIENT DESCENT",
  "NEURAL NETWORK",
  "COMPUTER VISION",
  "Q-LEARNING",
  "STOCHASTIC",
  "TRANSFORMER",
  "ATTENTION",
  "OVERFITTING",
  "EMBEDDINGS",
  "AUTOENCODER",
  "SUPERVISED",
  "CNN · RNN · LSTM",
  "SIGMOID σ(x)",
  "SOFTMAX",
  "model.fit(X, y)",
  "loss.backward()",
  "import torch",
  "np.array([...])",
  "train_test_split",
  "θ ← θ − α∇J(θ)",
  "argmax π(a|s)",
  "dropout = 0.5",
  "batch_size = 32",
  "epoch ++",
];

type Column = {
  x: number;
  y: number;
  speed: number;
  payload: string | null;
  index: number;
  lastY: number;
  lastGlyph: string;
};

type CodeRainProps = {
  bg?: string;
  glyphColor?: string;
  headColor?: string;
  fontSize?: number;
};

export default function CodeRain({
  bg = "17, 17, 15",
  glyphColor = "#d99a4e",
  headColor = "#ffe9c4",
  fontSize = 14,
}: CodeRainProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const ctx = canvas.getContext("2d");
    const parent = canvas.parentElement;
    if (!ctx || !parent) return;

    const BG = bg;
    const GLYPH_COLOR = glyphColor;
    const HEAD_COLOR = headColor;
    const rowHeight = fontSize * 1.4;
    const columnWidth = fontSize;

    let width = 0;
    let height = 0;
    let columns: Column[] = [];
    let raf = 0;
    let last = 0;
    const interval = 45;

    const spawn = (x: number, staggered = false): Column => ({
      x,
      y: staggered ? -Math.random() * (height / rowHeight) : -Math.random() * 40,
      speed: 0.6 + Math.random() * 0.5,
      payload: Math.random() < 0.4
        ? PAYLOADS[(Math.random() * PAYLOADS.length) | 0]
        : null,
      index: 0,
      lastY: 0,
      lastGlyph: "",
    });

    const resize = () => {
      const rect = parent.getBoundingClientRect();
      width = rect.width;
      height = rect.height;
      canvas.width = width;
      canvas.height = height;
      ctx.fillStyle = `rgb(${BG})`;
      ctx.fillRect(0, 0, width, height);
      const count = Math.ceil(width / columnWidth);
      columns = Array.from({ length: count }, (_, i) =>
        spawn(i * columnWidth + columnWidth / 2, true)
      );
    };

    const tick = () => {
      ctx.fillStyle = `rgba(${BG}, 0.04)`;
      ctx.fillRect(0, 0, width, height);
      ctx.font = `${fontSize}px ui-monospace, "SF Mono", Menlo, monospace`;
      ctx.textAlign = "center";

      for (const col of columns) {
        const prevRow = Math.floor(col.y);
        col.y += col.speed;
        const row = Math.floor(col.y);
        if (row === prevRow) continue;

        if (col.lastGlyph) {
          ctx.fillStyle = GLYPH_COLOR;
          ctx.fillText(col.lastGlyph, col.x, col.lastY);
        }

        let glyph: string;
        if (col.payload && col.index < col.payload.length) {
          glyph = col.payload[col.index];
          col.index++;
        } else {
          glyph = GLYPHS[(Math.random() * GLYPHS.length) | 0];
        }

        const py = row * rowHeight;
        ctx.fillStyle = HEAD_COLOR;
        ctx.fillText(glyph, col.x, py);
        col.lastY = py;
        col.lastGlyph = glyph;

        if (py - rowHeight * 16 > height) {
          Object.assign(col, spawn(col.x));
        }
      }
    };

    const loop = (t: number) => {
      raf = requestAnimationFrame(loop);
      if (t - last >= interval) {
        last = t;
        tick();
      }
    };

    const io = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting && !raf) {
        raf = requestAnimationFrame(loop);
      } else if (!entry.isIntersecting && raf) {
        cancelAnimationFrame(raf);
        raf = 0;
      }
    });
    io.observe(canvas);

    resize();
    const ro = new ResizeObserver(resize);
    ro.observe(parent);

    return () => {
      cancelAnimationFrame(raf);
      io.disconnect();
      ro.disconnect();
    };
  }, []);

  return (
    <>
      <canvas
        ref={canvasRef}
        className="pointer-events-none absolute inset-0 h-full w-full opacity-55"
      />

      {/* Readability veil — keeps the rain atmospheric, lets text breathe */}
      <div
        className="pointer-events-none absolute inset-0"
        style={{ background: `rgba(${bg}, 0.55)` }}
      />

      {/* Extra dim where content concentrates */}
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background: `radial-gradient(ellipse 85% 65% at 50% 42%, rgba(${bg},0.5) 0%, transparent 100%)`,
        }}
      />

      {/* Fade rain into the section edges */}
      <div
        className="pointer-events-none absolute inset-x-0 top-0 h-40"
        style={{ background: `linear-gradient(to bottom, rgb(${bg}), transparent)` }}
      />
      <div
        className="pointer-events-none absolute inset-x-0 bottom-0 h-40"
        style={{ background: `linear-gradient(to top, rgb(${bg}), transparent)` }}
      />
    </>
  );
}
