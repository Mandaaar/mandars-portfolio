import { ReactNode } from "react";

export default function Module({ children }: { children: ReactNode }) {
  return (
    <section className="relative my-32">
      <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-white/5 to-transparent blur-xl" />
      <div className="relative rounded-2xl border border-neutral-800 bg-neutral-950/70 backdrop-blur-xl p-10 shadow-2xl">
        {children}
      </div>
    </section>
  );
}
