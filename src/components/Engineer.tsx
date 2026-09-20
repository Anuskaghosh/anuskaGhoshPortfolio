"use client";

import { motion } from "framer-motion";

const projects = [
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
  },

  {
    number: "02",
    title: "Vital Signs Link",
    category: "AI · MERN · Healthcare",
    description:
      "A collaborative healthcare platform developed during a hackathon to generate disease reports using AI models and provide accessible diagnostic support.",
    technologies: [
      "React",
      "Node.js",
      "Express",
      "MongoDB",
      "FastAPI",
      "TensorFlow.js",
    ],
    image: "/images/projects/vital-signs.jpg",
  },

  {
    number: "03",
    title: "Movie Recommendation System",
    category: "Machine Learning · Recommendation",
    description:
      "A recommendation engine using the TMDB 5000 dataset to suggest movies based on genres, language and user preferences.",
    technologies: [
      "Python",
      "NumPy",
      "Pandas",
      "Recommendation",
      "TMDB",
    ],
    image: "/images/projects/movie-recommendation.jpg",
  },
];

export default function Engineer() {
  return (
    <section
      id="engineer"
      className="relative overflow-hidden bg-[#11110f] text-[#efede6]"
    >
      <div className="mx-auto max-w-[1500px] px-6 py-28 md:px-12 md:py-40 lg:px-20">

        {/* ─────────────────────────────
            HEADER
        ───────────────────────────── */}

        <div className="flex items-center gap-4">
          <span className="h-px w-10 bg-white/30" />

          <p className="text-[10px] uppercase tracking-[0.45em] text-white/40">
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
            className="max-w-[250px] pb-2 text-xs leading-6 text-white/45"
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
              className="group border-t border-white/10 py-12 md:py-16"
            >

              <div className="grid gap-10 md:grid-cols-[80px_1fr_1fr] md:gap-12">

                {/* Number */}

                <div>
                  <span className="text-xs tracking-[0.2em] text-white/30">
                    {project.number}
                  </span>
                </div>


                {/* Project information */}

                <div>

                  <p className="text-[9px] uppercase tracking-[0.3em] text-white/35">
                    {project.category}
                  </p>

                  <h3 className="mt-5 max-w-xl font-serif text-4xl leading-[0.95] tracking-[-0.03em] md:text-6xl">
                    {project.title}
                  </h3>

                  <p className="mt-7 max-w-lg text-sm leading-7 text-white/45">
                    {project.description}
                  </p>


                  {/* Technologies */}

                  <div className="mt-8 flex max-w-lg flex-wrap gap-x-5 gap-y-3">

                    {project.technologies.map((technology) => (
                      <span
                        key={technology}
                        className="text-[9px] uppercase tracking-[0.18em] text-white/35"
                      >
                        {technology}
                      </span>
                    ))}

                  </div>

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
              <p className="text-[9px] uppercase tracking-[0.35em] text-white/30">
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