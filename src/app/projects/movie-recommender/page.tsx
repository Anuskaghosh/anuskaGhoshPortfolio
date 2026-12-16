import type { Metadata } from "next";
import Link from "next/link";
import CodeRain from "@/components/CodeRain";

export const metadata: Metadata = {
  title: "Movie Recommendation System — Anuska Ghosh",
  description:
    "A content-based recommendation engine — cosine similarity over vectorized TMDB 5000 metadata, served through an interactive Streamlit app.",
};

const stats = [
  { value: "4,803", label: "Movies in corpus" },
  { value: "23M+", label: "Similarity pairs" },
  { value: "Top-5", label: "Recs per query" },
  { value: "0ms", label: "Training at request time" },
];

const pipeline = [
  {
    step: "01",
    title: "Dataset & metadata",
    body: "Built on the TMDB 5000 corpus — each movie carries genres, keywords, cast and an overview, which together describe what a film is about better than any single field.",
  },
  {
    step: "02",
    title: "Feature engineering",
    body: "Genres, keywords, cast and overview are merged into one 'tags' document per movie — a single text representation that captures a film's full semantic fingerprint.",
  },
  {
    step: "03",
    title: "Vectorization",
    body: "The tag corpus is vectorized with scikit-learn — every movie becomes a point in a shared feature space where distance encodes content similarity.",
  },
  {
    step: "04",
    title: "Cosine similarity matrix",
    body: "Pairwise cosine similarity is computed across the full corpus — a 4,803 × 4,803 matrix (~23M pairs) — then pickled to disk so inference is a lookup, not a training step.",
  },
  {
    step: "05",
    title: "Top-5 retrieval",
    body: "Given a selected title, its similarity row is sorted descending and the top-5 neighbours are returned — classic content-based filtering, no user history required.",
  },
  {
    step: "06",
    title: "Serving & posters",
    body: "An interactive Streamlit app fronts the engine; movie posters are fetched live from the TMDB API and rendered beside each recommendation for an instant visual result.",
  },
];

const notes = [
  "Cold-start friendly — needs no watch history, works from content alone",
  "Precomputed similarity keeps recommendations effectively instant",
  "Graceful poster fallbacks when the TMDB API can't serve an image",
];

const snippet = `def recommend(movie):
    movie_index = movies[movies['title'] == movie].index[0]
    distances   = similarity[movie_index]

    movie_list = sorted(
        list(enumerate(distances)),
        reverse=True, key=lambda x: x[1]
    )[1:6]        # top-5, skipping itself

    return [movies.iloc[i[0]].title for i in movie_list]`;

export default function MovieRecommenderPage() {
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
            Case study — 03
          </p>
        </nav>

        {/* ── HERO ── */}
        <header className="mt-16 grid gap-12 md:mt-24 md:grid-cols-[1.4fr_1fr] md:items-end">
          <div>
            <p className="text-[10px] uppercase tracking-[0.35em] text-[#d99a4e]">
              Machine Learning · Recommendation
            </p>

            <h1 className="mt-6 font-serif text-[clamp(3.2rem,7vw,7rem)] leading-[0.82] tracking-[-0.055em]">
              Movie
              <br />
              Recommendation
              <br />
              <span className="italic text-white/30">System.</span>
            </h1>

            <p className="mt-8 max-w-xl border border-white/10 bg-[#14130f]/80 p-6 text-sm leading-7 text-white/60 backdrop-blur-md md:text-base md:leading-8">
              A content-based recommendation engine over the TMDB 5000
              dataset — cosine similarity between vectorized movie metadata,
              precomputed for instant top-5 suggestions and served through a
              Streamlit interface with live poster art.
            </p>

            <a
              href="https://github.com/Anuskaghosh/movie-recommender-system"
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
              src="/images/projects/movie-recommendation.jpg"
              alt="Dark cinema auditorium with red seats"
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
            From metadata
            <span className="italic text-white/30"> to "watch this next."</span>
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

        {/* ── THE ALGORITHM ── */}
        <section className="mt-24 grid items-stretch gap-10 md:mt-32 md:grid-cols-2">

          <div className="flex flex-col border border-white/10 bg-[#14130f]/85 p-8 backdrop-blur-md">
            <p className="text-[10px] uppercase tracking-[0.45em] text-white/40">
              The algorithm
            </p>

            <div className="mt-8 flex-1 border border-white/10 bg-black/50 p-6">
              <pre className="overflow-x-auto font-mono text-[13px] leading-7 text-white/70">
                <code>{snippet}</code>
              </pre>
            </div>
          </div>

          <div className="flex flex-col border border-white/10 bg-[#14130f]/85 p-8 backdrop-blur-md">
            <p className="text-[10px] uppercase tracking-[0.45em] text-white/40">
              Why content-based
            </p>

            <p className="mt-8 text-sm leading-7 text-white/55">
              Content-based filtering needs no user accounts, no ratings, no
              watch history — it answers "what else is like this film?" purely
              from what the film is. The whole similarity space is computed
              once, offline, so a query is just a sort-and-slice over a row
              of the matrix.
            </p>

            <div className="mt-8 border-l-2 border-[#d99a4e]/60 pl-5">
              <p className="text-[9px] uppercase tracking-[0.3em] text-[#d99a4e]/70">
                Design notes
              </p>
              <ul className="mt-3 space-y-3">
                {notes.map((n) => (
                  <li
                    key={n}
                    className="flex items-start gap-3 text-sm leading-7 text-white/50"
                  >
                    <span className="mt-2.5 h-1 w-4 shrink-0 bg-[#d99a4e]/60" />
                    {n}
                  </li>
                ))}
              </ul>
            </div>
          </div>

        </section>

        {/* ── STACK ── */}
        <section className="mt-24 grid gap-12 border-t border-white/10 pt-16 md:mt-32 md:grid-cols-[0.8fr_1.2fr] md:pt-20">
          <div>
            <p className="text-[9px] uppercase tracking-[0.35em] text-white/30">
              Technical vocabulary
            </p>
          </div>

          <div className="border border-white/10 bg-[#14130f]/85 p-8 backdrop-blur-md">
            <div className="flex flex-wrap gap-x-8 gap-y-5">
              {[
                "Python",
                "scikit-learn",
                "Cosine Similarity",
                "CountVectorizer",
                "Pandas",
                "NumPy",
                "Pickle",
                "Streamlit",
                "TMDB API",
                "Content-Based Filtering",
              ].map((t) => (
                <span key={t} className="font-serif text-xl text-white/65 md:text-2xl">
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
