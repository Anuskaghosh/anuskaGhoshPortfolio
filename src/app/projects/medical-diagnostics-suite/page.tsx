import type { Metadata } from "next";
import Link from "next/link";
import CodeRain from "@/components/CodeRain";

export const metadata: Metadata = {
  title: "Medical Diagnostics Suite — Anuska Ghosh",
  description:
    "A deep learning platform for medical image classification — VGG16 transfer learning on melanoma skin cancer detection with Grad-CAM explainability.",
};

const stats = [
  { value: "10,605", label: "Dataset images" },
  { value: "91%", label: "Test accuracy" },
  { value: "91.9%", label: "Peak val. accuracy" },
  { value: "22", label: "Training epochs" },
];

const pipeline = [
  {
    step: "01",
    title: "Dataset",
    body: "Kaggle melanoma skin cancer dataset — 10,605 dermoscopic images across two classes (benign / malignant), split into 7,684 train, 1,921 validation and 1,000 test samples.",
  },
  {
    step: "02",
    title: "Augmentation",
    body: "On-the-fly ImageDataGenerator augmentation — 25° rotations, 12% width/height shifts, 12% shear, 12% zoom and horizontal flips — to fight overfitting on a limited medical dataset.",
  },
  {
    step: "03",
    title: "Transfer learning",
    body: "VGG16 pretrained on ImageNet (include_top=False) as the feature extractor, feeding a custom head of GlobalAveragePooling → BatchNormalization → Dropout → Dense softmax over 2 classes.",
  },
  {
    step: "04",
    title: "Two-phase training",
    body: "Phase 1 trains the classifier head for 12 epochs with the base frozen (Adam, lr 1e-4). Phase 2 unfreezes VGG16's block5 and fine-tunes for 10 epochs at lr 1e-5.",
  },
  {
    step: "05",
    title: "Regularization",
    body: "Class weights counter label imbalance; EarlyStopping (patience 6), ReduceLROnPlateau (factor 0.5) and ModelCheckpoint keep the best-val-loss weights.",
  },
  {
    step: "06",
    title: "Explainability",
    body: "Grad-CAM heatmaps over the last convolutional block reveal which regions of the lesion drive each prediction — critical for trusting a medical model.",
  },
];

const report = [
  { cls: "benign", precision: "0.87", recall: "0.97", f1: "0.91", support: 500 },
  { cls: "malignant", precision: "0.96", recall: "0.85", f1: "0.90", support: 500 },
];

