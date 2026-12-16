import type { Metadata } from "next";
import Link from "next/link";
import CodeRain from "@/components/CodeRain";

export const metadata: Metadata = {
  title: "KaliVision AI — Anuska Ghosh",
  description:
    "A cinematic AI-powered heritage platform — retrieval-based bilingual assistant, OpenStreetMap data pipelines and route intelligence, built with Streamlit and Python.",
};

const stats = [
  { value: "11", label: "Curated AI intents" },
  { value: "86", label: "Metro stations audited" },
  { value: "5", label: "Kolkata metro lines" },
  { value: "~6K", label: "Lines of Python" },
];

const pipeline = [
  {
    step: "01",
    title: "Curated knowledge base",
    body: "The assistant draws on KALI_KB — a hand-built bilingual corpus of devotional knowledge covering Kali Puja, Dakshineswar, Kalighat, murti craftsmanship, Shyama Sangeet, offerings and visarjan, each entry keyed by intent terms.",
  },
  {
    step: "02",
    title: "Intent retrieval",
    body: "Queries are scored against every entry's keyword set — the entry with maximum term overlap wins. A lightweight retrieval approach that answers without an LLM, with a graceful fallback when no intent matches.",
  },
  {
    step: "03",
    title: "Bilingual generation",
    body: "A compose() layer renders the matched entry in English, বাংলা, or both — user-selectable via pills — plus a session-persistent chat stream with suggested 'sacred questions'.",
  },
  {
    step: "04",
    title: "Geo data pipeline",
    body: "OpenStreetMap Overpass data is extracted and normalized into an 86-station inventory across Kolkata's five metro lines — bilingual names, aliases, OSM node references and confidence-scored coordinates.",
  },
  {
    step: "05",
    title: "Data-quality auditing",
    body: "Automated validation scripts emit a quality report — 62 verified coordinates, 24 flagged for manual review, 5 interchanges detected, and zero conflicting line assignments or operational statuses.",
  },
  {
    step: "06",
    title: "Route intelligence",
    body: "A dedicated metro module layers an OSRM routing client (with request throttling), geocoding and haversine distance services over the audited dataset to power live trip planning on the map.",
  },
];

const roadmap = [
  "Trained murti & pandal image classifier (PyTorch)",
  "Full LLM + RAG conversational assistant",
  "Interactive map of Kolkata's Kali temples",
  "Community photo & bhog recipe submissions",
  "Bengali-first interface mode",
];

const snippet = `def divine_answer(q):
    ql = q.lower()
    best, score = None, 0
    for e in KALI_KB:
        s = sum(1 for k in e["keys"] if k in ql)
        if s > score:
            best, score = e, s
    return best`;

