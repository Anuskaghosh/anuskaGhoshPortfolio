"use client";

import { motion } from "framer-motion";

const artworks = [
  {
    src: "/images/art/art-01.jpeg",
    title: "Lines",
    position:
      "left-[2%] top-[8%] md:left-[4%] md:top-[12%]",
    size: "h-[260px] w-[200px] md:h-[380px] md:w-[290px]",
    rotate: -6,
  },
  {
    src: "/images/art/art-02.jpeg",
    title: "Colour",
    position:
      "right-[2%] top-[18%] md:right-[7%] md:top-[18%]",
    size: "h-[230px] w-[190px] md:h-[340px] md:w-[270px]",
    rotate: 5,
  },
  {
    src: "/images/art/art-03.jpeg",
    title: "Form",
    position:
      "left-[8%] bottom-[8%] md:left-[13%] md:bottom-[5%]",
    size: "h-[220px] w-[180px] md:h-[320px] md:w-[250px]",
    rotate: 4,
  },
  {
    src: "/images/art/art-04.jpg",
    title: "Expression",
    position:
      "right-[7%] bottom-[5%] md:right-[13%] md:bottom-[2%]",
    size: "h-[250px] w-[195px] md:h-[360px] md:w-[275px]",
    rotate: -5,
  },
];

