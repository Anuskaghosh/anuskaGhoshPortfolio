"use client";

import { motion } from "framer-motion";

const worlds = [
  {
    title: "Engineer",
    subtitle: "Data · ML · AI",
    description:
      "Exploring data, machine learning and intelligent systems.",
    image: "/images/engineer/anuskaengineer.png",
    href: "#engineer",
  },
  {
    title: "Dancer",
    subtitle: "Bharatanatyam",
    description:
      "A journey through rhythm, expression and classical dance.",
    image: "/images/dance/anuskaBharatnatyam.png",
    href: "#dancer",
  },
  {
    title: "Artist",
    subtitle: "Art · Sketches · Creativity",
    description:
      "Creating through colours, lines and imagination.",
    image: "/images/art/art-card.jpg",
    href: "#artist",
  },
  {
    title: "Creator",
    subtitle: "Vlogs · Beauty · Lifestyle",
    description:
      "Sharing stories, beauty, experiences and everyday creativity.",
    image: "/images/creator/creator-card.jpg",
    href: "#creator",
  },
];

export default function ExploreWorld() {
  return (
    <section
      id="explore"
      className="bg-[#0a0a0a] px-6 py-24 text-white md:px-12 md:py-32"
    >
      <div className="mx-auto max-w-7xl">

        {/* Section Heading */}
        <div className="mb-16 max-w-2xl">

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="mb-4 text-xs uppercase tracking-[0.4em] text-white/40"
          >
            Explore
          </motion.p>

          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="font-serif text-5xl leading-tight md:text-7xl"
          >
            My world,
            <br />
            <span className="text-white/40">my many sides.</span>
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="mt-6 max-w-lg text-base leading-relaxed text-white/50"
          >
            There is more than one way to create, explore and express.
            Choose a side of my world to discover.
          </motion.p>

        </div>

        {/* World Cards */}
        <div className="grid gap-5 md:grid-cols-2">

          {worlds.map((world, index) => (

            <motion.a
              key={world.title}
              href={world.href}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{
                duration: 0.7,
                delay: index * 0.12,
              }}
              className="group relative h-[420px] overflow-hidden rounded-2xl md:h-[520px]"
            >

              {/* Background Image */}
              <div
                className="absolute inset-0 bg-cover bg-center transition-transform duration-700 ease-out group-hover:scale-105"
                style={{
                  backgroundImage: `url('${world.image}')`,
                }}
              />

              {/* Dark Overlay */}
              <div className="absolute inset-0 bg-black/45 transition-colors duration-500 group-hover:bg-black/30" />

              {/* Bottom Gradient */}
              <div className="absolute inset-x-0 bottom-0 h-2/3 bg-gradient-to-t from-black/90 via-black/30 to-transparent" />

              {/* Content */}
              <div className="absolute inset-x-0 bottom-0 p-7 md:p-10">

                <p className="mb-3 text-xs uppercase tracking-[0.3em] text-white/60">
                  {world.subtitle}
                </p>

                <div className="flex items-end justify-between gap-6">

                  <div>
                    <h3 className="font-serif text-4xl md:text-5xl">
                      {world.title}
                    </h3>

                    <p className="mt-3 max-w-sm text-sm leading-relaxed text-white/60">
                      {world.description}
                    </p>
                  </div>

                  {/* Arrow */}
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full border border-white/30 transition-all duration-300 group-hover:bg-white group-hover:text-black">
                    <span className="text-xl transition-transform duration-300 group-hover:translate-x-1">
                      →
                    </span>
                  </div>

                </div>

              </div>

            </motion.a>

          ))}

        </div>

      </div>
    </section>
  );
}