export default function KaliVisionPage() {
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
            Case study — 02
          </p>
        </nav>

        {/* ── HERO ── */}
        <header className="mt-16 grid gap-12 md:mt-24 md:grid-cols-[1.4fr_1fr] md:items-end">
          <div>
            <p className="text-[10px] uppercase tracking-[0.35em] text-[#d99a4e]">
              Streamlit · Python · Deployed Live
            </p>

            <h1 className="mt-6 font-serif text-[clamp(3.5rem,8vw,8rem)] leading-[0.82] tracking-[-0.055em]">
              KaliVision
              <br />
              <span className="italic text-white/30">AI.</span>
            </h1>

            <p className="mt-8 max-w-xl border border-white/10 bg-[#14130f]/80 p-6 text-sm leading-7 text-white/60 backdrop-blur-md md:text-base md:leading-8">
              A cinematic, AI-powered heritage platform for Bengal — a
              retrieval-based bilingual assistant that answers questions
              about Maa Kali's lore, wired over audited OpenStreetMap data
              pipelines, route intelligence and dataset analytics.
            </p>

            <div className="mt-10 flex flex-wrap gap-4">
              <a
                href="https://kalivisionai.anuskaghosh.com/"
                target="_blank"
                rel="noreferrer"
                className="group inline-flex items-center gap-3 border border-[#d99a4e]/50 bg-[#d99a4e]/10 px-6 py-3 text-[10px] uppercase tracking-[0.3em] text-[#d99a4e] transition-all duration-300 hover:bg-[#d99a4e]/20"
              >
                Open live app
                <span className="transition-transform duration-300 group-hover:translate-x-1">↗</span>
              </a>

              <a
                href="https://github.com/Anuskaghosh/Kali_vision_ai"
                target="_blank"
                rel="noreferrer"
                className="group inline-flex items-center gap-3 border border-white/20 px-6 py-3 text-[10px] uppercase tracking-[0.3em] text-white/70 transition-all duration-300 hover:border-[#d99a4e]/60 hover:text-[#d99a4e]"
              >
                View repository
                <span className="transition-transform duration-300 group-hover:translate-x-1">→</span>
              </a>
            </div>
          </div>

          <div className="relative aspect-[4/5] overflow-hidden">
            <img
              src="/images/projects/kalivision.png"
              alt="KaliVision AI — live app homepage"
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

        {/* ── HOW THE AI WORKS ── */}
        <section className="mt-24 md:mt-32">
          <div className="flex items-center gap-4">
            <span className="h-px w-10 bg-white/30" />
            <p className="text-[10px] uppercase tracking-[0.45em] text-white/40">
              Under the hood
            </p>
          </div>

          <h2 className="mt-10 max-w-3xl font-serif text-4xl leading-[0.95] tracking-[-0.03em] md:text-6xl">
            Retrieval, routing
            <span className="italic text-white/30"> and real data pipelines.</span>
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

        {/* ── HOW THE ASSISTANT THINKS ── */}
        <section className="mt-24 grid items-stretch gap-10 md:mt-32 md:grid-cols-2">

          <div className="flex flex-col border border-white/10 bg-[#14130f]/85 p-8 backdrop-blur-md">
            <p className="text-[10px] uppercase tracking-[0.45em] text-white/40">
              How the assistant thinks
            </p>

            <div className="mt-8 flex-1 border border-white/10 bg-black/50 p-6">
              <pre className="overflow-x-auto font-mono text-[13px] leading-7 text-white/70">
                <code>{snippet}</code>
              </pre>
            </div>
          </div>

          <div className="flex flex-col border border-white/10 bg-[#14130f]/85 p-8 backdrop-blur-md">
            <p className="text-[10px] uppercase tracking-[0.45em] text-white/40">
              Why retrieval first
            </p>

            <p className="mt-8 text-sm leading-7 text-white/55">
              Rather than sending every question to an LLM, the assistant
              scores each knowledge-base entry by keyword overlap and returns
              the best match — deterministic, instant and free to run, which
              keeps a devotional app honest about what it knows.
            </p>

            <p className="mt-5 text-sm leading-7 text-white/55">
              When no intent clears the threshold, it declines gracefully —
              pointing the visitor back to the topics it does cover instead of
              hallucinating an answer.
            </p>

            <div className="mt-8 border-l-2 border-[#d99a4e]/60 pl-5">
              <p className="text-[9px] uppercase tracking-[0.3em] text-[#d99a4e]/70">
                On the roadmap
              </p>
              <p className="mt-3 text-sm leading-7 text-white/50">
                The architecture is designed to graduate to a full LLM + RAG
                stack — the curated corpus becomes the retrieval index, and
                a PyTorch murti-and-pandal image classifier is planned to give
                the "vision" in KaliVision a trained model of its own.
              </p>
            </div>
          </div>

        </section>

        {/* ── ROADMAP + STACK ── */}
        <section className="mt-24 grid gap-12 border-t border-white/10 pt-16 md:mt-32 md:grid-cols-[0.8fr_1.2fr] md:pt-20">
          <div>
            <p className="text-[9px] uppercase tracking-[0.35em] text-white/30">
              The path ahead
            </p>
          </div>

          <div className="border border-white/10 bg-[#14130f]/85 p-8 backdrop-blur-md">
            <ul className="space-y-3">
              {roadmap.map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-3 text-sm leading-7 text-white/55"
                >
                  <span className="mt-2 h-1 w-4 shrink-0 bg-[#d99a4e]/60" />
                  {item}
                </li>
              ))}
            </ul>

            <div className="mt-8 flex flex-wrap gap-x-5 gap-y-3 border-t border-white/10 pt-6">
              {[
                "Python",
                "Streamlit",
                "OSRM",
                "OpenStreetMap",
                "Overpass API",
                "Pandas",
                "Plotly",
                "Folium",
                "ReportLab",
                "PyTorch (planned)",
                "RAG (planned)",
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
