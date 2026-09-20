"use client";

import { motion } from "framer-motion";

const mudras = [
    {
      src: "/images/dance/mudras/mudra-01.jpg",
      position: "left-[-2%] top-[5%] md:left-[2%] md:top-[8%]",
      size: "w-[180px] md:w-[270px]",
      rotate: -12,
      duration: 14,
      delay: 0,
    },
    {
      src: "/images/dance/mudras/mudra-02.jpg",
      position: "right-[-2%] top-[14%] md:right-[2%] md:top-[13%]",
      size: "w-[175px] md:w-[260px]",
      rotate: 11,
      duration: 17,
      delay: 2,
    },
    {
      src: "/images/dance/mudras/mudra-03.jpg",
      position: "left-[-2%] top-[43%] md:left-[2%] md:top-[45%]",
      size: "w-[170px] md:w-[250px]",
      rotate: 8,
      duration: 16,
      delay: 4,
    },
    {
      src: "/images/dance/mudras/mudra-04.jpg",
      position: "right-[-2%] top-[52%] md:right-[2%] md:top-[51%]",
      size: "w-[180px] md:w-[265px]",
      rotate: -9,
      duration: 18,
      delay: 1,
    },
  ];

export default function Dancer() {
  return (
    <section
      id="dancer"
      className="relative isolate overflow-hidden bg-[#080505] text-[#f1ece3]"
    >
      {/* =========================================================
          BACKGROUND ATMOSPHERE
          ========================================================= */}

      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-0 overflow-hidden"
      >
        {/* Main red glow */}

        <motion.div
          animate={{
            scale: [1, 1.08, 0.98, 1.05, 1],
            opacity: [0.18, 0.28, 0.2, 0.25, 0.18],
            x: [0, 20, -15, 10, 0],
            y: [0, -15, 10, -8, 0],
          }}
          transition={{
            duration: 10,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          className="absolute left-1/2 top-[2%] h-[600px] w-[600px] -translate-x-1/2 rounded-full bg-red-700/30 blur-[160px] md:h-[850px] md:w-[850px]"
        />

        {/* Left heat */}

        <motion.div
          animate={{
            scale: [1, 1.12, 0.95, 1],
            opacity: [0.08, 0.18, 0.1, 0.08],
            x: [0, 30, -20, 0],
          }}
          transition={{
            duration: 11,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          className="absolute left-[-20%] top-[35%] h-[500px] w-[500px] rounded-full bg-red-900/40 blur-[150px]"
        />

        {/* Right heat */}

        <motion.div
          animate={{
            scale: [1, 1.1, 0.95, 1],
            opacity: [0.07, 0.16, 0.09, 0.07],
            y: [0, 30, -20, 0],
          }}
          transition={{
            duration: 9,
            repeat: Infinity,
            ease: "easeInOut",
            delay: 2,
          }}
          className="absolute right-[-20%] top-[48%] h-[500px] w-[500px] rounded-full bg-orange-800/20 blur-[150px]"
        />

        {/* Very subtle red wash */}

        <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_30%,rgba(120,10,10,0.12),transparent_60%)]" />
      </div>


      {/* =========================================================
          MUDRAS — DECORATIVE EDGE LAYER
          ========================================================= */}

      {/* =========================================================
    VISIBLE BHARATANATYAM MUDRAS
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
        opacity: [0.35, 0.55, 0.42, 0.52, 0.35],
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

        {/* Mudra photograph */}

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
            brightness-[1]
            contrast-[1.2]
            saturate-[0.75]
          "
        />

        {/* Slight red cinematic treatment */}

        <div
          className="
            pointer-events-none
            absolute
            inset-0
            bg-red-900/10
            mix-blend-color
          "
        />

        {/* Very light edge fade */}

        <div
          className="
            pointer-events-none
            absolute
            inset-0
            bg-[radial-gradient(circle,transparent_65%,#080505_100%)]
          "
        />

      </div>
    </motion.div>
  ))}
</div>


      {/* =========================================================
          CONTENT
          ========================================================= */}

      <div className="relative z-20 mx-auto max-w-[1600px] px-6 py-28 md:px-12 md:py-40 lg:px-20">

        {/* =======================================================
            INTRO
            ======================================================= */}

        <div className="relative">

          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="flex items-center gap-4"
          >
            <span className="h-px w-10 bg-red-400/70" />

            <span className="text-[10px] uppercase tracking-[0.45em] text-red-200/70">
              03 — Movement
            </span>
          </motion.div>


          <motion.h2
            initial={{
              opacity: 0,
              y: 45,
            }}
            whileInView={{
              opacity: 1,
              y: 0,
            }}
            viewport={{
              once: true,
            }}
            transition={{
              duration: 1,
              ease: "easeOut",
            }}
            className="
              mt-16
              max-w-[1250px]
              font-serif
              text-[clamp(4rem,10vw,11rem)]
              leading-[0.8]
              tracking-[-0.055em]
              text-[#f4eee5]
              drop-shadow-[0_2px_20px_rgba(0,0,0,0.35)]
              md:mt-24
            "
          >
            Bharatanatyam
          </motion.h2>


          <motion.p
            initial={{
              opacity: 0,
              y: 20,
            }}
            whileInView={{
              opacity: 1,
              y: 0,
            }}
            viewport={{
              once: true,
            }}
            transition={{
              duration: 0.8,
              delay: 0.2,
            }}
            className="
              mt-8
              max-w-xl
              text-[15px]
              leading-8
              text-white/65
              md:ml-[25%]
            "
          >
            Rhythm, expression, discipline and movement —
            another language through which Anuska creates.
          </motion.p>

        </div>


        {/* =======================================================
            MAIN IMAGE
            ======================================================= */}

       

{/* =======================================================
    MAIN IMAGE
    ======================================================= */}

<div className="relative mt-20 md:mt-32">

  {/* Atmospheric glow behind the image */}
  <motion.div
    animate={{
      opacity: [0.12, 0.22, 0.12],
      scale: [0.97, 1.03, 0.97],
    }}
    transition={{
      duration: 7,
      repeat: Infinity,
      ease: "easeInOut",
    }}
    className="
      absolute
      inset-0
      mx-auto
      max-w-[900px]
      rounded-full
      bg-red-600/20
      blur-[110px]
    "
  />

  <motion.div
    initial={{
      opacity: 0,
      scale: 0.97,
    }}
    whileInView={{
      opacity: 1,
      scale: 1,
    }}
    viewport={{
      once: true,
    }}
    transition={{
      duration: 1.1,
      ease: "easeOut",
    }}
    className="
      relative
      mx-auto
      w-full
      max-w-[900px]
      overflow-hidden
      bg-[#0d0808]
      shadow-[0_20px_100px_rgba(0,0,0,0.45)]
    "
  >
    {/* Ambient background filling the empty space */}
    <div
      className="
        absolute
        inset-0
        scale-110
        bg-cover
        bg-center
        opacity-25
        blur-[28px]
      "
      style={{
        backgroundImage:
          "url('/images/dance/dance-main.png')",
      }}
    />

    {/* Dark cinematic veil */}
    <div className="absolute inset-0 bg-[#080505]/35" />

    {/* Actual photograph */}
    <img
      src="/images/dance/dance-main.png"
      alt="Anuska performing Bharatanatyam"
      className="
        relative
        z-10
        mx-auto
        block
        h-auto
        max-h-[650px]
        w-full
        object-contain
        brightness-[0.92]
        contrast-[1.05]
        saturate-[0.95]
        transition-transform
        duration-[1.5s]
        hover:scale-[1.015]
      "
    />

    {/* Bottom cinematic gradient */}
    <div className="pointer-events-none absolute inset-0 z-20 bg-gradient-to-t from-black/35 via-transparent to-transparent" />

    {/* Fine frame */}
    <div className="pointer-events-none absolute inset-0 z-30 border border-white/10" />
  </motion.div>

  {/* Image metadata */}
  <div className="mx-auto mt-5 flex max-w-[900px] justify-between">
    <span className="text-[9px] uppercase tracking-[0.3em] text-white/55">
      Bharatanatyam
    </span>

    <span className="text-[9px] uppercase tracking-[0.3em] text-red-200/55">
      Movement / Expression
    </span>
  </div>
</div>


        {/* =======================================================
            JOURNEY / TRAINING
            ======================================================= */}

        <div className="mt-28 md:mt-40">

          <div className="grid gap-14 md:grid-cols-[0.3fr_1fr] md:gap-24">

            {/* Label */}

            <div>
              <p className="text-[10px] uppercase tracking-[0.4em] text-red-200/60">
                The journey
              </p>
            </div>


            {/* Main information */}

            <div>

              <motion.h3
                initial={{
                  opacity: 0,
                  y: 25,
                }}
                whileInView={{
                  opacity: 1,
                  y: 0,
                }}
                viewport={{
                  once: true,
                }}
                transition={{
                  duration: 0.8,
                }}
                className="
                  max-w-5xl
                  font-serif
                  text-[clamp(2rem,3.4vw,3.7rem)]
                  leading-[1.15]
                  tracking-[-0.025em]
                  text-[#f4eee5]
                "
              >
                A discipline built through years
                of practice, learning and
                expression.
              </motion.h3>


              <motion.p
                initial={{
                  opacity: 0,
                  y: 20,
                }}
                whileInView={{
                  opacity: 1,
                  y: 0,
                }}
                viewport={{
                  once: true,
                }}
                transition={{
                  duration: 0.8,
                  delay: 0.15,
                }}
                className="
                  mt-9
                  max-w-2xl
                  text-[15px]
                  leading-8
                  text-white/65
                "
              >
                Anuska completed her dance graduation
                from Pracheen Kala Kendro, Chandigarh
                in 2023.
              </motion.p>


              {/* Training information */}

              <motion.div
                initial={{
                  opacity: 0,
                  y: 20,
                }}
                whileInView={{
                  opacity: 1,
                  y: 0,
                }}
                viewport={{
                  once: true,
                }}
                transition={{
                  duration: 0.8,
                  delay: 0.25,
                }}
                className="
                  mt-12
                  border-y
                  border-white/10
                  py-8
                  md:mt-16
                "
              >

                <div className="grid gap-8 md:grid-cols-[1fr_auto] md:items-end">

                  <div>

                    <p className="text-[10px] uppercase tracking-[0.35em] text-red-200/65">
                      Formal training
                    </p>

                    <p className="mt-4 font-serif text-3xl text-[#f4eee5] md:text-4xl">
                      Dance Graduation
                    </p>

                  </div>


                  <div className="text-sm leading-7 text-white/60 md:text-right">

                    <p className="text-white/75">
                      Pracheen Kala Kendro
                    </p>

                    <p>
                      Chandigarh · 2023
                    </p>

                  </div>

                </div>

              </motion.div>

            </div>

          </div>

        </div>


        {/* =======================================================
            DANCE IMAGE GALLERY
            ======================================================= */}

        <div className="relative mt-32 md:mt-48">

          <div className="mb-12 flex items-end justify-between md:mb-16">

            <div>
              <p className="text-[10px] uppercase tracking-[0.4em] text-red-200/60">
                In movement
              </p>
            </div>

            <p className="hidden max-w-xs text-right text-xs leading-6 text-white/45 md:block">
              Different moments.
              <br />
              One language of movement.
            </p>

          </div>


          <div className="relative flex min-h-[820px] items-center justify-center md:min-h-[760px]">

            {/* LEFT */}

            <motion.div
              initial={{
                opacity: 0,
                x: -70,
              }}
              whileInView={{
                opacity: 1,
                x: 0,
              }}
              viewport={{
                once: true,
              }}
              transition={{
                duration: 0.9,
              }}
              className="
                absolute
                left-[2%]
                top-[5%]
                z-20
                h-[230px]
                w-[230px]
                overflow-hidden
                rounded-full
                border
                border-white/15
                shadow-[0_20px_70px_rgba(0,0,0,0.4)]
                md:left-[7%]
                md:top-[12%]
                md:h-[320px]
                md:w-[320px]
              "
            >
              <img
                src="/images/dance/dance-01.jpg"
                alt="Bharatanatyam performance"
                className="h-full w-full object-cover transition-transform duration-1000 hover:scale-110"
              />

              <div className="pointer-events-none absolute inset-0 rounded-full border border-red-300/10" />
            </motion.div>


            {/* CENTER */}

            <motion.div
              initial={{
                opacity: 0,
                y: 60,
                scale: 0.94,
              }}
              whileInView={{
                opacity: 1,
                y: 0,
                scale: 1,
              }}
              viewport={{
                once: true,
              }}
              transition={{
                duration: 1,
                delay: 0.1,
              }}
              className="
                relative
                z-30
                h-[340px]
                w-[340px]
                overflow-hidden
                rounded-full
                border
                border-red-300/20
                shadow-[0_25px_100px_rgba(120,0,0,0.3)]
                md:h-[470px]
                md:w-[470px]
              "
            >
              <img
                src="/images/dance/dance-02.jpg"
                alt="Bharatanatyam performance"
                className="h-full w-full object-cover transition-transform duration-1000 hover:scale-110"
              />

              <div className="pointer-events-none absolute inset-0 rounded-full bg-gradient-to-t from-black/30 via-transparent to-transparent" />

              <div className="pointer-events-none absolute inset-0 rounded-full border border-white/10" />
            </motion.div>


            {/* RIGHT */}

            <motion.div
              initial={{
                opacity: 0,
                x: 70,
              }}
              whileInView={{
                opacity: 1,
                x: 0,
              }}
              viewport={{
                once: true,
              }}
              transition={{
                duration: 0.9,
                delay: 0.2,
              }}
              className="
                absolute
                bottom-[5%]
                right-[2%]
                z-20
                h-[230px]
                w-[230px]
                overflow-hidden
                rounded-full
                border
                border-white/15
                shadow-[0_20px_70px_rgba(0,0,0,0.4)]
                md:bottom-[10%]
                md:right-[7%]
                md:h-[320px]
                md:w-[320px]
              "
            >
              {/* Temporary reuse until dance-03.jpg is added */}

              <img
                src="/images/dance/dance-03.png"
                alt="Bharatanatyam performance"
                className="h-full w-full object-cover transition-transform duration-1000 hover:scale-110"
              />

              <div className="pointer-events-none absolute inset-0 rounded-full border border-red-300/10" />
            </motion.div>


            {/* Editorial labels */}

            <div className="absolute left-[5%] top-[48%] hidden md:block">
              <p className="text-[9px] uppercase tracking-[0.35em] text-white/40">
                Rhythm
              </p>
            </div>

            <div className="absolute right-[5%] top-[45%] hidden md:block">
              <p className="text-[9px] uppercase tracking-[0.35em] text-white/40">
                Expression
              </p>
            </div>

          </div>

        </div>


        {/* =======================================================
            CLOSING
            ======================================================= */}

        <div className="mt-20 border-t border-white/10 pt-12 md:mt-32 md:pt-16">

          <div className="flex flex-col justify-between gap-10 md:flex-row md:items-end">

            <div>

              <p className="text-[10px] uppercase tracking-[0.4em] text-red-200/60">
                Movement as expression
              </p>

              <p className="mt-5 max-w-sm text-sm leading-7 text-white/50">
                A classical discipline carried through
                rhythm, expression and presence.
              </p>

            </div>


            <motion.p
              initial={{
                opacity: 0,
                y: 20,
              }}
              whileInView={{
                opacity: 1,
                y: 0,
              }}
              viewport={{
                once: true,
              }}
              transition={{
                duration: 0.8,
              }}
              className="
                max-w-3xl
                font-serif
                text-[clamp(2.5rem,5vw,5.5rem)]
                leading-[0.9]
                tracking-[-0.04em]
                text-[#f4eee5]
              "
            >
              Some stories are
              <br />

              <span className="italic text-red-200/70">
                better danced.
              </span>
            </motion.p>

          </div>

        </div>

      </div>
    </section>
  );
}