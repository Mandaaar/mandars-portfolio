"use client";

import { motion, type Variants } from "framer-motion";
import { experience } from "../data/experience";

/**
 * Animation containers
 * Designed to feel like logs loading into a system inspector:
 * calm, sequential, and intentional.
 */

const container: Variants = {
  hidden: {},
  show: {
    transition: {
      staggerChildren: 0.18,
    },
  },
};

const item: Variants = {
  hidden: {
    opacity: 0,
    y: 10,
  },
  show: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.35,
      ease: "easeOut",
    },
  },
};

export default function Experience() {
  return (
    <section id="experience" className="py-6">
      {/* Section title */}
      <motion.h2
        className="text-2xl font-semibold mb-12"
        initial={{ opacity: 0, y: 8 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-80px" }}
        transition={{ duration: 0.35, ease: "easeOut" }}
      >
        Experience
      </motion.h2>

      {/* Experience list */}
      <motion.div
        className="space-y-16"
        variants={container}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, margin: "-80px" }}
      >
        {experience.map((job) => (
          <motion.div
            key={`${job.company}-${job.period}`}
            variants={item}
          >
            {/* Header */}
            <div className="flex flex-col sm:flex-row sm:items-baseline sm:justify-between">
              <h3 className="text-lg font-medium">
                {job.company} ·{" "}
                <span className="text-neutral-400">
                  {job.role}
                </span>
              </h3>

              <span className="text-sm text-neutral-500 mt-1 sm:mt-0">
                {job.period}
              </span>
            </div>

            {/* Stack */}
            <div className="text-sm text-neutral-500 mt-1">
              {job.stack}
            </div>

            {/* Bullet points */}
            <motion.ul
              className="mt-4 space-y-2 text-neutral-400 list-disc list-inside max-w-4xl"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.15, duration: 0.25 }}
            >
              {job.points.map((point) => (
                <li key={point}>{point}</li>
              ))}
            </motion.ul>
          </motion.div>
        ))}
      </motion.div>
    </section>
  );
}
