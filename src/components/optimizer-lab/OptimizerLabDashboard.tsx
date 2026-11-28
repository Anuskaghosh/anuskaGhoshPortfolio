"use client";

import Link from "next/link";
import { useEffect, useMemo, useRef, useState } from "react";

type Metric = {
  epoch: number;
  total_epochs: number;
  train_loss: number;
  val_loss: number;
  train_accuracy: number;
  val_accuracy: number;
};

type Status = "idle" | "connecting" | "training" | "stopping" | "completed" | "stopped" | "error";

const WS_BASE = process.env.NEXT_PUBLIC_OPTIMIZER_WS_URL;

function linePoints(values: number[], minOverride?: number, maxOverride?: number) {
  if (!values.length) return "";
  const min = minOverride ?? Math.min(...values);
  const max = maxOverride ?? Math.max(...values);
  const range = max - min || 1;
  return values.map((value, index) => {
    const x = values.length === 1 ? 5 : 5 + (index / (values.length - 1)) * 90;
    const y = 45 - ((value - min) / range) * 38;
    return `${x},${y}`;
  }).join(" ");
}

function MetricCard({ label, value, note }: { label: string; value: string; note: string }) {
  return (
    <div className="border border-white/10 bg-[#171714] p-5">
      <p className="text-[9px] uppercase tracking-[0.22em] text-white/40">{label}</p>
      <p className="mt-4 font-serif text-3xl tabular-nums">{value}</p>
      <p className="mt-2 text-[10px] text-white/30">{note}</p>
    </div>
  );
}

