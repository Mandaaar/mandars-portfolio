"use client";

import { motion } from "framer-motion";

export default function Divider() {
  return (
    <motion.div
      className="my-28 flex items-center justify-center"
      initial={{ opacity: 0.4 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.5, ease: "easeOut" }}
    >
      <div className="h-px w-full max-w-4xl bg-gradient-to-r from-transparent via-neutral-600/70 to-transparent" />
    </motion.div>
  );
}
