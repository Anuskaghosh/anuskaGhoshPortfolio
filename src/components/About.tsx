"use client";

import { motion } from "framer-motion";

export default function About() {
  return (
    <section
      id="about"
      className="relative overflow-hidden bg-[#ebe7df] text-[#171614]"
    >
      <div className="mx-auto max-w-[1500px] px-6 py-28 md:px-12 md:py-40 lg:px-20">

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
            About Anuska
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
                src="/images/about.jpg"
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
              A little about her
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
              Anuska is a Computer Science graduate with a
              fascination for machine learning, deep learning
              and the many ways technology can be used to
              solve meaningful problems.
            </p>


            <p className="mt-10 max-w-2xl text-sm leading-8 text-black/55 md:text-base">
              Her technical work has taken her through computer
              vision, medical imaging, recommendation systems
              and AI-driven applications. She has also explored
              these interests through research, hackathons and
              collaborative projects.
            </p>


            <p className="mt-6 max-w-2xl text-sm leading-8 text-black/55 md:text-base">
              But technology is only one language she speaks.
              Bharatanatyam, visual art, vlogging and content
              creation give her entirely different ways to
              observe, express and create.
            </p>

          </motion.div>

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
            Technology gives her
            <br />
            structure.
            <br />
            Art gives her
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