export default function OptimizerLabDashboard() {
  const [status, setStatus] = useState<Status>("idle");
  const [metrics, setMetrics] = useState<Metric[]>([]);
  const [error, setError] = useState("");
  const socketRef = useRef<WebSocket | null>(null);

  const latest = metrics[metrics.length - 1];
  const progress = latest ? (latest.epoch / latest.total_epochs) * 100 : 0;

  const trainLossPoints = useMemo(() => linePoints(metrics.map((m) => m.train_loss)), [metrics]);
  const valLossPoints = useMemo(() => linePoints(metrics.map((m) => m.val_loss)), [metrics]);
  const trainAccuracyPoints = useMemo(() => linePoints(metrics.map((m) => m.train_accuracy), 0, 100), [metrics]);
  const valAccuracyPoints = useMemo(() => linePoints(metrics.map((m) => m.val_accuracy), 0, 100), [metrics]);

  function startTraining() {
    if (socketRef.current && socketRef.current.readyState <= WebSocket.OPEN) return;
    if (!WS_BASE) {
      setError("The training API is not configured yet. Set NEXT_PUBLIC_OPTIMIZER_WS_URL to your deployed WebSocket base URL.");
      setStatus("error");
      return;
    }

    setError("");
    setMetrics([]);
    setStatus("connecting");

    const base = WS_BASE.replace(/\/$/, "").replace(/^http:/, "ws:").replace(/^https:/, "wss:");
    const socket = new WebSocket(`${base}/ws/train/adam`);
    socketRef.current = socket;

    socket.onopen = () => setStatus("training");

    socket.onmessage = (event) => {
      let message: Record<string, unknown>;
      try {
        message = JSON.parse(event.data) as Record<string, unknown>;
      } catch {
        setError("Received an unreadable message from the training service.");
        setStatus("error");
        return;
      }

      if (message.type === "progress") {
        setMetrics((current) => [...current, message as unknown as Metric]);
      } else if (message.type === "completed") {
        setStatus("completed");
      } else if (message.type === "stopped") {
        setStatus("stopped");
      } else if (message.type === "error") {
        setError(String(message.message ?? "The training service encountered an error."));
        setStatus("error");
      }
    };

    socket.onerror = () => {
      setError("Could not connect to the training service. Check the backend URL and deployment logs.");
      setStatus("error");
    };

    socket.onclose = () => {
      socketRef.current = null;
      setStatus((current) => current === "training" || current === "stopping" ? "stopped" : current);
    };
  }

  function stopTraining() {
    const socket = socketRef.current;
    if (socket?.readyState === WebSocket.OPEN) {
      setStatus("stopping");
      socket.send(JSON.stringify({ type: "stop" }));
    }
  }

  useEffect(() => {
    return () => {
      socketRef.current?.close();
      socketRef.current = null;
    };
  }, []);

  const statusLabel: Record<Status, string> = {
    idle: "Ready to run",
    connecting: "Connecting",
    training: "Training",
    stopping: "Stopping",
    completed: "Experiment complete",
    stopped: "Experiment stopped",
    error: "Connection / training error",
  };

  return (
    <main className="min-h-screen bg-[#11110f] text-[#efede6]">
      <div className="mx-auto max-w-[1500px] px-6 py-10 md:px-12 lg:px-20">
        <Link href="/#engineer" className="text-[9px] uppercase tracking-[0.3em] text-white/40 transition hover:text-white">← Back to portfolio</Link>

        <header className="mt-16 border-b border-white/10 pb-12 md:mt-24 md:pb-16">
          <div className="flex items-center gap-4"><span className="h-px w-10 bg-white/30" /><p className="text-[10px] uppercase tracking-[0.4em] text-white/40">Interactive research playground · 01</p></div>
          <h1 className="mt-12 font-serif text-[clamp(4rem,11vw,10rem)] leading-[0.78] tracking-[-0.06em]">Optimizer <span className="italic text-white/35">Lab.</span></h1>
          <div className="mt-10 grid gap-6 md:grid-cols-[1fr_280px] md:items-end">
            <p className="max-w-2xl text-sm leading-7 text-white/55">A hands-on exploration of how neural networks learn. Train a classifier with Adam, follow its learning curve and inspect how optimization changes its predictions.</p>
            <p className="text-[9px] uppercase leading-6 tracking-[0.2em] text-white/35 md:text-right">Deep learning / Optimization<br />PyTorch · Binary classification</p>
          </div>
        </header>

        <section className="grid gap-8 border-b border-white/10 py-10 md:grid-cols-[0.8fr_1.2fr] md:py-14">
          <div>
            <p className="text-[9px] uppercase tracking-[0.3em] text-white/35">01 / Experiment setup</p>
            <h2 className="mt-5 font-serif text-4xl">The first experiment.</h2>
            <p className="mt-4 max-w-sm text-xs leading-6 text-white/45">A fixed, reproducible baseline makes the first run easy to understand. Later experiments will allow visitors to compare optimizers and tune hyperparameters.</p>
          </div>
          <div className="grid gap-4 sm:grid-cols-3">
            <MetricCard label="Optimizer" value="Adam" note="Adaptive moment estimation" />
            <MetricCard label="Learning rate" value="0.001" note="Fixed baseline" />
            <MetricCard label="Epochs" value="100" note="Full training passes" />
            <div className="border border-white/10 bg-[#171714] p-5 sm:col-span-3">
              <p className="text-[9px] uppercase tracking-[0.22em] text-white/40">Dataset and task</p>
              <p className="mt-3 font-serif text-2xl">Make Moons · Binary classification</p>
              <p className="mt-2 text-xs leading-6 text-white/40">Two-dimensional synthetic data, stratified train/validation split, feature standardization and a small multilayer perceptron.</p>
            </div>
          </div>
        </section>

        <section className="grid gap-8 py-10 md:grid-cols-[0.8fr_1.2fr] md:py-14">
          <div>
            <p className="text-[9px] uppercase tracking-[0.3em] text-white/35">02 / Training monitor</p>
            <h2 className="mt-5 font-serif text-4xl">Watch the model learn.</h2>
            <p className="mt-4 max-w-sm text-xs leading-6 text-white/45">Each point is emitted by the running PyTorch model after an epoch. Training and validation metrics are kept separate so you can observe both learning and generalization.</p>
            <div className="mt-8 border border-white/10 p-5">
              <div className="flex items-center justify-between gap-3">
                <p className="text-[9px] uppercase tracking-[0.2em] text-white/35">Session status</p>
                <span className="text-[9px] uppercase tracking-[0.16em] text-[#c4b4df]">{statusLabel[status]}</span>
              </div>
              <div className="mt-5 h-px bg-white/10"><div className="h-px bg-[#b8a6d8] transition-all" style={{ width: `${progress}%` }} /></div>
              <div className="mt-3 flex justify-between text-[10px] text-white/35"><span>Epoch {latest?.epoch ?? 0}</span><span>100</span></div>
              <div className="mt-6 flex flex-wrap gap-3">
                <button type="button" onClick={startTraining} disabled={status === "connecting" || status === "training" || status === "stopping"} className="border border-[#b8a6d8]/60 bg-[#b8a6d8] px-5 py-3 text-[9px] uppercase tracking-[0.2em] text-[#11110f] transition hover:bg-[#d1c5e5] disabled:cursor-not-allowed disabled:opacity-40">{status === "completed" || status === "stopped" || status === "error" ? "Run again" : "Start Adam experiment"}</button>
                <button type="button" onClick={stopTraining} disabled={status !== "training"} className="border border-white/20 px-5 py-3 text-[9px] uppercase tracking-[0.2em] text-white/70 transition hover:border-white disabled:cursor-not-allowed disabled:opacity-30">Stop</button>
              </div>
              {error && <p role="alert" className="mt-4 break-words text-xs leading-5 text-rose-300">{error}</p>}
              {!WS_BASE && <p className="mt-4 text-[10px] leading-5 text-white/30">Local setup: configure NEXT_PUBLIC_OPTIMIZER_WS_URL after starting the FastAPI service.</p>}
            </div>
          </div>

          <div className="space-y-5">
            <div className="grid gap-4 sm:grid-cols-3">
              <MetricCard label="Training loss" value={latest ? latest.train_loss.toFixed(4) : "—"} note="Binary cross-entropy" />
              <MetricCard label="Validation loss" value={latest ? latest.val_loss.toFixed(4) : "—"} note="Held-out samples" />
              <MetricCard label="Validation accuracy" value={latest ? `${latest.val_accuracy.toFixed(2)}%` : "—"} note="Held-out samples" />
            </div>

            <div className="border border-white/10 bg-[#171714] p-5 md:p-7">
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/10 pb-4"><p className="text-[9px] uppercase tracking-[0.25em] text-white/40">Loss by epoch</p><div className="flex gap-4 text-[9px] text-white/45"><span>— Training</span><span className="text-[#b8a6d8]">— Validation</span></div></div>
              <svg viewBox="0 0 100 52" className="mt-6 h-52 w-full" role="img" aria-label="Live training and validation loss chart">
                {[8, 20, 32, 44].map((y) => <line key={y} x1="5" y1={y} x2="95" y2={y} stroke="white" opacity=".1" strokeDasharray="1 2" />)}
                {metrics.length > 0 && <><polyline points={trainLossPoints} fill="none" stroke="#efede6" strokeWidth="1.15" vectorEffect="non-scaling-stroke" /><polyline points={valLossPoints} fill="none" stroke="#b8a6d8" strokeWidth="1.15" vectorEffect="non-scaling-stroke" /></>}
              </svg>
              <p className="text-[10px] text-white/30">{metrics.length ? `${metrics.length} real epoch updates received.` : "The chart will populate when a training session begins."}</p>
            </div>

            <div className="border border-white/10 bg-[#171714] p-5 md:p-7">
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/10 pb-4"><p className="text-[9px] uppercase tracking-[0.25em] text-white/40">Accuracy by epoch</p><div className="flex gap-4 text-[9px] text-white/45"><span>— Training</span><span className="text-[#b8a6d8]">— Validation</span></div></div>
              <svg viewBox="0 0 100 52" className="mt-6 h-44 w-full" role="img" aria-label="Live training and validation accuracy chart">
                {[8, 20, 32, 44].map((y) => <line key={y} x1="5" y1={y} x2="95" y2={y} stroke="white" opacity=".1" strokeDasharray="1 2" />)}
                {metrics.length > 0 && <><polyline points={trainAccuracyPoints} fill="none" stroke="#efede6" strokeWidth="1.15" vectorEffect="non-scaling-stroke" /><polyline points={valAccuracyPoints} fill="none" stroke="#b8a6d8" strokeWidth="1.15" vectorEffect="non-scaling-stroke" /></>}
              </svg>
              <p className="text-[10px] text-white/30">{metrics.length ? "Accuracy is measured after each epoch." : "No accuracy measurements yet."}</p>
            </div>
          </div>
        </section>

        <section className="grid gap-8 border-t border-white/10 py-10 md:grid-cols-[0.8fr_1.2fr] md:py-14">
          <div><p className="text-[9px] uppercase tracking-[0.3em] text-white/35">03 / Network architecture</p><h2 className="mt-5 font-serif text-4xl">From inputs to predictions.</h2><p className="mt-4 text-xs leading-6 text-white/45">A feed-forward classifier learns a nonlinear boundary between two classes using two input features and two hidden layers.</p></div>
          <div className="border border-white/10 bg-[#171714] p-6">
            <svg viewBox="0 0 620 230" className="w-full" role="img" aria-label="Neural network with two input units, two hidden layers and one output unit">
              {Array.from({ length: 2 }, (_, i) => Array.from({ length: 5 }, (_, j) => <line key={`a-${i}-${j}`} x1="55" y1={75 + i * 75} x2="220" y2={35 + j * 38} stroke="#b8a6d8" opacity=".22" />))}
              {Array.from({ length: 5 }, (_, i) => Array.from({ length: 4 }, (_, j) => <line key={`b-${i}-${j}`} x1="220" y1={35 + i * 38} x2="395" y2={54 + j * 40} stroke="#b8a6d8" opacity=".22" />))}
              {Array.from({ length: 4 }, (_, i) => <line key={`c-${i}`} x1="395" y1={54 + i * 40} x2="565" y2="112" stroke="#b8a6d8" opacity=".22" />)}
              {[0, 1].map((i) => <circle key={`in-${i}`} cx="55" cy={75 + i * 75} r="10" fill="#efede6" />)}
              {[0, 1, 2, 3, 4].map((i) => <circle key={`h1-${i}`} cx="220" cy={35 + i * 38} r="9" fill="#b8a6d8" />)}
              {[0, 1, 2, 3].map((i) => <circle key={`h2-${i}`} cx="395" cy={54 + i * 40} r="9" fill="#b8a6d8" />)}
              <circle cx="565" cy="112" r="11" fill="#efede6" />
              <g fill="#efede6" fontSize="10" textAnchor="middle"><text x="55" y="212">Input</text><text x="220" y="212">Hidden 1</text><text x="395" y="212">Hidden 2</text><text x="565" y="212">Output</text></g>
            </svg>
            <p className="mt-4 text-[10px] leading-5 text-white/35">Schematic illustration of the model architecture; the trained parameters remain in the server-side PyTorch session.</p>
          </div>
        </section>

        <footer className="border-t border-white/10 py-10 text-[9px] uppercase tracking-[0.25em] text-white/30">Optimizer Lab · Anuska Ghosh · Interactive deep learning experiment</footer>
      </div>
    </main>
  );
}
