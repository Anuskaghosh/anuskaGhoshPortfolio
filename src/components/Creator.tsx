"use client";

import { motion } from "framer-motion";

const creatorFrames = [
  {
    src: "/images/creator/creator-01.jpg",
    label: "Behind the scenes",
    rotate: -5,
  },
  {
    src: "/images/creator/creator-02.jpg",
    label: "Beauty",
    rotate: 4,
  },
  {
    src: "/images/creator/creator-03.png",
    label: "Lifestyle",
    rotate: -3,
  },
  {
    src: "/images/creator/creator-04.jpg",
    label: "Story",
    rotate: 5,
  },
];

export default function Creator() {
  return (
    <section
      id="creator"
      className="relative overflow-hidden bg-[#11100f] text-[#f4efe7]"
    >
      {/* =====================================================
          ATMOSPHERE
      ====================================================== */}

      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 overflow-hidden"
      >
        {/* Large cinematic light */}
        <motion.div
          animate={{
            x: [0, 80, -30, 0],
            y: [0, -40, 30, 0],
            opacity: [0.18, 0.28, 0.2, 0.18],
          }}
          transition={{
            duration: 18,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          className="
            absolute
            left-[-10%]
            top-[5%]
            h-[650px]
            w-[650px]
            rounded-full
            bg-[#b48b68]/20
            blur-[150px]
          "
        />

        <motion.div
          animate={{
            x: [0, -60, 20, 0],
            y: [0, 30, -20, 0],
            opacity: [0.1, 0.18, 0.12, 0.1],
          }}
          transition={{
            duration: 22,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          className="
            absolute
            right-[-12%]
            top-[38%]
            h-[700px]
            w-[700px]
            rounded-full
            bg-[#6d5960]/20
            blur-[170px]
          "
        />

        {/* Subtle film grain */}
        <div
          className="
            absolute
            inset-0
            opacity-[0.035]
            [background-image:radial-gradient(#fff_0.7px,transparent_0.7px)]
            [background-size:8px_8px]
          "
        />

        {/* Vertical cinematic lines */}
        <div className="absolute left-[8%] top-0 h-full w-px bg-white/[0.04]" />
        <div className="absolute right-[8%] top-0 h-full w-px bg-white/[0.04]" />
      </div>

      {/* =====================================================
          CONTENT
      ====================================================== */}

      <div className="relative z-10 mx-auto max-w-[1600px] px-6 py-28 md:px-12 md:py-40 lg:px-20">

        {/* =================================================
            HEADER
        ================================================== */}

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="flex items-center justify-between"
        >
          <div className="flex items-center gap-4">
            <span className="h-px w-10 bg-white/30" />

            <span className="text-[10px] uppercase tracking-[0.45em] text-white/50">
              05 — Story
            </span>
          </div>

          <div className="hidden items-center gap-3 md:flex">
            <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-[#d58b6a]" />

            <span className="text-[9px] uppercase tracking-[0.35em] text-white/40">
              Creating
            </span>
          </div>
        </motion.div>

        {/* =================================================
            HERO COPY
        ================================================== */}

        <div className="mt-20 md:mt-28">
          <motion.h2
            initial={{
              opacity: 0,
              y: 60,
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
              max-w-7xl
              font-serif
              text-[clamp(4rem,10vw,11rem)]
              leading-[0.78]
              tracking-[-0.06em]
            "
          >
            She turns
            <br />

            <span className="ml-[14%] italic text-white/35">
              moments
            </span>

            <br />

            into stories.
          </motion.h2>

          <motion.div
            initial={{
              opacity: 0,
              y: 30,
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
            className="mt-12 max-w-xl md:ml-[45%]"
          >
            <p className="text-[15px] leading-8 text-white/55">
              Vlogs, beauty, lifestyle and the little moments
              in between. Content creation gives Anuska a
              space to experiment, connect and tell stories
              in her own way.
            </p>
          </motion.div>
        </div>

        {/* =================================================
            MAIN CREATOR IMAGE
        ================================================== */}

        <div className="relative mt-24 md:mt-36">
          {/* Decorative recording frame */}
          <div className="absolute -left-2 -top-2 h-16 w-16 border-l border-t border-white/20 md:-left-5 md:-top-5 md:h-24 md:w-24" />

          <div className="absolute -bottom-2 -right-2 h-16 w-16 border-b border-r border-white/20 md:-bottom-5 md:-right-5 md:h-24 md:w-24" />

          <motion.div
            initial={{
              opacity: 0,
              scale: 0.95,
            }}
            whileInView={{
              opacity: 1,
              scale: 1,
            }}
            viewport={{
              once: true,
            }}
            transition={{
              duration: 1.2,
              ease: "easeOut",
            }}
            className="relative mx-auto max-w-[1050px]"
          >
            <div className="relative aspect-[16/10] overflow-hidden bg-[#1b1917]">
              <img
                src="/images/creator/creator-main.jpg"
                alt="Anuska creating content"
                className="
                  h-full
                  w-full
                  object-cover
                  transition-transform
                  duration-[1.5s]
                  hover:scale-[1.025]
                "
              />

              {/* Cinematic overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/55 via-transparent to-black/10" />

              {/* Recording indicator */}
              <div className="absolute left-5 top-5 flex items-center gap-2 md:left-7 md:top-7">
                <span className="h-2 w-2 rounded-full bg-[#d66f58] shadow-[0_0_15px_rgba(214,111,88,0.8)]" />

                <span className="text-[8px] uppercase tracking-[0.35em] text-white/70">
                  Recording
                </span>
              </div>

              {/* Frame number */}
              <div className="absolute right-5 top-5 text-[8px] uppercase tracking-[0.35em] text-white/50 md:right-7 md:top-7">
                REC / 01
              </div>

              {/* Bottom metadata */}
              <div className="absolute bottom-5 left-5 right-5 flex items-end justify-between md:bottom-7 md:left-7 md:right-7">
                <div>
                  <p className="text-[9px] uppercase tracking-[0.35em] text-white/50">
                    Creator
                  </p>

                  <p className="mt-2 font-serif text-2xl md:text-3xl">
                    Behind the frame
                  </p>
                </div>

                <div className="hidden text-right md:block">
                  <p className="text-[8px] uppercase tracking-[0.3em] text-white/40">
                    Vlogs · Beauty · Lifestyle
                  </p>
                </div>
              </div>
            </div>
          </motion.div>
        </div>

        {/* =================================================
            CREATIVE PROCESS
        ================================================== */}

        <div className="mt-32 grid gap-12 md:mt-44 md:grid-cols-[0.3fr_1fr] md:gap-24">
          <div>
            <p className="text-[10px] uppercase tracking-[0.4em] text-white/35">
              Behind the content
            </p>
          </div>

          <motion.div
            initial={{
              opacity: 0,
              y: 30,
            }}
            whileInView={{
              opacity: 1,
              y: 0,
            }}
            viewport={{
              once: true,
            }}
            transition={{
              duration: 0.9,
            }}
          >
            <p
              className="
                max-w-5xl
                font-serif
                text-[clamp(1.9rem,3.3vw,3.6rem)]
                leading-[1.12]
                tracking-[-0.025em]
              "
            >
              The camera is not just a lens.
              <br />

              <span className="italic text-white/35">
                It is another way to connect.
              </span>
            </p>

            <p className="mt-10 max-w-2xl text-[15px] leading-8 text-white/45">
              From getting ready to sharing everyday
              experiences, content creation becomes a
              playground for personality, visual storytelling
              and experimentation.
            </p>
          </motion.div>
        </div>

        {/* =================================================
            CONTENT WORLDS
        ================================================== */}

        <div className="mt-32 md:mt-48">
          <div className="mb-14 flex items-end justify-between">
            <div>
              <p className="text-[10px] uppercase tracking-[0.4em] text-white/35">
                Content worlds
              </p>

              <h3 className="mt-4 font-serif text-3xl md:text-4xl">
                Different moods. One voice.
              </h3>
            </div>

            <p className="hidden max-w-xs text-right text-xs leading-6 text-white/30 md:block">
              Beauty · Lifestyle
              <br />
              Vlogs · Everyday stories
            </p>
          </div>

          {/* =================================================
              EDITORIAL IMAGE STRIP
              ================================================== */}

          <div className="grid gap-5 md:grid-cols-[1.15fr_0.85fr]">
            {/* Left large image */}
            <motion.div
              initial={{
                opacity: 0,
                y: 40,
              }}
              whileInView={{
                opacity: 1,
                y: 0,
              }}
              viewport={{
                once: true,
              }}
              transition={{
                duration: 0.9,
              }}
              className="group relative overflow-hidden"
            >
              <div className="aspect-[4/5] overflow-hidden md:aspect-[4/5]">
                <img
                  src={creatorFrames[0].src}
                  alt={creatorFrames[0].label}
                  className="
                    h-full
                    w-full
                    object-cover
                    transition-transform
                    duration-1000
                    group-hover:scale-105
                  "
                />
              </div>

              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/70 to-transparent p-6 pt-20">
                <p className="text-[9px] uppercase tracking-[0.35em] text-white/50">
                  01
                </p>

                <p className="mt-2 font-serif text-2xl">
                  {creatorFrames[0].label}
                </p>
              </div>
            </motion.div>

            {/* Right stacked images */}
            <div className="grid gap-5">
              {creatorFrames.slice(1, 4).map((frame, index) => (
                <motion.div
                  key={frame.src}
                  initial={{
                    opacity: 0,
                    x: 30,
                  }}
                  whileInView={{
                    opacity: 1,
                    x: 0,
                  }}
                  viewport={{
                    once: true,
                  }}
                  transition={{
                    duration: 0.8,
                    delay: index * 0.12,
                  }}
                  className="group relative overflow-hidden"
                >
                  <div className="aspect-[16/8] overflow-hidden">
                    <img
                      src={frame.src}
                      alt={frame.label}
                      className="
                        h-full
                        w-full
                        object-cover
                        transition-transform
                        duration-1000
                        group-hover:scale-105
                      "
                    />
                  </div>

                  <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/70 to-transparent p-5 pt-12">
                    <div className="flex items-center justify-between">
                      <p className="text-[9px] uppercase tracking-[0.35em] text-white/50">
                        0{index + 2}
                      </p>

                      <p className="font-serif text-xl">
                        {frame.label}
                      </p>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>

        {/* =================================================
            CREATOR STATEMENT
        ================================================== */}

        <div className="mt-32 md:mt-48">
          <div className="border-y border-white/10 py-12 md:py-16">
            <div className="grid gap-12 md:grid-cols-[0.3fr_1fr] md:gap-24">
              <div>
                <p className="text-[10px] uppercase tracking-[0.4em] text-white/35">
                  The idea
                </p>
              </div>

              <motion.div
                initial={{
                  opacity: 0,
                  y: 30,
                }}
                whileInView={{
                  opacity: 1,
                  y: 0,
                }}
                viewport={{
                  once: true,
                }}
                transition={{
                  duration: 0.9,
                }}
              >
                <p className="max-w-5xl font-serif text-[clamp(2.4rem,5vw,5.5rem)] leading-[0.95] tracking-[-0.04em]">
                  Not everything needs to be
                  <br />

                  <span className="italic text-white/30">
                    perfectly planned.
                  </span>
                </p>

                <p className="mt-8 max-w-xl text-sm leading-7 text-white/40">
                  Sometimes the best stories happen
                  somewhere between the plan and the
                  unexpected moment.
                </p>
              </motion.div>
            </div>
          </div>
        </div>

        {/* =================================================
            CLOSING
        ================================================== */}

        <div className="mt-28 md:mt-40">
          <div className="flex flex-col justify-between gap-12 md:flex-row md:items-end">
            <div>
              <div className="flex items-center gap-3">
                <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-[#d58b6a]" />

                <p className="text-[9px] uppercase tracking-[0.4em] text-white/35">
                  End of reel
                </p>
              </div>

              <p className="mt-6 max-w-sm text-sm leading-7 text-white/40">
                Camera on.
                <br />
                Story begins.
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
                duration: 0.9,
              }}
              className="
                max-w-4xl
                font-serif
                text-[clamp(3rem,6vw,7rem)]
                leading-[0.85]
                tracking-[-0.05em]
              "
            >
              Life,
              <br />

              <span className="italic text-white/30">
                captured differently.
              </span>
            </motion.p>
          </div>
        </div>
      </div>
    </section>
  );
}