"use client";

import { motion } from "framer-motion";

const mudras = [
  {
    src: "/images/dance/mudras/mudra-01.jpg",
    position: "left-[-3%] top-[4%] md:left-[1%] md:top-[6%]",
    size: "w-[150px] md:w-[230px]",
    rotate: -12,
    duration: 14,
    delay: 0,
  },
  {
    src: "/images/dance/mudras/mudra-02.jpg",
    position: "right-[-3%] top-[30%] md:right-[1%] md:top-[32%]",
    size: "w-[145px] md:w-[220px]",
    rotate: 11,
    duration: 17,
    delay: 2,
  },
  {
    src: "/images/dance/mudras/mudra-03.jpg",
    position: "left-[-3%] top-[62%] md:left-[1%] md:top-[64%]",
    size: "w-[140px] md:w-[215px]",
    rotate: 8,
    duration: 16,
    delay: 4,
  },
  {
    src: "/images/dance/mudras/mudra-04.jpg",
    position: "right-[-3%] top-[80%] md:right-[1%] md:top-[78%]",
    size: "w-[150px] md:w-[225px]",
    rotate: -9,
    duration: 18,
    delay: 1,
  },
];

const frames = [
  {
    src: "/images/dance/dance-01.jpg",
    label: "Adavu",
    number: "01",
  },
  {
    src: "/images/dance/mudras/mudra-02.jpg",
    label: "Mudra",
    number: "02",
  },
  {
    src: "/images/dance/dance-02.jpg",
    label: "Abhinaya",
    number: "03",
  },
  {
    src: "/images/dance/dance-03.png",
    label: "Nritta",
    number: "04",
  },
];

