"use client";

import { motion } from "framer-motion";
import CodeRain from "./CodeRain";

const worlds = [
  {
    src: "/images/engineer/float-01.jpg",
    position: "left-[-2%] top-[4%] md:left-[2%] md:top-[5%]",
    size: "w-[95px] md:w-[140px]",
    rotate: -10,
    duration: 16,
    delay: 0,
  },
  {
    src: "/images/engineer/float-03.jpg",
    position: "right-[-2%] top-[9%] md:right-[2%] md:top-[10%]",
    size: "w-[90px] md:w-[135px]",
    rotate: 9,
    duration: 18,
    delay: 2,
  },
  {
    src: "/images/dance/mudras/mudra-03.jpg",
    position: "left-[-2%] top-[62%] md:left-[2.5%] md:top-[64%]",
    size: "w-[90px] md:w-[135px]",
    rotate: 8,
    duration: 17,
    delay: 4,
  },
  {
    src: "/images/dance/mudras/mudra-04.jpg",
    position: "right-[-2%] top-[72%] md:right-[2.5%] md:top-[70%]",
    size: "w-[95px] md:w-[140px]",
    rotate: -8,
    duration: 19,
    delay: 1,
  },
];

export default function About() {
  return (
    <section
      id="about"
      className="relative overflow-hidden bg-[#ebe7df] text-[#171614]"
    >

      {/* Ink-dark code rain on the paper */}

      <CodeRain
        bg="235, 231, 223"
        glyphColor="#5a5244"
        headColor="#1c1812"
        fontSize={11}
      />

      {/* =========================================================
          BACKGROUND ATMOSPHERE — warm editorial glow
          ========================================================= */}

      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-0 overflow-hidden"
      >

        <motion.div
          animate={{
            scale: [1, 1.08, 0.98, 1.05, 1],
            opacity: [0.25, 0.4, 0.3, 0.36, 0.25],
            x: [0, 20, -15, 10, 0],
            y: [0, -15, 10, -8, 0],
          }}
          transition={{ duration: 12, repeat: Infinity, ease: "easeInOut" }}
          className="absolute left-1/2 top-[2%] h-[600px] w-[600px] -translate-x-1/2 rounded-full bg-[#d8b98a]/50 blur-[160px] md:h-[850px] md:w-[850px]"
        />

        <motion.div
          animate={{
            scale: [1, 1.12, 0.95, 1],
            opacity: [0.15, 0.3, 0.18, 0.15],
            x: [0, 30, -20, 0],
          }}
          transition={{ duration: 11, repeat: Infinity, ease: "easeInOut" }}
          className="absolute left-[-20%] top-[38%] h-[500px] w-[500px] rounded-full bg-[#e0cfa8]/60 blur-[150px]"
        />

        <motion.div
          animate={{
            scale: [1, 1.1, 0.95, 1],
            opacity: [0.12, 0.26, 0.16, 0.12],
            y: [0, 30, -20, 0],
          }}
          transition={{ duration: 10, repeat: Infinity, ease: "easeInOut", delay: 2 }}
          className="absolute right-[-18%] top-[55%] h-[500px] w-[500px] rounded-full bg-[#d9b37e]/45 blur-[150px]"
        />

        {/* Paper-soft vignette */}
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_30%,transparent_40%,rgba(160,130,90,0.10)_100%)]" />
      </div>


      {/* =========================================================
          FLOATING WORLDS — DECORATIVE EDGE LAYER
          ========================================================= */}

      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-[5] overflow-hidden"
      >
        {worlds.map((item) => (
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
              opacity: [0.28, 0.45, 0.34, 0.42, 0.28],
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
            <div className="relative overflow-hidden border border-black/10 shadow-[0_18px_50px_rgba(60,45,25,0.18)]">

              <img
                src={item.src}
                alt=""
                loading="lazy"
                className="
                  block
                  h-auto
                  w-full
                  object-cover
                  sepia-[0.35]
                  brightness-[1.03]
                  contrast-[1.05]
                  saturate-[0.8]
                "
              />

              {/* Warm editorial wash */}

              <div className="pointer-events-none absolute inset-0 bg-[#c9a86a]/10 mix-blend-color" />

              {/* Edge fade into the paper */}

              <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle,transparent_62%,#ebe7df_100%)]" />

            </div>
          </motion.div>
        ))}
      </div>


      <div className="relative z-10 mx-auto max-w-[1500px] px-6 py-28 md:px-12 md:py-40 lg:px-20">

        {/* ─────────────────────────────
            SECTION LABEL
        ───────────────────────────── */}

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="flex items-center gap-4"
        >
          <span className="h-px w-10 bg-black/30" />

          <span className="text-[10px] uppercase tracking-[0.45em] text-black/45">
            About me
          </span>
        </motion.div>


        {/* ─────────────────────────────
            INTRODUCTION
        ───────────────────────────── */}

        <motion.h2
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1 }}
          className="mt-16 max-w-5xl font-serif text-[clamp(3.8rem,8vw,8.5rem)] leading-[0.88] tracking-[-0.05em]"
        >
          Different ways
          <br />

          <span className="ml-[14%] italic text-black/35">
            of seeing.
          </span>
        </motion.h2>


        {/* ─────────────────────────────
            IMAGE
        ───────────────────────────── */}

        <div className="relative mt-20 md:mt-28">

          <motion.div
            initial={{
              opacity: 0,
              scale: 0.96,
            }}
            whileInView={{
              opacity: 1,
              scale: 1,
            }}
            viewport={{ once: true }}
            transition={{
              duration: 1.2,
              ease: "easeOut",
            }}
            className="mx-auto w-full max-w-[760px]"
          >

            <div className="relative aspect-[16/10] overflow-hidden">

              <img
                src="/images/engineer/anuskaengineer.png"
                alt="Anuska"
                className="h-full w-full object-cover transition-transform duration-[1.5s] hover:scale-[1.02]"
              />

            </div>

          </motion.div>


          {/* Small image caption */}

          <div className="mx-auto mt-4 flex max-w-[760px] justify-between">

            <span className="text-[9px] uppercase tracking-[0.3em] text-black/35">
              Anuska Ghosh
            </span>

            <span className="text-[9px] uppercase tracking-[0.3em] text-black/35">
              Engineer · Artist · Creator
            </span>

          </div>

        </div>


        {/* ─────────────────────────────
            STATEMENT
        ───────────────────────────── */}

        <div className="mt-24 grid gap-12 md:mt-32 md:grid-cols-[0.35fr_1fr] md:gap-20">

          {/* Left */}
          <div>

            <p className="text-[10px] uppercase tracking-[0.4em] text-black/35">
              A little about me
            </p>

          </div>


          {/* Right */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.9 }}
            className="max-w-4xl"
          >

            <p className="font-serif text-[clamp(1.8rem,3.2vw,3.4rem)] leading-[1.18] tracking-[-0.025em]">
              I am a Computer Science graduate with a
              fascination for machine learning, deep learning
              and the many ways technology can be used to
              solve meaningful problems.
            </p>


            <p className="mt-10 max-w-2xl text-sm leading-8 text-black/55 md:text-base">
              My technical work has taken me through computer
              vision, medical imaging, recommendation systems
              and AI-driven applications. I have also explored
              these interests through research, hackathons and
              collaborative projects.
            </p>


            <p className="mt-6 max-w-2xl text-sm leading-8 text-black/55 md:text-base">
              But technology is only one language I speak.
              Bharatanatyam, visual art, vlogging and content
              creation give me entirely different ways to
              observe, express and create.
            </p>

          </motion.div>

        </div>


        {/* ─────────────────────────────
            EXPERIENCE & EDUCATION
        ───────────────────────────── */}

        <div className="mt-24 grid gap-12 md:mt-32 md:grid-cols-[0.35fr_1fr] md:gap-20">

          {/* Left */}
          <div>
            <p className="text-[10px] uppercase tracking-[0.4em] text-black/35">
              Experience
            </p>
          </div>


          {/* Right */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.9 }}
          >

            <div className="flex flex-col justify-between gap-4 border-t border-black/15 py-9 md:flex-row md:items-end">

              <div>
                <p className="font-serif text-3xl tracking-[-0.02em] md:text-4xl">
                  Data Analyst
                </p>

                <p className="mt-3 max-w-xl text-sm leading-7 text-black/55 md:text-base">
                  Edufoyer — building AI-powered PDF data analytics:
                  extraction, cleaning, forecasting and generative-AI
                  reporting pipelines.
                </p>
              </div>

              <p className="shrink-0 text-[10px] uppercase tracking-[0.3em] text-black/40">
                Feb 2026 — Present
                <br />
                <span className="text-black/30">Bhubaneswar</span>
              </p>

            </div>


            <div className="flex flex-col justify-between gap-4 border-t border-black/15 py-9 md:flex-row md:items-end">

              <div>
                <p className="font-serif text-3xl tracking-[-0.02em] md:text-4xl">
                  B.Tech, Computer Science
                </p>

                <p className="mt-3 max-w-xl text-sm leading-7 text-black/55 md:text-base">
                  KIIT University — where the engineering half of
                  the story was written.
                </p>
              </div>

              <p className="shrink-0 text-[10px] uppercase tracking-[0.3em] text-black/40">
                2022 — 2026
                <br />
                <span className="text-black/30">Bhubaneswar</span>
              </p>

            </div>

          </motion.div>

        </div>


        {/* ─────────────────────────────
            IN NUMBERS
        ───────────────────────────── */}

        <div className="mt-24 border-t border-black/15 pt-14 md:mt-32">

          <p className="text-[10px] uppercase tracking-[0.4em] text-black/35">
            In numbers
          </p>

          <div className="mt-12 grid grid-cols-2 gap-x-8 gap-y-12 md:grid-cols-4">

            {[
              { value: "94.2%", label: "Best validation accuracy — medical imaging" },
              { value: "92%", label: "OCR extraction accuracy — PDF analytics" },
              { value: "−18%", label: "Forecast MAPE vs. baseline model" },
              { value: "<15s", label: "To a full downloadable analytics report" },
            ].map((stat, index) => (

              <motion.div
                key={stat.value}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.7, delay: index * 0.08 }}
              >
                <p className="font-serif text-4xl italic tracking-[-0.02em] md:text-6xl">
                  {stat.value}
                </p>

                <p className="mt-4 max-w-[220px] text-[10px] uppercase leading-5 tracking-[0.2em] text-black/45">
                  {stat.label}
                </p>
              </motion.div>

            ))}

          </div>

        </div>


        {/* ─────────────────────────────
            FOUR WORLDS
        ───────────────────────────── */}

        <div className="mt-28 border-y border-black/15 md:mt-40">

          <div className="grid grid-cols-2 md:grid-cols-4">

            {[
              {
                number: "01",
                title: "Data",
              },
              {
                number: "02",
                title: "Movement",
              },
              {
                number: "03",
                title: "Art",
              },
              {
                number: "04",
                title: "Story",
              },
            ].map((item, index) => (

              <motion.div
                key={item.number}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{
                  duration: 0.6,
                  delay: index * 0.1,
                }}
                className={`py-8 md:py-10 ${
                  index !== 3
                    ? "border-r border-black/15"
                    : ""
                }`}
              >

                <div className="px-5 md:px-8">

                  <p className="text-[9px] tracking-[0.3em] text-black/30">
                    {item.number}
                  </p>

                  <p className="mt-4 font-serif text-2xl italic md:text-3xl">
                    {item.title}
                  </p>

                </div>

              </motion.div>

            ))}

          </div>

        </div>


        {/* ─────────────────────────────
            CLOSING
        ───────────────────────────── */}

        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.9 }}
          className="mt-24 flex flex-col justify-between gap-8 md:mt-32 md:flex-row md:items-end"
        >

          <p className="max-w-sm text-xs uppercase leading-6 tracking-[0.2em] text-black/40">
            Technology gives me
            <br />
            structure.
            <br />
            Art gives me
            <br />
            another language.
          </p>


          <p className="max-w-3xl font-serif text-[clamp(2.5rem,5vw,5.5rem)] leading-[0.95] tracking-[-0.04em]">

            And curiosity
            <br />

            <span className="italic text-black/35">
              connects the two.
            </span>

          </p>

        </motion.div>

      </div>
    </section>
  );
}