export default function Artist() {
  return (
    <section
      id="artist"
      className="relative overflow-hidden bg-[#e8dfd1] text-[#181614]"
    >
      {/* =========================================================
          ART BACKGROUND
          ========================================================= */}

      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-0 overflow-hidden"
      >
        {/* Main generated artwork background */}
        <div
          className="
            absolute
            -inset-[80px]
            scale-[1.08]
            bg-center
            bg-cover
            bg-no-repeat
            opacity-[0.27]
            blur-[14px]
            saturate-[0.75]
          "
          style={{
            backgroundImage:
              "url('/images/art/art-background.png')",
          }}
        />

        {/* Soft cream wash over the background */}
        <div className="absolute inset-0 bg-[#e8dfd1]/55" />

        {/* Additional warm atmospheric wash */}
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_20%,rgba(255,248,235,0.35),transparent_45%)]" />

        {/* Slight vignette so the center remains readable */}
        <div
          className="
            absolute
            inset-0
            bg-[radial-gradient(
              ellipse_at_center,
              transparent_25%,
              rgba(232,223,209,0.35)_65%,
              rgba(232,223,209,0.7)_100%
            )]
          "
        />

        {/* Paper grain */}
        <div
          className="
            absolute
            inset-0
            opacity-[0.035]
            [background-image:radial-gradient(#171614_0.7px,transparent_0.7px)]
            [background-size:9px_9px]
          "
        />
      </div>

      {/* =========================================================
          CONTENT
          ========================================================= */}

      <div className="relative z-10 mx-auto max-w-[1600px] px-6 py-28 md:px-12 md:py-40 lg:px-20">

        {/* =====================================================
            SECTION INTRO
            ====================================================== */}

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="flex items-center gap-4"
        >
          <span className="h-px w-10 bg-black/30" />

          <span className="text-[10px] uppercase tracking-[0.45em] text-black/50">
            04 — Creation
          </span>
        </motion.div>

        {/* =====================================================
            HERO TYPOGRAPHY
            ====================================================== */}

        <div className="mt-16 md:mt-24">
          <motion.h2
            initial={{
              opacity: 0,
              y: 50,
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
              max-w-6xl
              font-serif
              text-[clamp(4rem,9vw,10rem)]
              leading-[0.82]
              tracking-[-0.055em]
            "
          >
            Art is another
            <br />

            <span className="ml-[12%] italic text-black/35">
              way of seeing.
            </span>
          </motion.h2>

          <motion.p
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
              delay: 0.2,
            }}
            className="
              mt-10
              max-w-xl
              text-[15px]
              leading-8
              text-black/60
              md:ml-[38%]
            "
          >
            Before pixels, models and code, there were
            lines, colours and imagination. Visual art
            gives Anuska another language through which
            she can observe and create.
          </motion.p>
        </div>

        {/* =====================================================
            MAIN ART IMAGE
            ====================================================== */}

        <div className="relative mt-24 md:mt-36">
          <motion.div
            initial={{
              opacity: 0,
              scale: 0.94,
              y: 30,
            }}
            whileInView={{
              opacity: 1,
              scale: 1,
              y: 0,
            }}
            viewport={{
              once: true,
            }}
            transition={{
              duration: 1.2,
              ease: "easeOut",
            }}
            className="relative mx-auto w-full max-w-[900px]"
          >
            {/* Soft shadow behind artwork */}
            <div className="absolute -inset-8 bg-black/15 blur-3xl" />

            {/* Artwork */}
            <div
              className="
                relative
                aspect-[4/3]
                overflow-hidden
                bg-[#d8d0c3]
                shadow-[0_30px_90px_rgba(0,0,0,0.16)]
              "
            >
              <img
                src="/images/art/art-main.jpg"
                alt="Anuska creating visual art"
                className="
                  h-full
                  w-full
                  object-cover
                  transition-transform
                  duration-[1.5s]
                  hover:scale-[1.025]
                "
              />
            </div>
          </motion.div>
        </div>

        {/* =====================================================
            THE PRACTICE
            ====================================================== */}

        <div className="mt-32 grid gap-12 md:mt-44 md:grid-cols-[0.3fr_1fr] md:gap-24">
          <div>
            <p className="text-[10px] uppercase tracking-[0.4em] text-black/45">
              The practice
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
                leading-[1.15]
                tracking-[-0.025em]
              "
            >
              Creating is not always about making
              something perfect. Sometimes it is simply
              about paying attention.
            </p>

            <p className="mt-10 max-w-2xl text-[15px] leading-8 text-black/55">
              Through painting, sketching and visual
              experimentation, Anuska explores a more
              intuitive side of her creativity — one that
              exists outside the structure of technology.
            </p>
          </motion.div>
        </div>

        {/* =====================================================
            SELECTED WORKS
            ====================================================== */}

        <div className="relative mt-32 md:mt-48">
          <div className="mb-14 flex items-end justify-between">
            <div>
              <p className="text-[10px] uppercase tracking-[0.4em] text-black/45">
                Selected works
              </p>

              <h3 className="mt-4 font-serif text-3xl md:text-4xl">
                A collection of expressions.
              </h3>
            </div>

            <p className="hidden max-w-xs text-right text-xs leading-6 text-black/40 md:block">
              Painting · Sketching
              <br />
              Illustration · Experimentation
            </p>
          </div>

          {/* =================================================
              DESKTOP ARTWORK COMPOSITION
              ================================================= */}

          <div className="relative hidden min-h-[850px] md:block">
            {artworks.map((artwork, index) => (
              <motion.div
                key={artwork.src}
                initial={{
                  opacity: 0,
                  y: 40,
                  rotate: artwork.rotate - 2,
                }}
                whileInView={{
                  opacity: 1,
                  y: 0,
                  rotate: artwork.rotate,
                }}
                viewport={{
                  once: true,
                }}
                transition={{
                  duration: 0.9,
                  delay: index * 0.12,
                  ease: "easeOut",
                }}
                className={`absolute ${artwork.position} ${artwork.size}`}
              >
                <div className="relative h-full w-full">

                  {/* Artwork shadow */}
                  <div className="absolute -inset-3 bg-black/15 blur-lg" />

                  {/* Paper */}
                  <div
                    className="
                      relative
                      h-full
                      w-full
                      overflow-hidden
                      bg-[#f8f4ec]
                      p-2
                      shadow-[0_18px_40px_rgba(0,0,0,0.12)]
                    "
                  >
                    <img
                      src={artwork.src}
                      alt={artwork.title}
                      className="
                        h-full
                        w-full
                        object-cover
                        transition-transform
                        duration-1000
                        hover:scale-105
                      "
                    />
                  </div>

                  <p className="mt-3 text-[9px] uppercase tracking-[0.3em] text-black/45">
                    {artwork.title}
                  </p>
                </div>
              </motion.div>
            ))}

            {/* =================================================
                CENTER ARTISTIC MARK
                ================================================= */}

            <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 text-center">
              <motion.div
                animate={{
                  rotate: [0, 8, -5, 0],
                  scale: [1, 1.04, 0.98, 1],
                }}
                transition={{
                  duration: 12,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
                className="
                  mx-auto
                  h-28
                  w-28
                  rounded-[48%_52%_47%_53%]
                  border
                  border-black/15
                "
              />

              <p className="mt-6 text-[9px] uppercase tracking-[0.4em] text-black/35">
                Visual language
              </p>

              <p className="mt-3 font-serif text-5xl italic text-black/20 lg:text-7xl">
                Create.
              </p>
            </div>
          </div>

          {/* =================================================
              MOBILE GALLERY
              ================================================= */}

          <div className="grid grid-cols-2 gap-4 md:hidden">
            {artworks.map((artwork, index) => (
              <motion.div
                key={artwork.src}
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
                  duration: 0.7,
                  delay: index * 0.08,
                }}
                className={index === 0 ? "col-span-2" : ""}
              >
                <div
                  className={`
                    overflow-hidden
                    bg-[#f8f4ec]
                    p-2
                    shadow-lg
                    ${
                      index === 0
                        ? "aspect-[4/3]"
                        : "aspect-[4/5]"
                    }
                  `}
                >
                  <img
                    src={artwork.src}
                    alt={artwork.title}
                    className="h-full w-full object-cover"
                  />
                </div>

                <p className="mt-2 text-[9px] uppercase tracking-[0.3em] text-black/45">
                  {artwork.title}
                </p>
              </motion.div>
            ))}
          </div>
        </div>

        {/* =====================================================
            FORMAL TRAINING
            ====================================================== */}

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
          className="
            mt-32
            border-y
            border-black/15
            py-10
            md:mt-48
            md:py-14
          "
        >
          <div className="grid gap-8 md:grid-cols-[1fr_auto] md:items-end">
            <div>
              <p className="text-[10px] uppercase tracking-[0.35em] text-black/45">
                Formal art training
              </p>

              <p className="mt-4 font-serif text-3xl md:text-4xl">
                5th Year of Art
              </p>
            </div>

            <div className="text-sm leading-7 text-black/50 md:text-right">
              <p className="text-black/70">
                Chhaya School of Art
              </p>

              <p>2023</p>
            </div>
          </div>
        </motion.div>

        {/* =====================================================
            CLOSING STATEMENT
            ====================================================== */}

        <div className="mt-24 md:mt-36">
          <div className="flex flex-col justify-between gap-10 md:flex-row md:items-end">
            <div>
              <p className="text-[10px] uppercase tracking-[0.4em] text-black/45">
                Art as another language
              </p>

              <p className="mt-5 max-w-sm text-sm leading-7 text-black/50">
                A quieter form of expression.
                <br />
                A different way of seeing.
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
                max-w-3xl
                font-serif
                text-[clamp(2.8rem,5vw,5.5rem)]
                leading-[0.9]
                tracking-[-0.04em]
              "
            >
              Some things are
              <br />

              <span className="italic text-black/30">
                better expressed visually.
              </span>
            </motion.p>
          </div>
        </div>
      </div>
    </section>
  );
}