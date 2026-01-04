"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { systemSnapshot } from "../data/systemSnapshot";
import { projectModes } from "../data/projectModes";

type ModeKey = keyof typeof projectModes;

export default function SystemSnapshot() {
  const [active, setActive] = useState(0);
  const [mode, setMode] = useState<ModeKey>("global");

  const accent = projectModes[mode].accent;

  return (
    <section className="relative">
      {/* dynamic glow */}
      <div
        className="absolute -inset-10 blur-3xl opacity-40 pointer-events-none"
        style={{
          background: `radial-gradient(600px circle at 20% 10%, ${accent}20, transparent 40%)`,
        }}
      />

      <div className="flex items-center justify-between mb-6">
        <h2 className="text-2xl font-semibold">
          System Snapshot
        </h2>

        {/* Mode Switcher */}
        <div className="flex gap-2 text-sm">
          {(Object.keys(projectModes) as ModeKey[]).map((key) => (
            <button
              key={key}
              onClick={() => setMode(key)}
              className={`px-3 py-1.5 rounded-md border transition
                ${
                  mode === key
                    ? "border-white text-white"
                    : "border-neutral-800 text-neutral-400 hover:text-white"
                }`}
            >
              {projectModes[key].label}
            </button>
          ))}
        </div>
      </div>

      <p className="text-neutral-400 max-w-2xl mb-14">
        {projectModes[mode].description}
      </p>

      <div className="grid lg:grid-cols-[280px_1fr] gap-14">
        {/* Steps */}
        <div className="relative flex lg:flex-col gap-4">
          <div className="hidden lg:block absolute left-3 top-0 bottom-0 w-px bg-neutral-800" />

          {systemSnapshot.map((item, index) => {
            const isActive = index === active;

            return (
              <button
                key={item.step}
                onClick={() => setActive(index)}
                className="relative text-left"
              >
                <div
                  className={`flex gap-4 items-start px-5 py-4 rounded-xl border transition-all duration-300
                    ${
                      isActive
                        ? "border-white/60 bg-neutral-900 text-white shadow-xl"
                        : "border-neutral-800 text-neutral-400 hover:text-white hover:border-neutral-600"
                    }`}
                >
                  <span
                    className="mt-1 h-2.5 w-2.5 rounded-full"
                    style={{
                      backgroundColor: isActive ? accent : "#525252",
                      boxShadow: isActive
                        ? `0 0 12px ${accent}`
                        : "none",
                    }}
                  />

                  <div>
                    <div className="text-xs uppercase tracking-widest opacity-60">
                      Step {index + 1}
                    </div>
                    <div className="font-medium">{item.step}</div>
                  </div>
                </div>
              </button>
            );
          })}
        </div>

        {/* Inspector Panel */}
        <div className="relative">
          <AnimatePresence mode="wait">
            <motion.div
              key={`${mode}-${active}`}
              initial={{ opacity: 0, y: 16, scale: 0.97 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -10, scale: 0.97 }}
              transition={{ duration: 0.35, ease: "easeOut" }}
              className="rounded-2xl border border-neutral-800 bg-neutral-950/80 backdrop-blur-xl p-8 shadow-2xl"
            >
              {/* chrome */}
              <div className="flex items-center justify-between mb-6">
                <div className="flex gap-2">
                  <span className="h-3 w-3 rounded-full bg-red-500/70" />
                  <span className="h-3 w-3 rounded-full bg-yellow-500/70" />
                  <span className="h-3 w-3 rounded-full bg-green-500/70" />
                </div>
                <span
                  className="text-xs tracking-widest"
                  style={{ color: accent }}
                >
                  {projectModes[mode].label.toUpperCase()} MODE
                </span>
              </div>

              <h3 className="text-xl font-semibold">
                {systemSnapshot[active].title}
              </h3>

              <p className="mt-6 text-neutral-400 leading-relaxed text-lg">
                {systemSnapshot[active].description}
              </p>

              {/* progress */}
              <div className="mt-10">
                <div className="h-1 bg-neutral-800 rounded overflow-hidden">
                  <div
                    className="h-full transition-all duration-500"
                    style={{
                      width: `${
                        ((active + 1) / systemSnapshot.length) * 100
                      }%`,
                      backgroundColor: accent,
                    }}
                  />
                </div>
                <div className="mt-3 text-xs text-neutral-500 tracking-wide">
                  STATE {active + 1} / {systemSnapshot.length}
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
