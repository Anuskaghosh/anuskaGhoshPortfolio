"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import CodeRain from "./CodeRain";

const projects: {
  number: string;
  title: string;
  category: string;
  description: string;
  technologies: string[];
  image: string;
  href?: string;
  live?: string;
}[] = [
  {
    number: "01",
    title: "Medical Diagnostics Suite",
    category: "Deep Learning · Computer Vision",
    description:
      "A multi-model medical imaging platform built around specialized deep learning models for brain tumor, breast cancer, pneumonia and skin cancer detection.",
    technologies: [
      "TensorFlow",
      "Keras",
      "VGG16",
      "U-Net",
      "Flask",
      "MongoDB",
    ],
    image: "/images/projects/medical-diagnostics.jpg",
    href: "/projects/medical-diagnostics-suite",
  },

  {
    number: "02",
    title: "KaliVision AI",
    category: "Streamlit · Python · Live App",
    description:
      "A cinematic heritage platform celebrating Bengal — a divine gallery of sacred imagery, the Maa Kali AI assistant, interactive Kolkata maps and an analytics dashboard.",
    technologies: [
      "Streamlit",
      "Python",
      "Pandas",
      "Plotly",
      "Folium",
      "ReportLab",
    ],
    image: "/images/projects/kalivision.png",
    href: "/projects/kalivision-ai",
    live: "https://kalivisionai.anuskaghosh.com/",
  },

  {
    number: "03",
    title: "Movie Recommendation System",
    category: "Machine Learning · Recommendation",
    description:
      "A recommendation engine using the TMDB 5000 dataset to suggest movies based on genres, language and user preferences.",
    technologies: [
      "Python",
      "scikit-learn",
      "Cosine Similarity",
      "Pandas",
      "TMDB",
    ],
    image: "/images/projects/movie-recommendation.jpg",
    href: "/projects/movie-recommender",
  },
];

const floaters = [
  {
    src: "/images/engineer/float-01.jpg",
    position: "left-[-3%] top-[5%] md:left-[1%] md:top-[6%]",
    size: "w-[170px] md:w-[250px]",
    rotate: -11,
    duration: 15,
    delay: 0,
  },
  {
    src: "/images/engineer/float-02.jpg",
    position: "right-[-3%] top-[13%] md:right-[1%] md:top-[14%]",
    size: "w-[165px] md:w-[240px]",
    rotate: 10,
    duration: 17,
    delay: 2,
  },
  {
    src: "/images/engineer/float-03.jpg",
    position: "left-[-3%] top-[55%] md:left-[2%] md:top-[57%]",
    size: "w-[160px] md:w-[230px]",
    rotate: 7,
    duration: 16,
    delay: 4,
  },
  {
    src: "/images/engineer/engineer-card.jpg",
    position: "right-[-3%] top-[68%] md:right-[2%] md:top-[66%]",
    size: "w-[170px] md:w-[245px]",
    rotate: -8,
    duration: 18,
    delay: 1,
  },
];