export default function Dancer() {
  return (
    <section
      id="dancer"
      className="relative overflow-hidden bg-[#080505] text-[#f5f0e8]"
    >
      {/* =========================================================
          ATMOSPHERE — heat, grain, editorial guides
      ========================================================= */}

      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 overflow-hidden"
      >
        {/* Main stage glow */}
        <motion.div
          animate={{
            x: [0, 60, -25, 0],
            y: [0, -25, 20, 0],
            scale: [1, 1.1, 0.97, 1],
            opacity: [0.1, 0.17, 0.12, 0.1],
          }}
          transition={{
            duration: 19,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          className="absolute left-[-15%] top-[-10%] h-[800px] w-[800px] rounded-full bg-[#9b3b2e] blur-[190px]"
        />

        {/* Cool counter light */}
        <motion.div
          animate={{
            x: [0, -45, 20, 0],
            y: [0, 25, -15, 0],
            opacity: [0.04, 0.09, 0.05, 0.04],
          }}
          transition={{
            duration: 23,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          className="absolute right-[-15%] top-[30%] h-[700px] w-[700px] rounded-full bg-[#5e3630] blur-[180px]"
        />

        {/* Low amber footlight */}
        <motion.div
          animate={{
            opacity: [0.05, 0.12, 0.06, 0.05],
            scale: [1, 1.08, 1],
          }}
          transition={{
            duration: 12,
            repeat: Infinity,
            ease: "easeInOut",
            delay: 3,
          }}
          className="absolute bottom-[-15%] left-[30%] h-[600px] w-[600px] rounded-full bg-orange-900/50 blur-[170px]"
        />

        {/* Grain */}
        <div
          className="
            absolute
            inset-0
            opacity-[0.035]
            [background-image:radial-gradient(#fff_0.7px,transparent_0.7px)]
            [background-size:8px_8px]
          "
        />

        {/* Editorial side guides */}
        <div className="absolute left-[7%] top-0 h-full w-px bg-white/[0.10]" />
        <div className="absolute right-[7%] top-0 h-full w-px bg-white/[0.07]" />

        {/* Small light running along the left guide */}
        <motion.div
          animate={{
            y: ["-10%", "110%"],
            opacity: [0, 0.8, 0],
          }}
          transition={{
            duration: 5,
            repeat: Infinity,
            repeatDelay: 3.5,
            ease: "easeInOut",
          }}
          className="
            absolute
            left-[calc(7%-1px)]
            top-0
            h-28
            w-[2px]
            bg-[#e06a52]
            shadow-[0_0_18px_rgba(224,106,82,0.9)]
          "
        />
      </div>

      {/* =========================================================
          FLOATING MUDRAS — decorative edge layer
      ========================================================= */}

      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-[5] overflow-hidden"
      >
        {mudras.map((mudra) => (
          <motion.div
            key={mudra.src}
            className={`absolute ${mudra.position} ${mudra.size}`}
            initial={{
              opacity: 0,
              y: 20,
              rotate: mudra.rotate,
              scale: 0.95,
            }}
            animate={{
              opacity: [0.3, 0.5, 0.38, 0.46, 0.3],
              y: [20, -12, 8, -8, 20],
              x: [0, 8, -6, 5, 0],
              rotate: [
                mudra.rotate,
                mudra.rotate + 3,
                mudra.rotate - 2,
                mudra.rotate,
              ],
              scale: [0.95, 1, 0.98, 1.01, 0.95],
            }}
            transition={{
              duration: mudra.duration,
              delay: mudra.delay,
              repeat: Infinity,
              ease: "easeInOut",
            }}
          >
            <div className="relative">
              <img
                src={mudra.src}
                alt=""
                loading="lazy"
                className="
                  block
                  h-auto
                  w-full
                  object-cover
                  grayscale
                  contrast-[1.2]
                  saturate-[0.75]
                "
              />

              {/* Slight red cinematic treatment */}
              <div className="pointer-events-none absolute inset-0 bg-red-900/10 mix-blend-color" />

              {/* Edge fade */}
              <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle,transparent_65%,#080505_100%)]" />
            </div>
          </motion.div>
        ))}
      </div>

      <div className="relative z-10 mx-auto max-w-[1600px] px-6 py-28 md:px-12 md:py-40 lg:px-20">

        {/* =========================================================
            HEADER
        ========================================================= */}

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="flex items-center justify-between"
        >
          <div className="flex items-center gap-5">
            <motion.span
              animate={{
                width: [40, 70, 40],
                opacity: [0.5, 1, 0.5],
              }}
              transition={{
                duration: 3,
                repeat: Infinity,
                ease: "easeInOut",
              }}
              className="h-px bg-[#e06a52] shadow-[0_0_10px_rgba(224,106,82,0.45)]"
            />

            <span className="text-[11px] font-medium uppercase tracking-[0.45em] text-white/65">
              03 — Movement
            </span>
          </div>

          <div className="hidden md:block">
            <p className="font-mono text-[10px] uppercase tracking-[0.35em] text-white/45">
              AG / 03
            </p>
          </div>
        </motion.div>

        {/* =========================================================
            HERO
        ========================================================= */}

        <div className="relative mt-20 min-h-[720px] md:mt-28 md:min-h-[850px]">

          {/* Hero category */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="absolute left-0 top-0 text-[11px] font-medium uppercase tracking-[0.4em] text-white/60"
          >
            Bharatanatyam · Classical · Stage
          </motion.p>

          {/* =====================================================
              MAIN DANCER IMAGE
          ===================================================== */}

          <motion.div
            initial={{ opacity: 0, scale: 0.94, y: 30 }}
            whileInView={{ opacity: 1, scale: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1.3, ease: "easeOut" }}
            className="absolute right-0 top-[80px] z-10 w-[72%] md:top-[40px] md:w-[58%]"
          >
            <div className="relative">
              {/* Heat glow behind image */}
              <motion.div
                animate={{
                  opacity: [0.15, 0.3, 0.15],
                  scale: [1, 1.08, 1],
                }}
                transition={{
                  duration: 5,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
                className="absolute -inset-10 bg-[#8f2f22]/25 blur-[100px]"
              />

              <div className="relative aspect-[4/5] overflow-hidden bg-[#17100e] shadow-[0_40px_120px_rgba(0,0,0,0.55)] md:aspect-[3/4]">
                <img
                  src="/images/dance/anuskaBharatnatyam.png"
                  alt="Anuska in Bharatanatyam attire"
                  className="
                    h-full
                    w-full
                    object-cover
                    transition-transform
                    duration-[2s]
                    hover:scale-[1.025]
                  "
                />

                {/* Dark cinematic gradient */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-black/10" />

                {/* Stage indicator */}
                <div className="absolute left-5 top-5 flex items-center gap-3 md:left-7 md:top-7">
                  <span className="relative flex h-3 w-3">
                    <span className="absolute inset-0 animate-ping rounded-full bg-[#e06a52]/50" />
                    <span className="relative h-3 w-3 rounded-full bg-[#e06a52] shadow-[0_0_12px_rgba(224,106,82,0.8)]" />
                  </span>

                  <span className="text-[10px] font-medium uppercase tracking-[0.4em] text-white/80">
                    On stage
                  </span>
                </div>

                {/* Frame counter */}
                <span className="absolute right-5 top-5 font-mono text-[9px] tracking-[0.15em] text-white/55 md:right-7 md:top-7">
                  03 / 04
                </span>

                {/* Bottom image label */}
                <div className="absolute bottom-6 left-6 md:bottom-8 md:left-8">
                  <p className="text-[10px] font-medium uppercase tracking-[0.4em] text-white/65">
                    Dancer
                  </p>

                  <p className="mt-2 font-serif text-3xl text-white md:text-4xl">
                    In full form
                  </p>
                </div>

                {/* Focus brackets */}
                <div className="absolute left-5 top-1/2 h-8 w-8 -translate-y-1/2 border-l border-t border-white/25" />
                <div className="absolute right-5 top-1/2 h-8 w-8 -translate-y-1/2 border-r border-t border-white/25" />
                <div className="absolute bottom-1/2 left-5 h-8 w-8 translate-y-[4px] border-b border-l border-white/25" />
                <div className="absolute bottom-1/2 right-5 h-8 w-8 translate-y-[4px] border-b border-r border-white/25" />
              </div>

              {/* Moving light sweep */}
              <motion.div
                animate={{ x: ["-120%", "220%"] }}
                transition={{
                  duration: 5,
                  repeat: Infinity,
                  repeatDelay: 8,
                  ease: "easeInOut",
                }}
                className="
                  pointer-events-none
                  absolute
                  inset-y-0
                  z-30
                  w-[18%]
                  skew-x-[-15deg]
                  bg-gradient-to-r
                  from-transparent
                  via-white/[0.07]
                  to-transparent
                "
              />

              {/* Image metadata */}
              <div className="absolute -bottom-7 left-0 right-0 flex justify-between">
                <span className="font-mono text-[9px] tracking-[0.15em] text-white/40">
                  PRACHEEN KALA KENDRO
                </span>

                <span className="font-mono text-[9px] tracking-[0.15em] text-white/40">
                  FRAME / 003
                </span>
              </div>
            </div>
          </motion.div>

          {/* =====================================================
              MAIN TYPOGRAPHY
          ===================================================== */}

          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1, delay: 0.15 }}
            className="absolute left-0 top-[120px] z-20 md:top-[160px]"
          >
            <h2
              className="
                font-serif
                text-[clamp(5.5rem,11vw,12rem)]
                leading-[0.72]
                tracking-[-0.07em]
                text-[#f5f0e8]
                drop-shadow-[0_2px_24px_rgba(0,0,0,0.6)]
              "
            >
              Motion,
              <br />

              <span className="ml-[12%] italic text-white/45">
                through
              </span>

              <br />

              my body.
            </h2>
          </motion.div>

          {/* =====================================================
              INTRO LINE
          ===================================================== */}

          <motion.div
            initial={{ opacity: 0, y: 25 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.35 }}
            className="absolute bottom-[20px] left-0 z-30 max-w-[360px] md:bottom-[40px]"
          >
            <p className="text-[16px] leading-8 text-white/65 md:text-[17px]">
              Rhythm, gesture and expression — a classical language my body
              learned early and never stopped speaking.
            </p>

            <div className="mt-8 flex items-center gap-5">
              <motion.span
                animate={{
                  width: [32, 55, 32],
                  opacity: [0.5, 1, 0.5],
                }}
                transition={{
                  duration: 3,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
                className="h-px bg-[#e06a52] shadow-[0_0_12px_rgba(224,106,82,0.6)]"
              />

              <span className="text-[11px] font-medium uppercase tracking-[0.4em] text-white/65">
                Take the stage
              </span>
            </div>
          </motion.div>

          {/* =====================================================
              FLOATING POLAROID FRAME
          ===================================================== */}

          <motion.div
            initial={{ opacity: 0, x: 40, rotate: 5 }}
            whileInView={{ opacity: 1, x: 0, rotate: 4 }}
            viewport={{ once: true }}
            transition={{ duration: 1, delay: 0.45 }}
            className="
              absolute
              bottom-[90px]
              right-[8%]
              z-30
              hidden
              w-[190px]
              bg-[#17100e]
              p-2
              shadow-2xl
              md:block
            "
          >
            <div className="aspect-[4/5] overflow-hidden">
              <img
                src="/images/dance/dance-main.png"
                alt="Stage performance"
                className="h-full w-full object-cover transition-transform duration-1000 hover:scale-105"
              />
            </div>

            <div className="flex justify-between px-1 pb-1 pt-3">
              <span className="font-mono text-[9px] text-white/45">05</span>

              <span className="text-[9px] font-medium uppercase tracking-[0.3em] text-white/55">
                The stage
              </span>
            </div>
          </motion.div>
        </div>

        {/* =========================================================
            THE DANCER
        ========================================================= */}

        <div className="mt-20 md:mt-32">
          <div className="grid gap-12 md:grid-cols-[0.25fr_1fr] md:gap-24">
            <div>
              <p className="text-[11px] font-medium uppercase tracking-[0.45em] text-white/60">
                The dancer
              </p>

              <div className="mt-5 h-px w-12 bg-[#e06a52]/60" />
            </div>

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.9 }}
            >
              <p
                className="
                  max-w-6xl
                  font-serif
                  text-[clamp(2.5rem,4vw,4.8rem)]
                  leading-[1]
                  tracking-[-0.04em]
                  text-[#f5f0e8]
                "
              >
                The stage is not just a platform.
                <br />

                <span className="italic text-white/40">
                  It is another way to speak.
                </span>
              </p>

              <p className="mt-10 max-w-xl text-[15px] leading-8 text-white/60">
                Bharatanatyam gives me a grammar of rhythm, gesture and
                expression — a discipline learned over years of practice,
                still performed with joy.
              </p>
            </motion.div>
          </div>
        </div>

        {/* =========================================================
            FROM THE STAGE — film-strip gallery
        ========================================================= */}

        <div className="mt-36 md:mt-52">
          <div className="mb-12 flex items-end justify-between">
            <div>
              <p className="text-[11px] font-medium uppercase tracking-[0.45em] text-white/60">
                From the stage
              </p>

              <h3
                className="
                  mt-5
                  font-serif
                  text-5xl
                  leading-[0.95]
                  tracking-[-0.035em]
                  text-[#f5f0e8]
                  md:text-6xl
                  lg:text-7xl
                "
              >
                Moments in motion.
              </h3>
            </div>

            <span className="hidden font-mono text-[9px] tracking-[0.2em] text-white/45 md:block">
              04 / FRAMES
            </span>
          </div>

          <div className="relative overflow-hidden">
            {/* Film strip top */}
            <div className="mb-3 flex gap-3 overflow-hidden opacity-45">
              {Array.from({ length: 28 }).map((_, i) => (
                <span
                  key={i}
                  className="h-2 w-5 shrink-0 rounded-[2px] bg-white/30"
                />
              ))}
            </div>

            <div className="grid grid-cols-2 gap-3 md:grid-cols-4">
              {frames.map((frame, index) => (
                <motion.div
                  key={frame.src}
                  initial={{ opacity: 0, y: 35 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.8, delay: index * 0.1 }}
                  className="group"
                >
                  <div className="relative overflow-hidden bg-[#17100e] p-1.5">
                    <div className="aspect-[4/5] overflow-hidden">
                      <img
                        src={frame.src}
                        alt={frame.label}
                        className="
                          h-full
                          w-full
                          object-cover
                          grayscale-[0.15]
                          transition-all
                          duration-1000
                          group-hover:scale-105
                          group-hover:grayscale-0
                        "
                      />
                    </div>

                    {/* Red cinematic tint */}
                    <div className="pointer-events-none absolute inset-1.5 bg-red-900/10 mix-blend-color" />
                  </div>

                  <div className="mt-3 flex items-center justify-between">
                    <span className="font-mono text-[9px] text-white/50">
                      {frame.number}
                    </span>

                    <span className="text-[9px] font-medium uppercase tracking-[0.35em] text-white/60">
                      {frame.label}
                    </span>
                  </div>
                </motion.div>
              ))}
            </div>

            {/* Film strip bottom */}
            <div className="mt-3 flex gap-3 overflow-hidden opacity-45">
              {Array.from({ length: 28 }).map((_, i) => (
                <span
                  key={i}
                  className="h-2 w-5 shrink-0 rounded-[2px] bg-white/30"
                />
              ))}
            </div>
          </div>
        </div>

        {/* =========================================================
            HER DISCIPLINE — training band
        ========================================================= */}

        <div className="mt-36 md:mt-52">
          <div className="border-y border-white/[0.12] py-16 md:py-24">
            <div className="grid gap-14 md:grid-cols-[0.25fr_1fr] md:gap-24">
              <div>
                <p className="text-[11px] font-medium uppercase tracking-[0.45em] text-white/60">
                  My discipline
                </p>
              </div>

              <motion.div
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.9 }}
              >
                <p
                  className="
                    max-w-6xl
                    font-serif
                    text-[clamp(3rem,5.5vw,6.5rem)]
                    leading-[0.88]
                    tracking-[-0.055em]
                    text-[#f5f0e8]
                  "
                >
                  Not every step
                  <br />

                  <span className="italic text-white/40">
                    is only movement.
                  </span>
                </p>

                <p className="mt-10 max-w-xl text-[15px] leading-8 text-white/55">
                  Between the counts of the tala and the stillness of a held
                  mudra lives the real discipline.
                </p>

                {/* Formal training */}
                <div className="mt-12 flex flex-col gap-4 border-t border-white/[0.12] pt-8 md:flex-row md:items-end md:justify-between">
                  <div>
                    <p className="text-[10px] font-medium uppercase tracking-[0.35em] text-white/45">
                      Formal training
                    </p>

                    <p className="mt-3 font-serif text-3xl text-[#f5f0e8] md:text-4xl">
                      Dance Graduation
                    </p>
                  </div>

                  <div className="text-sm leading-7 text-white/55 md:text-right">
                    <p className="text-white/75">Pracheen Kala Kendro</p>
                    <p>Chandigarh · 2023</p>
                  </div>
                </div>
              </motion.div>
            </div>
          </div>
        </div>

        {/* =========================================================
            MOVING WORDS
        ========================================================= */}

        <div className="mt-24 overflow-hidden md:mt-32">
          <motion.div
            animate={{ x: ["0%", "-50%"] }}
            transition={{
              duration: 22,
              repeat: Infinity,
              ease: "linear",
            }}
            className="flex w-max items-center gap-10 whitespace-nowrap"
          >
            {[
              "BHARATANATYAM",
              "RHYTHM",
              "MUDRA",
              "ABHINAYA",
              "NRITTA",
              "EXPRESSION",
              "BHARATANATYAM",
              "RHYTHM",
              "MUDRA",
              "ABHINAYA",
              "NRITTA",
              "EXPRESSION",
            ].map((word, index) => (
              <div key={`${word}-${index}`} className="flex items-center gap-10">
                <span className="font-serif text-2xl italic text-white/25 md:text-4xl">
                  {word}
                </span>

                <span className="h-1 w-1 rounded-full bg-[#e06a52]/70 shadow-[0_0_8px_rgba(224,106,82,0.7)]" />
              </div>
            ))}
          </motion.div>
        </div>

        {/* =========================================================
            CURTAIN CALL
        ========================================================= */}

        <div className="mt-36 md:mt-52">
          <div className="flex flex-col justify-between gap-14 md:flex-row md:items-end">
            <div>
              <div className="flex items-center gap-4">
                <span className="relative flex h-3 w-3">
                  <span className="absolute inset-0 animate-ping rounded-full bg-[#e06a52]/40" />
                  <span className="relative h-3 w-3 rounded-full bg-[#e06a52] shadow-[0_0_14px_rgba(224,106,82,0.8)]" />
                </span>

                <span className="text-[11px] font-medium uppercase tracking-[0.45em] text-white/65">
                  Curtain call
                </span>
              </div>

              <p className="mt-8 max-w-xs text-[17px] leading-8 text-white/60">
                Music plays.
                <br />
                Body answers.
              </p>
            </div>

            <motion.h3
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 1 }}
              className="
                max-w-5xl
                font-serif
                text-[clamp(4rem,7vw,8rem)]
                leading-[0.8]
                tracking-[-0.06em]
                text-[#f5f0e8]
              "
            >
              Some stories are
              <br />

              <span className="italic text-white/40">
                better danced.
              </span>
            </motion.h3>
          </div>
        </div>
      </div>
    </section>
  );
}