export default function MedicalDiagnosticsPage() {
  return (
    <main className="relative min-h-screen overflow-hidden bg-[#11110f] text-[#efede6]">
      <CodeRain />

      <div className="relative z-10 mx-auto max-w-[1500px] px-6 py-10 md:px-12 md:py-14 lg:px-20">

        {/* ── NAV ── */}
        <nav className="flex items-center justify-between">
          <Link
            href="/#engineer"
            className="group flex items-center gap-3 text-[10px] uppercase tracking-[0.35em] text-white/40 transition-colors hover:text-white/80"
          >
            <span className="transition-transform duration-300 group-hover:-translate-x-1">←</span>
            Engineer
          </Link>

          <p className="text-[10px] uppercase tracking-[0.35em] text-white/40">
            Case study — 01
          </p>
        </nav>

        {/* ── HERO ── */}
        <header className="mt-16 grid gap-12 md:mt-24 md:grid-cols-[1.4fr_1fr] md:items-end">
          <div>
            <p className="text-[10px] uppercase tracking-[0.35em] text-[#d99a4e]">
              Deep Learning · Computer Vision · Healthcare
            </p>

            <h1 className="mt-6 font-serif text-[clamp(3.5rem,8vw,8rem)] leading-[0.82] tracking-[-0.055em]">
              Medical
              <br />
              Diagnostics
              <br />
              <span className="italic text-white/30">Suite.</span>
            </h1>

            <p className="mt-8 max-w-xl border border-white/10 bg-[#14130f]/80 p-6 text-sm leading-7 text-white/60 backdrop-blur-md md:text-base md:leading-8">
              A multi-model medical imaging platform built around specialized
              deep learning models for brain tumor, breast cancer, pneumonia
              and skin cancer detection — anchored by a fine-tuned VGG16
              melanoma classifier with Grad-CAM explainability.
            </p>

            <a
              href="https://github.com/Anuskaghosh/AI-Medical-Diagnostic-Suite"
              target="_blank"
              rel="noreferrer"
              className="group mt-10 inline-flex items-center gap-3 border border-white/20 px-6 py-3 text-[10px] uppercase tracking-[0.3em] text-white/70 transition-all duration-300 hover:border-[#d99a4e]/60 hover:text-[#d99a4e]"
            >
              View repository
              <span className="transition-transform duration-300 group-hover:translate-x-1">→</span>
            </a>
          </div>

          <div className="relative aspect-[4/5] overflow-hidden">
            <img
              src="/images/projects/medical-diagnostics.jpg"
              alt="Fluorescence microscopy of cell nuclei"
              className="h-full w-full object-cover opacity-80"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#11110f] via-transparent to-transparent" />
          </div>
        </header>

        {/* ── STATS ── */}
        <section className="mt-24 grid grid-cols-2 gap-px bg-white/10 md:mt-32 md:grid-cols-4">
          {stats.map((s) => (
            <div key={s.label} className="bg-[#11110f] px-6 py-10 md:py-14">
              <p className="font-serif text-4xl text-[#d99a4e] md:text-6xl">{s.value}</p>
              <p className="mt-3 text-[9px] uppercase tracking-[0.3em] text-white/40">
                {s.label}
              </p>
            </div>
          ))}
        </section>

        {/* ── PIPELINE ── */}
        <section className="mt-24 md:mt-32">
          <div className="flex items-center gap-4">
            <span className="h-px w-10 bg-white/30" />
            <p className="text-[10px] uppercase tracking-[0.45em] text-white/40">
              How it works
            </p>
          </div>

          <h2 className="mt-10 max-w-3xl font-serif text-4xl leading-[0.95] tracking-[-0.03em] md:text-6xl">
            From raw dermoscopy
            <span className="italic text-white/30"> to a diagnosis-grade prediction.</span>
          </h2>

          <div className="mt-14 grid gap-10 md:grid-cols-2 lg:grid-cols-3">
            {pipeline.map((p) => (
              <div
                key={p.step}
                className="border border-white/10 bg-[#14130f]/85 p-7 backdrop-blur-md transition-colors duration-300 hover:border-[#d99a4e]/40"
              >
                <p className="font-mono text-xs text-[#d99a4e]">{p.step}</p>
                <h3 className="mt-3 font-serif text-2xl">{p.title}</h3>
                <p className="mt-4 text-sm leading-7 text-white/55">{p.body}</p>
              </div>
            ))}
          </div>
        </section>

        {/* ── RESULTS ── */}
        <section className="mt-24 md:mt-32">
          <div className="flex items-center gap-4">
            <span className="h-px w-10 bg-white/30" />
            <p className="text-[10px] uppercase tracking-[0.45em] text-white/40">
              Results
            </p>
          </div>

          <h2 className="mt-10 max-w-3xl font-serif text-4xl leading-[0.95] tracking-[-0.03em] md:text-6xl">
            91% accurate
            <span className="italic text-white/30"> on 1,000 unseen scans.</span>
          </h2>

          <div className="mt-14 grid items-stretch gap-10 md:grid-cols-2">

            {/* Confusion matrix */}
            <div className="flex flex-col border border-white/10 bg-[#14130f]/85 p-8 backdrop-blur-md">
              <p className="text-[10px] uppercase tracking-[0.45em] text-white/40">
                Confusion matrix — held-out test set
              </p>

              <div className="mt-10 flex flex-1 items-center justify-center">
                <div className="grid w-full max-w-md grid-cols-[auto_1fr_1fr] gap-3 text-center font-mono">

                  <div className="col-span-3 pb-1 text-center text-[9px] uppercase tracking-[0.35em] text-white/30">
                    Predicted
                  </div>

                  <div />
                  <p className="pb-1 text-[9px] uppercase tracking-[0.25em] text-white/40">Benign</p>
                  <p className="pb-1 text-[9px] uppercase tracking-[0.25em] text-white/40">Malignant</p>

                  <p className="flex items-center justify-end pr-3 text-[9px] uppercase tracking-[0.25em] text-white/40">
                    True<br />benign
                  </p>
                  <div className="border border-[#d99a4e]/50 bg-[#d99a4e]/10 px-4 py-7">
                    <p className="text-3xl text-[#d99a4e]">483</p>
                    <p className="mt-1 text-[9px] uppercase tracking-[0.2em] text-[#d99a4e]/60">TN · 96.6%</p>
                  </div>
                  <div className="border border-white/10 px-4 py-7">
                    <p className="text-3xl text-white/40">17</p>
                    <p className="mt-1 text-[9px] uppercase tracking-[0.2em] text-white/25">FP · 3.4%</p>
                  </div>

                  <p className="flex items-center justify-end pr-3 text-[9px] uppercase tracking-[0.25em] text-white/40">
                    True<br />malignant
                  </p>
                  <div className="border border-white/10 px-4 py-7">
                    <p className="text-3xl text-white/40">73</p>
                    <p className="mt-1 text-[9px] uppercase tracking-[0.2em] text-white/25">FN · 14.6%</p>
                  </div>
                  <div className="border border-[#d99a4e]/50 bg-[#d99a4e]/10 px-4 py-7">
                    <p className="text-3xl text-[#d99a4e]">427</p>
                    <p className="mt-1 text-[9px] uppercase tracking-[0.2em] text-[#d99a4e]/60">TP · 85.4%</p>
                  </div>

                </div>
              </div>

              <div className="mt-10 grid grid-cols-3 gap-px bg-white/10">
                {[
                  { v: "85.4%", l: "Sensitivity" },
                  { v: "96.6%", l: "Specificity" },
                  { v: "96.2%", l: "PPV" },
                ].map((m) => (
                  <div key={m.l} className="bg-[#14130f] px-3 py-4 text-center">
                    <p className="font-mono text-sm text-[#d99a4e]">{m.v}</p>
                    <p className="mt-1 text-[8px] uppercase tracking-[0.2em] text-white/35">{m.l}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Classification report */}
            <div className="flex flex-col border border-white/10 bg-[#14130f]/85 p-8 backdrop-blur-md">
              <p className="text-[10px] uppercase tracking-[0.45em] text-white/40">
                Classification report
              </p>

              <div className="mt-10 flex-1">
                <table className="w-full font-mono text-sm">
                  <thead>
                    <tr className="border-b border-white/15 text-left text-[9px] uppercase tracking-[0.25em] text-white/35">
                      <th className="pb-4 font-normal">Class</th>
                      <th className="pb-4 font-normal">Precision</th>
                      <th className="pb-4 font-normal">Recall</th>
                      <th className="pb-4 font-normal">F1</th>
                      <th className="pb-4 text-right font-normal">N</th>
                    </tr>
                  </thead>
                  <tbody>
                    {report.map((r) => (
                      <tr key={r.cls} className="border-b border-white/5 text-white/60">
                        <td className="py-5 text-white/85">{r.cls}</td>
                        <td className="py-5">{r.precision}</td>
                        <td className="py-5">{r.recall}</td>
                        <td className="py-5">{r.f1}</td>
                        <td className="py-5 text-right">{r.support}</td>
                      </tr>
                    ))}
                    <tr className="text-[#d99a4e]">
                      <td className="py-5">accuracy</td>
                      <td className="py-5" colSpan={4}>0.91 · 1,000 images</td>
                    </tr>
                  </tbody>
                </table>
              </div>

              <div className="mt-8 border-l-2 border-[#d99a4e]/60 pl-5">
                <p className="text-[9px] uppercase tracking-[0.3em] text-[#d99a4e]/70">
                  Recall over precision
                </p>
                <p className="mt-3 text-sm leading-7 text-white/50">
                  The inference helper flags a lesion as malignant above a 0.3
                  probability threshold — deliberately trading precision for
                  recall, because in a screening context a missed malignancy
                  costs far more than a false alarm.
                </p>
              </div>
            </div>

          </div>
        </section>

        {/* ── ALSO IN THE SUITE ── */}
        <section className="mt-24 grid gap-12 border-t border-white/10 pt-16 md:mt-32 md:grid-cols-[0.8fr_1.2fr] md:pt-20">
          <div>
            <p className="text-[9px] uppercase tracking-[0.35em] text-white/30">
              Also in the repository
            </p>
          </div>

          <div className="border border-white/10 bg-[#14130f]/85 p-8 backdrop-blur-md">
            <h3 className="font-serif text-2xl md:text-3xl">
              Keras hyperparameter tuning
            </h3>
            <p className="mt-5 max-w-2xl text-sm leading-7 text-white/45">
              A companion notebook applies Keras Tuner RandomSearch to the
              Pima Indians Diabetes dataset — sweeping optimizers
              (adam / sgd / rmsprop / adadelta), layer widths and depths to
              find the best-performing binary classifier configuration, a
              methodology carried into every model in the suite.
            </p>

            <div className="mt-8 flex flex-wrap gap-x-5 gap-y-3">
              {[
                "TensorFlow",
                "Keras",
                "VGG16",
                "Grad-CAM",
                "Keras Tuner",
                "scikit-learn",
                "OpenCV",
                "NumPy",
                "Matplotlib",
                "Kaggle",
              ].map((t) => (
                <span
                  key={t}
                  className="text-[9px] uppercase tracking-[0.18em] text-white/35"
                >
                  {t}
                </span>
              ))}
            </div>
          </div>
        </section>

        {/* ── FOOTER ── */}
        <footer className="mt-24 flex flex-col items-start justify-between gap-8 border-t border-white/10 py-12 md:mt-32 md:flex-row md:items-center">
          <Link
            href="/#engineer"
            className="group flex items-center gap-4 border border-white/20 px-10 py-5 text-xs uppercase tracking-[0.3em] text-white/70 transition-all duration-300 hover:border-[#d99a4e]/60 hover:text-[#d99a4e]"
          >
            <span className="text-base transition-transform duration-300 group-hover:-translate-x-1">←</span>
            Back to projects
          </Link>

          <p className="text-[10px] uppercase tracking-[0.35em] text-white/25">
            Anuska Ghosh — Engineer
          </p>
        </footer>

      </div>
    </main>
  );
}