export default function Engineer() {
  return (
    <section
      id="engineer"
      className="relative overflow-hidden bg-[#11110f] text-[#efede6]"
    >
      <CodeRain />

      {/* =========================================================
          FLOATING TECH — DECORATIVE EDGE LAYER
          ========================================================= */}

      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-[5] overflow-hidden"
      >
        {floaters.map((item) => (
          <motion.div
            key={item.src}
            className={`absolute ${item.position} ${item.size}`}
            initial={{
              opacity: 0,
              y: 20,
              rotate: item.rotate,
              scale: 0.95,
            }}
            animate={{
              opacity: [0.3, 0.5, 0.38, 0.48, 0.3],
              y: [20, -12, 8, -8, 20],
              x: [0, 8, -6, 5, 0],
              rotate: [
                item.rotate,
                item.rotate + 3,
                item.rotate - 2,
                item.rotate,
              ],
              scale: [0.95, 1, 0.98, 1.01, 0.95],
            }}
            transition={{
              duration: item.duration,
              delay: item.delay,
              repeat: Infinity,
              ease: "easeInOut",
            }}
          >
            <div className="relative">

              <img
                src={item.src}
                alt=""
                loading="lazy"
                className="
                  block
                  h-auto
                  w-full
                  object-cover
                  grayscale
                  brightness-[0.9]
                  contrast-[1.15]
                  saturate-[0.6]
                "
              />

              {/* Amber cinematic treatment */}

              <div className="pointer-events-none absolute inset-0 bg-amber-700/10 mix-blend-color" />

              {/* Edge fade into the section background */}

              <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle,transparent_60%,#11110f_100%)]" />

            </div>
          </motion.div>
        ))}
      </div>

      <div className="relative z-10 mx-auto max-w-[1500px] px-6 py-28 md:px-12 md:py-40 lg:px-20">

        {/* ─────────────────────────────
            HEADER
        ───────────────────────────── */}

        <div className="flex items-center gap-4">
          <span className="h-px w-10 bg-white/30" />

          <p className="text-xs uppercase tracking-[0.45em] text-white/50">
            02 — Engineer
          </p>
        </div>


        <div className="mt-16 grid gap-12 md:grid-cols-[1fr_auto] md:items-end">

          <motion.h2
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1 }}
            className="max-w-5xl font-serif text-[clamp(4.5rem,10vw,10rem)] leading-[0.78] tracking-[-0.055em]"
          >
            I build
            <br />

            <span className="ml-[12%] italic text-white/30">
              systems that learn.
            </span>
          </motion.h2>


          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="max-w-[280px] pb-2 text-sm leading-7 text-white/55"
          >
            Exploring machine learning, deep learning,
            computer vision and AI through projects,
            research and experimentation.
          </motion.p>

        </div>


        {/* ─────────────────────────────
            PROJECTS
        ───────────────────────────── */}

        <div className="mt-28 md:mt-40">

          {projects.map((project, index) => (

            <motion.article
              key={project.number}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{
                duration: 0.9,
                delay: index * 0.08,
              }}
              className="group relative border-t border-white/10 py-12 md:py-16"
            >

              {(project.href || project.live) && (
                <Link
                  href={project.href ?? project.live!}
                  target={project.live && !project.href ? "_blank" : undefined}
                  rel={project.live && !project.href ? "noreferrer" : undefined}
                  aria-label={
                    project.live
                      ? `${project.title} — open live app`
                      : `${project.title} case study`
                  }
                  className="absolute inset-0 z-10"
                />
              )}

              <div className="grid gap-10 md:grid-cols-[80px_1fr_1fr] md:gap-12">

                {/* Number */}

                <div>
                  <span className="text-sm tracking-[0.2em] text-white/40">
                    {project.number}
                  </span>
                </div>


                {/* Project information */}

                <div>

                  <p className="text-[11px] uppercase tracking-[0.3em] text-white/45">
                    {project.category}
                  </p>

                  <h3 className="mt-5 max-w-xl font-serif text-4xl leading-[0.95] tracking-[-0.03em] md:text-6xl">
                    {project.title}
                  </h3>

                  <p className="mt-7 max-w-lg text-base leading-7 text-white/60">
                    {project.description}
                  </p>


                  {/* Technologies */}

                  <div className="mt-8 flex max-w-lg flex-wrap gap-x-5 gap-y-3">

                    {project.technologies.map((technology) => (
                      <span
                        key={technology}
                        className="rounded-full border border-white/10 bg-white/[0.04] px-3 py-1.5 text-[10px] uppercase tracking-[0.15em] text-white/50"
                      >
                        {technology}
                      </span>
                    ))}

                  </div>

                  {(project.href || project.live) && (
                    <p className="mt-8 text-xs uppercase tracking-[0.3em] text-[#d99a4e] transition-all duration-500 md:opacity-0 md:group-hover:opacity-100">
                      {project.href ? "View case study →" : "Open live app ↗"}
                    </p>
                  )}

                </div>


                {/* Project image */}

                <div className="relative aspect-[16/10] overflow-hidden bg-white/5">

                  <img
                    src={project.image}
                    alt={project.title}
                    className="h-full w-full object-cover opacity-70 transition-all duration-700 group-hover:scale-[1.035] group-hover:opacity-100"
                  />

                  {/* Image overlay */}

                  <div className="absolute inset-0 bg-black/20 transition-colors duration-500 group-hover:bg-black/5" />

                </div>

              </div>

            </motion.article>

          ))}

        </div>


        {/* ─────────────────────────────
            TECHNICAL IDENTITY
        ───────────────────────────── */}

        <div className="mt-20 border-t border-white/10 pt-12 md:mt-32">

          <div className="grid gap-12 md:grid-cols-[0.8fr_1.2fr]">

            <div>
              <p className="text-[11px] uppercase tracking-[0.35em] text-white/40">
                Technical vocabulary
              </p>
            </div>


            <div className="flex flex-wrap gap-x-8 gap-y-5">

              {[
                "Python",
                "Machine Learning",
                "Deep Learning",
                "Computer Vision",
                "TensorFlow",
                "Keras",
                "OpenCV",
                "Flask",
                "FastAPI",
                "React",
                "Node.js",
                "MongoDB",
              ].map((skill) => (

                <span
                  key={skill}
                  className="font-serif text-xl text-white/65 md:text-2xl"
                >
                  {skill}
                </span>

              ))}

            </div>

          </div>

        </div>


        {/* ─────────────────────────────
            FOOTER STATEMENT
        ───────────────────────────── */}

        <div className="mt-28 md:mt-40">

          <p className="max-w-5xl font-serif text-[clamp(2.5rem,5vw,5.5rem)] leading-[0.95] tracking-[-0.04em]">

            From data
            <span className="italic text-white/30">
              {" "}to decisions.
            </span>

            <br />

            From models
            <span className="italic text-white/30">
              {" "}to possibilities.
            </span>

          </p>

        </div>

      </div>
    </section>
  );
}