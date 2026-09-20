"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useEffect, useState } from "react";

const heroImages = [
  {
    src: "/images/hero-dance.png",
    label: "Movement",
    description: "Bharatanatyam",
  },
  {
    src: "/images/hero-code.jpg",
    label: "Logic",
    description: "Data · ML · AI",
  },
  {
    src: "/images/hero-recording.jpg",
    label: "Story",
    description: "Vlogs · Content · Beauty",
  },
  {
    src: "/images/hero-art.jpg",
    label: "Creation",
    description: "Art · Expression",
  },
];

export default function Hero() {
  const [activeImage, setActiveImage] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setActiveImage((current) => (current + 1) % heroImages.length);
    }, 4000);

    return () => clearInterval(interval);
  }, []);

  const current = heroImages[activeImage];

  return (
    <section className="relative min-h-screen overflow-hidden bg-[#11100e] text-[#f5f2eb]">

      {/* Background */}
      <div className="absolute inset-0">

        <AnimatePresence mode="sync">

          <motion.div
            key={current.src}
            initial={{ opacity: 0, scale: 1.04 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0 }}
            transition={{
              opacity: { duration: 1.2 },
              scale: { duration: 4.5, ease: "linear" },
            }}
            className="absolute inset-0"
          >
            <div
              className="h-full w-full bg-cover bg-center"
              style={{
                backgroundImage: `url('${current.src}')`,
              }}
            />
          </motion.div>

        </AnimatePresence>

        {/* Cinematic overlay */}
        <div className="absolute inset-0 bg-black/45" />

        {/* Bottom gradient */}
        <div className="absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-black/80 to-transparent" />

      </div>


      {/* Top Navigation */}
      <div className="relative z-20 flex items-center justify-between px-6 py-7 md:px-12">

        <div className="text-sm font-medium tracking-[0.2em]">
          AG.
        </div>

        <div className="text-[10px] uppercase tracking-[0.35em] text-white/60">
          Engineer · Artist · Creator
        </div>

      </div>


      {/* Main Content */}
      <div className="relative z-10 flex min-h-[calc(100vh-90px)] flex-col justify-between px-6 pb-8 pt-16 md:px-12 md:pb-12">

        <div />

        <div className="grid items-end gap-12 md:grid-cols-[1fr_auto]">

          {/* Name */}
          <div>

            <motion.p
              key={current.label}
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="mb-5 text-[10px] uppercase tracking-[0.45em] text-white/60"
            >
              {current.label} — {current.description}
            </motion.p>

            <h1 className="font-serif text-[clamp(5rem,13vw,13rem)] leading-[0.75] tracking-[-0.06em]">
              Anuska
            </h1>

            <h1 className="ml-[12vw] font-serif text-[clamp(5rem,13vw,13rem)] leading-[0.75] tracking-[-0.06em]">
              Ghosh
            </h1>

          </div>


          {/* Right side */}
          <div className="max-w-[260px] md:mb-2">

            <p className="text-sm leading-6 text-white/60">
              Building with data.
              <br />
              Expressing through movement.
              <br />
              Creating through art.
            </p>

            <a
              href="#explore"
              className="mt-7 inline-flex items-center gap-4 text-[10px] uppercase tracking-[0.3em]"
            >
              Explore

              <span className="flex h-9 w-9 items-center justify-center rounded-full border border-white/30 transition-all duration-300 hover:bg-white hover:text-black">
                ↓
              </span>
            </a>

          </div>

        </div>


        {/* Bottom Image Indicator */}
        <div className="mt-12 flex items-center gap-3">

          {heroImages.map((image, index) => (

            <button
              key={image.src}
              onClick={() => setActiveImage(index)}
              aria-label={`Show ${image.label}`}
              className="group relative h-[2px] w-16 overflow-hidden bg-white/20 md:w-24"
            >

              <motion.span
                className="absolute inset-y-0 left-0 bg-white"
                initial={{ width: 0 }}
                animate={{
                  width: activeImage === index ? "100%" : "0%",
                }}
                transition={{
                  duration: activeImage === index ? 4 : 0.2,
                  ease: "linear",
                }}
              />

            </button>

          ))}

        </div>

      </div>

    </section>
  );
}