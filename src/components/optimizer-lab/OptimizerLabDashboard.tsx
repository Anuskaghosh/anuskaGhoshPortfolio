"use client";

import Link from "next/link";
import { useMemo, useState } from "react";

type Optimizer = "Adam" | "SGD" | "Momentum" | "RMSprop" | "AdamW";

export default function OptimizerLabDashboard() {
  const [optimizer, setOptimizer] = useState<Optimizer>("Adam");
  const [learningRate, setLearningRate] = useState("0.001");
  const [epochs, setEpochs] = useState(100);
  const [dataset, setDataset] = useState("moons");

  const preview = useMemo(() => Array.from({ length: 40 }, (_, i) => {
    const t = i / 39;
    return { x: 8 + t * 84, y: 9 + (1 - Math.exp(-4 * t)) * 42 + Math.sin(i * 0.65) * (8 * (1 - t)) };
  }), []);

  return (
    <main className="min-h-screen bg-[#11110f] text-[#efede6]">
      <div className="mx-auto max-w-[1500px] px-6 py-10 md:px-12 lg:px-20">
        <Link href="/#engineer" className="text-[9px] uppercase tracking-[0.3em] text-white/40 transition hover:text-white">← Back to portfolio</Link>
        <header className="mt-16 border-b border-white/10 pb-12 md:mt-24 md:pb-16">
          <div className="flex items-center gap-4"><span className="h-px w-10 bg-white/30" /><p className="text-[10px] uppercase tracking-[0.4em] text-white/40">Interactive research playground · 01</p></div>
          <h1 className="mt-12 font-serif text-[clamp(4rem,11vw,10rem)] leading-[0.78] tracking-[-0.06em]">Optimizer <span className="italic text-white/35">Lab.</span></h1>
          <div className="mt-10 grid gap-6 md:grid-cols-[1fr_280px] md:items-end">
            <p className="max-w-2xl text-sm leading-7 text-white/55">A hands-on exploration of how neural networks learn. Configure an experiment, train a classifier and observe how optimization changes its parameters and performance.</p>
            <p className="text-[9px] uppercase leading-6 tracking-[0.2em] text-white/35 md:text-right">Deep learning / Optimization<br />PyTorch · Binary classification</p>
          </div>
        </header>

        <section className="grid gap-8 border-b border-white/10 py-10 md:grid-cols-[0.8fr_1.2fr] md:py-14">
          <div>
            <p className="text-[9px] uppercase tracking-[0.3em] text-white/35">01 / Experiment setup</p>
            <h2 className="mt-5 font-serif text-4xl">Choose the conditions.</h2>
            <p className="mt-4 max-w-sm text-xs leading-6 text-white/45">Start with Adam at a learning rate of 0.001 for 100 epochs. The controls below define the experiment; the live execution will be enabled when the training API is deployed.</p>
          </div>
          <div className="grid gap-5 sm:grid-cols-2">
            <label className="block"><span className="text-[9px] uppercase tracking-[0.2em] text-white/40">Optimizer</span><select value={optimizer} onChange={(e) => setOptimizer(e.target.value as Optimizer)} className="mt-3 w-full border border-white/15 bg-[#181816] px-4 py-3 text-sm outline-none focus:border-white/50">{(["Adam", "SGD", "Momentum", "RMSprop", "AdamW"] as Optimizer[]).map((item) => <option key={item}>{item}</option>)}</select></label>
            <label className="block"><span className="text-[9px] uppercase tracking-[0.2em] text-white/40">Learning rate</span><select value={learningRate} onChange={(e) => setLearningRate(e.target.value)} className="mt-3 w-full border border-white/15 bg-[#181816] px-4 py-3 text-sm outline-none focus:border-white/50"><option value="0.0001">0.0001</option><option value="0.001">0.001</option><option value="0.01">0.01</option></select></label>
            <label className="block"><span className="text-[9px] uppercase tracking-[0.2em] text-white/40">Dataset</span><select value={dataset} onChange={(e) => setDataset(e.target.value)} className="mt-3 w-full border border-white/15 bg-[#181816] px-4 py-3 text-sm outline-none focus:border-white/50"><option value="moons">Make Moons</option><option value="circles">Make Circles (planned)</option></select></label>
            <label className="block"><span className="flex justify-between text-[9px] uppercase tracking-[0.2em] text-white/40">Epochs <span className="text-white">{epochs}</span></span><input type="range" min="50" max="300" step="50" value={epochs} onChange={(e) => setEpochs(Number(e.target.value))} className="mt-5 w-full accent-[#b8a6d8]" /></label>
          </div>
        </section>

        <section className="grid gap-8 py-10 md:grid-cols-[0.8fr_1.2fr] md:py-14">
          <div>
            <p className="text-[9px] uppercase tracking-[0.3em] text-white/35">02 / Training monitor</p>
            <h2 className="mt-5 font-serif text-4xl">Observe the learning.</h2>
            <p className="mt-4 max-w-sm text-xs leading-6 text-white/45">When the training service is connected, this area will show metrics emitted by the actual PyTorch model—not fabricated example values.</p>
            <div className="mt-8 border border-white/10 p-5">
              <p className="text-[9px] uppercase tracking-[0.2em] text-white/35">Current configuration</p>
              <div className="mt-5 flex justify-between border-b border-white/10 py-3 text-xs"><span className="text-white/45">Optimizer</span><span>{optimizer}</span></div>
              <div className="flex justify-between border-b border-white/10 py-3 text-xs"><span className="text-white/45">Learning rate</span><span className="font-mono">{learningRate}</span></div>
              <div className="flex justify-between border-b border-white/10 py-3 text-xs"><span className="text-white/45">Epochs</span><span>{epochs}</span></div>
              <div className="flex justify-between py-3 text-xs"><span className="text-white/45">Dataset</span><span>{dataset === "moons" ? "Make Moons" : "Make Circles · planned"}</span></div>
            </div>
          </div>
          <div className="border border-white/10 bg-[#171714] p-5 md:p-7">
            <div className="flex items-center justify-between border-b border-white/10 pb-4"><p className="text-[9px] uppercase tracking-[0.25em] text-white/40">Training loss · preview</p><span className="text-[9px] text-white/35">Awaiting backend</span></div>
            <svg viewBox="0 0 100 64" className="mt-6 h-64 w-full" role="img" aria-label="Illustrative loss curve placeholder">
              {[12, 28, 44, 60].map((y) => <line key={y} x1="5" y1={y} x2="95" y2={y} stroke="white" opacity=".1" strokeDasharray="1 2" />)}
              <polyline points={preview.map((p) => `${p.x},${p.y}`).join(" ")} fill="none" stroke="#b8a6d8" strokeWidth="1.2" vectorEffect="non-scaling-stroke" />
            </svg>
            <p className="text-xs leading-6 text-white/40">Illustrative curve only. Actual chart points will appear after a real training run starts.</p>
            <button type="button" disabled className="mt-7 w-full cursor-not-allowed border border-white/15 px-5 py-4 text-[9px] uppercase tracking-[0.25em] text-white/35">Training API not connected yet</button>
          </div>
        </section>

        <section className="grid gap-8 border-t border-white/10 py-10 md:grid-cols-2 md:py-14">
          <div><p className="text-[9px] uppercase tracking-[0.3em] text-white/35">03 / Network view</p><h2 className="mt-5 font-serif text-4xl">From inputs to predictions.</h2><p className="mt-4 text-xs leading-6 text-white/45">A compact feed-forward classifier will learn a two-class decision boundary from the selected dataset.</p></div>
          <div className="flex min-h-48 items-center justify-center border border-white/10 bg-[#171714] p-6"><div className="grid w-full max-w-md grid-cols-4 gap-4 text-center text-[9px] uppercase tracking-[0.15em] text-white/45"><div className="space-y-4"><span className="mx-auto block h-3 w-3 rounded-full border border-white/50" /><span className="mx-auto block h-3 w-3 rounded-full border border-white/50" /><span className="mx-auto block h-3 w-3 rounded-full border border-white/50" /><p>Input</p></div><div className="space-y-4"><span className="mx-auto block h-3 w-3 rounded-full bg-[#b8a6d8]" /><span className="mx-auto block h-3 w-3 rounded-full bg-[#b8a6d8]" /><span className="mx-auto block h-3 w-3 rounded-full bg-[#b8a6d8]" /><p>Hidden</p></div><div className="space-y-4"><span className="mx-auto block h-3 w-3 rounded-full bg-[#b8a6d8]" /><span className="mx-auto block h-3 w-3 rounded-full bg-[#b8a6d8]" /><span className="mx-auto block h-3 w-3 rounded-full bg-[#b8a6d8]" /><p>Hidden</p></div><div className="space-y-4"><span className="mx-auto block h-3 w-3 rounded-full border border-white/50" /><p className="mt-8">Output</p></div></div></div>
        </section>

        <footer className="border-t border-white/10 py-10 text-[9px] uppercase tracking-[0.25em] text-white/30">Optimizer Lab · Anuska Ghosh · Interactive deep learning experiment</footer>
      </div>
    </main>
  );
}
