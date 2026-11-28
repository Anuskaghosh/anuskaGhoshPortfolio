"use client";

import Link from "next/link";
import { motion } from "framer-motion";

const points = Array.from({ length: 34 }, (_, i) => ({
  x: 5 + i * 2.7,
  y: 52 - Math.log1p(i) * 14 + Math.sin(i * 0.72) * (16 / (i + 2)),
}));

export default function OptimizerLabPreview() {
  const path = points.map((p, i) => `${i ? "L" : "M"} ${p.x} ${p.y}`).join(" ");

  return (
    <section className="relative overflow-hidden border-y border-white/10 bg-[#11110f] text-[#efede6]">
      <div className="mx-auto grid max-w-[1500px] gap-14 px-6 py-24 md:px-12 md:py-32 lg:grid-cols-[1fr_0.9fr] lg:items-center lg:px-20">
        <div>
          <div className="flex items-center gap-4">
            <span className="h-px w-10 bg-white/30" />
            <p className="text-[10px] uppercase tracking-[0.4em] text-white/40">Featured experiment · Deep learning</p>
          </div>
          <motion.h2 initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.8 }} className="mt-12 max-w-3xl font-serif text-[clamp(3.5rem,8vw,7.5rem)] leading-[0.82] tracking-[-0.055em]">
            Optimizer
            <br />
            <span className="ml-[10%] italic text-white/35">Lab.</span>
          </motion.h2>
          <p className="mt-10 max-w-xl text-sm leading-7 text-white/55">
            What makes a neural network learn? Explore the mechanics of optimization through a live, hands-on experiment. Train a model, follow its learning curve, and see how parameter updates shape its decision boundary.
          </p>
          <div className="mt-8 flex flex-wrap gap-x-6 gap-y-3 text-[9px] uppercase tracking-[0.22em] text-white/35">
            <span>PyTorch</span><span>Adam optimizer</span><span>Live metrics</span><span>Interactive ML</span>
          </div>
          <Link href="/optimizer-lab" className="mt-12 inline-flex items-center gap-5 border border-white/25 px-6 py-4 text-[10px] uppercase tracking-[0.24em] transition hover:border-white hover:bg-white hover:text-[#11110f]">
            Enter the experiment <span aria-hidden="true">↗</span>
          </Link>
        </div>

        <motion.div initial={{ opacity: 0, y: 28 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.9, delay: 0.15 }} className="border border-white/10 bg-[#171714] p-5 md:p-7">
          <div className="flex items-center justify-between border-b border-white/10 pb-4">
            <p className="text-[9px] uppercase tracking-[0.28em] text-white/45">Training trace / Preview</p>
            <span className="flex items-center gap-2 text-[9px] uppercase tracking-[0.2em] text-white/45"><span className="h-1.5 w-1.5 rounded-full bg-[#b8a6d8]" /> Interactive lab</span>
          </div>
          <div className="mt-7 flex items-end justify-between">
            <div><p className="text-[9px] uppercase tracking-[0.2em] text-white/35">Optimizer</p><p className="mt-2 font-serif text-3xl">Adam</p></div>
            <div className="text-right"><p className="text-[9px] uppercase tracking-[0.2em] text-white/35">Learning rate</p><p className="mt-2 font-mono text-sm">0.001</p></div>
          </div>
          <div className="mt-8 border border-white/10 p-3">
            <div className="flex justify-between text-[9px] uppercase tracking-[0.17em] text-white/35"><span>Loss landscape</span><span>Illustrative preview</span></div>
            <svg viewBox="0 0 100 64" role="img" aria-label="Illustrative descending loss curve" className="mt-4 h-48 w-full overflow-visible">
              {[16, 32, 48].map((y) => <line key={y} x1="4" y1={y} x2="96" y2={y} stroke="white" opacity=".09" strokeDasharray="1 2" />)}
              <path d={path} fill="none" stroke="#b8a6d8" strokeWidth="1.2" vectorEffect="non-scaling-stroke" />
              <circle cx={points[points.length - 1].x} cy={points[points.length - 1].y} r="1.8" fill="#efede6" />
            </svg>
            <div className="flex justify-between text-[9px] text-white/35"><span>Epoch 1</span><span>Epoch 100</span></div>
          </div>
          <p className="mt-5 text-xs leading-6 text-white/40">A preview of the experiment interface. Live metrics will be displayed only when a real training session is connected.</p>
        </motion.div>
      </div>
    </section>
  );
}
