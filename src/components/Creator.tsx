"use client";

import { motion } from "framer-motion";
import { useEffect, useState } from "react";

const frames = [
  {
    src: "/images/creator/creator-01.jpg",
    label: "Behind the scenes",
    number: "01",
  },
  {
    src: "/images/creator/creator-02.jpg",
    label: "Beauty",
    number: "02",
  },
  {
    src: "/images/creator/creator-03.png",
    label: "Lifestyle",
    number: "03",
  },
  {
    src: "/images/creator/creator-04.jpg",
    label: "Story",
    number: "04",
  },
];

export default function Creator() {
  const [flash, setFlash] = useState(false);

  useEffect(() => {
    const triggerFlash = () => {
      setFlash(true);

      window.setTimeout(() => {
        setFlash(false);
      }, 180);
    };

    // First flash after a few seconds
    const initialTimer = window.setTimeout(() => {
      triggerFlash();
    }, 1000000);

    // Then periodic camera flashes
    const interval = window.setInterval(() => {
      triggerFlash();
    }, 1100000);

    return () => {
      window.clearTimeout(initialTimer);
      window.clearInterval(interval);
    };
  }, []);

  return (
    <section
      id="creator"
      className="
        relative
        overflow-hidden
        bg-[#0c0b0a]
        text-[#f5f0e8]
      "
    >
      {/* =========================================================
          ATMOSPHERE
      ========================================================= */}

      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 overflow-hidden"
      >
        {/* Warm studio light */}
        <motion.div
          animate={{
            x: [0, 80, -30, 0],
            y: [0, -30, 25, 0],
            scale: [1, 1.12, 0.98, 1],
            opacity: [0.1, 0.18, 0.12, 0.1],
          }}
          transition={{
            duration: 20,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          className="
            absolute
            left-[-15%]
            top-[-10%]
            h-[800px]
            w-[800px]
            rounded-full
            bg-[#b97959]
            blur-[190px]
          "
        />

        {/* Cool secondary light */}
        <motion.div
          animate={{
            x: [0, -50, 25, 0],
            y: [0, 30, -20, 0],
            opacity: [0.05, 0.1, 0.06, 0.05],
          }}
          transition={{
            duration: 24,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          className="
            absolute
            right-[-15%]
            top-[35%]
            h-[700px]
            w-[700px]
            rounded-full
            bg-[#6e5960]
            blur-[180px]
          "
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
        <div
          className="
            absolute
            left-[7%]
            top-0
            h-full
            w-px
            bg-white/[0.10]
          "
        />

        <div
          className="
            absolute
            right-[7%]
            top-0
            h-full
            w-px
            bg-white/[0.07]
          "
        />

        {/* Small light running along the left guide */}
        <motion.div
          animate={{
            y: ["-10%", "110%"],
            opacity: [0, 0.8, 0],
          }}
          transition={{
            duration: 5,
            repeat: Infinity,
            repeatDelay: 3,
            ease: "easeInOut",
          }}
          className="
            absolute
            left-[calc(7%-1px)]
            top-0
            h-28
            w-[2px]
            bg-[#e6b29a]
            shadow-[0_0_18px_rgba(230,178,154,0.9)]
          "
        />
      </div>

      {/* =========================================================
          CAMERA FLASH
      ========================================================= */}

      <motion.div
        initial={{ opacity: 0 }}
        animate={{
          opacity: flash ? [0, 0.75, 0.12, 0] : 0,
        }}
        transition={{
          duration: 0.18,
          ease: "easeOut",
        }}
        className="
          pointer-events-none
          fixed
          inset-0
          z-[100]
          bg-white
        "
      />

      {/* Central photographic flash bloom */}
      <motion.div
        animate={{
          opacity: flash ? [0, 0.8, 0] : 0,
          scale: flash ? [0.7, 1.2] : 0.7,
        }}
        transition={{
          duration: 0.35,
          ease: "easeOut",
        }}
        className="
          pointer-events-none
          fixed
          left-1/2
          top-1/2
          z-[101]
          h-[400px]
          w-[400px]
          -translate-x-1/2
          -translate-y-1/2
          rounded-full
          bg-white
          blur-[120px]
        "
      />

      <div
        className="
          relative
          z-10
          mx-auto
          max-w-[1600px]
          px-6
          py-28
          md:px-12
          md:py-40
          lg:px-20
        "
      >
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
              className="
                h-px
                bg-[#d28b6d]
                shadow-[0_0_10px_rgba(210,139,109,0.45)]
              "
            />

            <span
              className="
                text-[11px]
                font-medium
                uppercase
                tracking-[0.45em]
                text-white/65
              "
            >
              05 — Creator
            </span>
          </div>

          <div className="hidden md:block">
            <p
              className="
                font-mono
                text-[10px]
                uppercase
                tracking-[0.35em]
                text-white/45
              "
            >
              AG / 05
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
            className="
              absolute
              left-0
              top-0
              text-[11px]
              font-medium
              uppercase
              tracking-[0.4em]
              text-white/60
            "
          >
            Vlogs · Beauty · Lifestyle
          </motion.p>

          {/* =====================================================
              MAIN CREATOR IMAGE
          ===================================================== */}

          <motion.div
            initial={{ opacity: 0, scale: 0.94, y: 30 }}
            whileInView={{ opacity: 1, scale: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{
              duration: 1.3,
              ease: "easeOut",
            }}
            className="
              absolute
              right-0
              top-[80px]
              z-10
              w-[72%]
              md:top-[40px]
              md:w-[58%]
            "
          >
            <div className="relative">
              {/* Glow behind image */}
              <motion.div
                animate={{
                  opacity: [0.15, 0.28, 0.15],
                  scale: [1, 1.08, 1],
                }}
                transition={{
                  duration: 5,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
                className="
                  absolute
                  -inset-10
                  bg-[#9b604c]/20
                  blur-[100px]
                "
              />

              <div
                className="
                  relative
                  aspect-[4/5]
                  overflow-hidden
                  bg-[#171513]
                  shadow-[0_40px_120px_rgba(0,0,0,0.5)]
                  md:aspect-[3/4]
                "
              >
                <img
                  src="/images/creator/creator-main.jpg"
                  alt="Anuska creating content"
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
                <div
                  className="
                    absolute
                    inset-0
                    bg-gradient-to-t
                    from-black/70
                    via-transparent
                    to-black/10
                  "
                />

                {/* Recording indicator */}
                <div className="absolute left-5 top-5 flex items-center gap-3 md:left-7 md:top-7">
                  <span className="relative flex h-3 w-3">
                    <span className="absolute inset-0 animate-ping rounded-full bg-[#d96d55]/50" />

                    <span
                      className="
                        relative
                        h-3
                        w-3
                        rounded-full
                        bg-[#d96d55]
                        shadow-[0_0_12px_rgba(217,109,85,0.8)]
                      "
                    />
                  </span>

                  <span
                    className="
                      text-[10px]
                      font-medium
                      uppercase
                      tracking-[0.4em]
                      text-white/80
                    "
                  >
                    Recording
                  </span>
                </div>

                {/* Frame counter */}
                <span
                  className="
                    absolute
                    right-5
                    top-5
                    font-mono
                    text-[9px]
                    tracking-[0.15em]
                    text-white/55
                    md:right-7
                    md:top-7
                  "
                >
                  00 / 01
                </span>

                {/* Bottom image label */}
                <div className="absolute bottom-6 left-6 md:bottom-8 md:left-8">
                  <p
                    className="
                      text-[10px]
                      font-medium
                      uppercase
                      tracking-[0.4em]
                      text-white/65
                    "
                  >
                    Creator
                  </p>

                  <p
                    className="
                      mt-2
                      font-serif
                      text-3xl
                      text-white
                      md:text-4xl
                    "
                  >
                    Behind the frame
                  </p>
                </div>

                {/* Camera focus brackets */}
                <div className="absolute left-5 top-1/2 h-8 w-8 -translate-y-1/2 border-l border-t border-white/25" />
                <div className="absolute right-5 top-1/2 h-8 w-8 -translate-y-1/2 border-r border-t border-white/25" />
                <div className="absolute bottom-1/2 left-5 h-8 w-8 translate-y-[4px] border-b border-l border-white/25" />
                <div className="absolute bottom-1/2 right-5 h-8 w-8 translate-y-[4px] border-b border-r border-white/25" />
              </div>

              {/* Moving light sweep */}
              <motion.div
                animate={{
                  x: ["-120%", "220%"],
                }}
                transition={{
                  duration: 5,
                  repeat: Infinity,
                  repeatDelay: 7,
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
                  20.5937° N
                </span>

                <span className="font-mono text-[9px] tracking-[0.15em] text-white/40">
                  FRAME / 001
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
            transition={{
              duration: 1,
              delay: 0.15,
            }}
            className="
              absolute
              left-0
              top-[120px]
              z-20
              md:top-[160px]
            "
          >
            <h2
              className="
                font-serif
                text-[clamp(5.5rem,11vw,12rem)]
                leading-[0.72]
                tracking-[-0.07em]
                text-[#f5f0e8]
              "
            >
              Life,
              <br />

              <span className="ml-[12%] italic text-white/45">
                through
              </span>

              <br />

              my lens.
            </h2>
          </motion.div>

          {/* =====================================================
              PRESS PLAY
          ===================================================== */}

          <motion.div
            initial={{ opacity: 0, y: 25 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{
              duration: 0.8,
              delay: 0.35,
            }}
            className="
              absolute
              bottom-[20px]
              left-0
              z-30
              max-w-[360px]
              md:bottom-[40px]
            "
          >
            <p
              className="
                text-[16px]
                leading-8
                text-white/65
                md:text-[17px]
              "
            >
              Vlogs, beauty, lifestyle and the small moments that become
              stories when you decide to press record.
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
                className="
                  h-px
                  bg-[#d28b6d]
                  shadow-[0_0_12px_rgba(210,139,109,0.6)]
                "
              />

              <span
                className="
                  text-[11px]
                  font-medium
                  uppercase
                  tracking-[0.4em]
                  text-white/65
                "
              >
                Press play
              </span>
            </div>
          </motion.div>

          {/* =====================================================
              FLOATING BEAUTY FRAME
          ===================================================== */}

          <motion.div
            initial={{
              opacity: 0,
              x: 40,
              rotate: 5,
            }}
            whileInView={{
              opacity: 1,
              x: 0,
              rotate: 4,
            }}
            viewport={{ once: true }}
            transition={{
              duration: 1,
              delay: 0.45,
            }}
            className="
              absolute
              bottom-[90px]
              right-[8%]
              z-30
              hidden
              w-[190px]
              bg-[#171513]
              p-2
              shadow-2xl
              md:block
            "
          >
            <div className="aspect-[4/5] overflow-hidden">
              <img
                src="/images/creator/creator-02.jpg"
                alt="Beauty content"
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

            <div className="flex justify-between px-1 pb-1 pt-3">
              <span className="text-[9px] font-mono text-white/45">
                02
              </span>

              <span
                className="
                  text-[9px]
                  font-medium
                  uppercase
                  tracking-[0.3em]
                  text-white/55
                "
              >
                Beauty
              </span>
            </div>
          </motion.div>
        </div>

        {/* =========================================================
            THE CREATOR
        ========================================================= */}

        <div className="mt-20 md:mt-32">
          <div className="grid gap-12 md:grid-cols-[0.25fr_1fr] md:gap-24">
            <div>
              <p
                className="
                  text-[11px]
                  font-medium
                  uppercase
                  tracking-[0.45em]
                  text-white/60
                "
              >
                The creator
              </p>

              <div className="mt-5 h-px w-12 bg-[#d28b6d]/60" />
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
                The camera is not just a lens.
                <br />

                <span className="italic text-white/40">
                  It is another way to connect.
                </span>
              </p>

              <p
                className="
                  mt-10
                  max-w-xl
                  text-[15px]
                  leading-8
                  text-white/60
                "
              >
                Content creation gives me a space where personality,
                beauty, everyday life and visual storytelling can meet.
              </p>
            </motion.div>
          </div>
        </div>

        {/* =========================================================
            CAMERA ROLL
        ========================================================= */}

        <div className="mt-36 md:mt-52">
          <div className="mb-12 flex items-end justify-between">
            <div>
              <p
                className="
                  text-[11px]
                  font-medium
                  uppercase
                  tracking-[0.45em]
                  text-white/60
                "
              >
                From the camera roll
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
                Moments worth keeping.
              </h3>
            </div>

            <span
              className="
                hidden
                font-mono
                text-[9px]
                tracking-[0.2em]
                text-white/45
                md:block
              "
            >
              04 / FRAMES
            </span>
          </div>

          <div className="relative overflow-hidden">
            {/* Film strip top */}
            <div className="mb-3 flex gap-3 overflow-hidden opacity-45">
              {Array.from({ length: 28 }).map((_, i) => (
                <span
                  key={i}
                  className="
                    h-2
                    w-5
                    shrink-0
                    rounded-[2px]
                    bg-white/30
                  "
                />
              ))}
            </div>

            <div className="grid grid-cols-2 gap-3 md:grid-cols-4">
              {frames.map((frame, index) => (
                <motion.div
                  key={frame.src}
                  initial={{
                    opacity: 0,
                    y: 35,
                  }}
                  whileInView={{
                    opacity: 1,
                    y: 0,
                  }}
                  viewport={{ once: true }}
                  transition={{
                    duration: 0.8,
                    delay: index * 0.1,
                  }}
                  className="group"
                >
                  <div className="relative overflow-hidden bg-[#171513] p-1.5">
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
                  </div>

                  <div className="mt-3 flex items-center justify-between">
                    <span className="font-mono text-[9px] text-white/50">
                      {frame.number}
                    </span>

                    <span
                      className="
                        text-[9px]
                        font-medium
                        uppercase
                        tracking-[0.35em]
                        text-white/60
                      "
                    >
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
                  className="
                    h-2
                    w-5
                    shrink-0
                    rounded-[2px]
                    bg-white/30
                  "
                />
              ))}
            </div>
          </div>
        </div>

        {/* =========================================================
            HER APPROACH
        ========================================================= */}

        <div className="mt-36 md:mt-52">
          <div className="border-y border-white/[0.12] py-16 md:py-24">
            <div className="grid gap-14 md:grid-cols-[0.25fr_1fr] md:gap-24">
              <div>
                <p
                  className="
                    text-[11px]
                    font-medium
                    uppercase
                    tracking-[0.45em]
                    text-white/60
                  "
                >
                  My approach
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
                viewport={{ once: true }}
                transition={{
                  duration: 0.9,
                }}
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
                  Not everything needs
                  <br />

                  <span className="italic text-white/40">
                    to be perfectly planned.
                  </span>
                </p>

                <p
                  className="
                    mt-10
                    max-w-xl
                    text-[15px]
                    leading-8
                    text-white/55
                  "
                >
                  Some of the best stories live between the planned frame
                  and the unexpected moment.
                </p>
              </motion.div>
            </div>
          </div>
        </div>

        {/* =========================================================
            MOVING WORDS
        ========================================================= */}

        <div className="mt-24 overflow-hidden md:mt-32">
          <motion.div
            animate={{
              x: ["0%", "-50%"],
            }}
            transition={{
              duration: 22,
              repeat: Infinity,
              ease: "linear",
            }}
            className="
              flex
              w-max
              items-center
              gap-10
              whitespace-nowrap
            "
          >
            {[
              "VLOGS",
              "BEAUTY",
              "LIFESTYLE",
              "STORYTELLING",
              "EVERYDAY",
              "CREATION",
              "VLOGS",
              "BEAUTY",
              "LIFESTYLE",
              "STORYTELLING",
              "EVERYDAY",
              "CREATION",
            ].map((word, index) => (
              <div
                key={`${word}-${index}`}
                className="flex items-center gap-10"
              >
                <span
                  className="
                    font-serif
                    text-2xl
                    italic
                    text-white/25
                    md:text-4xl
                  "
                >
                  {word}
                </span>

                <span
                  className="
                    h-1
                    w-1
                    rounded-full
                    bg-[#d28b6d]/70
                    shadow-[0_0_8px_rgba(210,139,109,0.7)]
                  "
                />
              </div>
            ))}
          </motion.div>
        </div>

        {/* =========================================================
            END OF REEL
        ========================================================= */}

        <div className="mt-36 md:mt-52">
          <div className="flex flex-col justify-between gap-14 md:flex-row md:items-end">
            <div>
              <div className="flex items-center gap-4">
                <span className="relative flex h-3 w-3">
                  <span className="absolute inset-0 animate-ping rounded-full bg-[#d56d55]/40" />

                  <span
                    className="
                      relative
                      h-3
                      w-3
                      rounded-full
                      bg-[#d56d55]
                      shadow-[0_0_14px_rgba(213,109,85,0.8)]
                    "
                  />
                </span>

                <span
                  className="
                    text-[11px]
                    font-medium
                    uppercase
                    tracking-[0.45em]
                    text-white/65
                  "
                >
                  End of reel
                </span>
              </div>

              <p
                className="
                  mt-8
                  max-w-xs
                  text-[17px]
                  leading-8
                  text-white/60
                "
              >
                Camera on.
                <br />
                Story begins.
              </p>
            </div>

            <motion.h3
              initial={{
                opacity: 0,
                y: 30,
              }}
              whileInView={{
                opacity: 1,
                y: 0,
              }}
              viewport={{ once: true }}
              transition={{
                duration: 1,
              }}
              className="
                max-w-5xl
                font-serif
                text-[clamp(4rem,7vw,8rem)]
                leading-[0.8]
                tracking-[-0.06em]
                text-[#f5f0e8]
              "
            >
              Capture it.
              <br />

              <span className="italic text-white/40">
                Tell it.
              </span>
            </motion.h3>
          </div>
        </div>
      </div>
    </section>
  );
} 