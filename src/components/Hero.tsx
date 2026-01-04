"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useEffect, useState } from "react";

const lines = [
  "a Tech Enthusiast",
  "a Learner",
  "a Thinker",
  "Mandar Thengrey",
];

export default function Hero() {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setIndex((prev) => (prev + 1) % lines.length);
    }, 2500); // ⏳ slowed down

    return () => clearInterval(interval);
  }, []);

  return (
    <section className="py-28">
      {/* Intro loop */}
      <div className="mb-10">
        <p className="text-lg text-neutral-400 mb-2">
          Hi, I am
        </p>

        <div className="h-12">
          <AnimatePresence mode="wait">
            <motion.p
              key={lines[index]}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.4, ease: "easeOut" }}
              className={
                lines[index] === "Mandar Thengrey"
                  ? "text-2xl font-medium bg-gradient-to-r from-white to-neutral-400 bg-clip-text text-transparent"
                  : "text-2xl font-medium text-white"
              }
            >
              {lines[index]}
            </motion.p>
          </AnimatePresence>
        </div>
      </div>

      {/* Existing hero content — untouched */}
      <h1 className="text-4xl md:text-5xl font-semibold leading-tight tracking-tight">
        Software Engineer building reliable frontend experiences
        <br />
        <span className="text-neutral-400">
          backed by thoughtful backend systems.
        </span>
      </h1>

      <p className="mt-8 text-neutral-400 max-w-2xl text-lg leading-relaxed">
        Strong focus on React, TypeScript, and Next.js, with hands-on
        experience integrating APIs, real-time data, and cloud-backed
        systems to deliver correct, performant, and trustworthy
        applications.
      </p>

      <div className="mt-10 flex gap-4">
        <a
          href="#projects"
          className="px-5 py-2.5 bg-white text-black rounded-md text-sm font-medium"
        >
          View Projects
        </a>
        <a
          href="https://www.linkedin.com/in/mandar-thengrey"
          target="_blank"
          className="px-5 py-2.5 border border-neutral-700 rounded-md text-sm"
        >
          LinkedIn
        </a>
      </div>
    </section>
  );
}
