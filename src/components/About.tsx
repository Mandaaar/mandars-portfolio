import Image from "next/image";

export default function About() {
  return (
    <section className="py-6">
      <h2 className="text-2xl font-semibold mb-12">About</h2>

      <div className="grid md:grid-cols-[180px_1fr] gap-10 items-start">
        {/* Photo */}
        <div className="relative">
          <div className="relative h-40 w-40 rounded-2xl overflow-hidden border border-neutral-800">
            <Image
              src="/mandar.jpg"
              alt="Mandar Thengrey"
              fill
              className="object-cover"
              priority
            />
          </div>
        </div>

        {/* Text */}
        <div className="text-neutral-400 leading-relaxed max-w-3xl">
          <p>
            I’m a software engineer with a strong focus on frontend development,
            complemented by solid backend and cloud experience. I enjoy building
            interfaces that remain predictable and correct under changing data,
            while ensuring the systems behind them are reliable and well-structured.
          </p>

          <p className="mt-5">
            My work spans real-time dashboards, state-heavy React applications,
            API integrations, and backend systems that power data-driven products.
            I care deeply about clarity, correctness, and building software users
            can trust.
          </p>

          {/* Hobbies */}
          <p className="mt-6 text-sm text-neutral-500">
            Outside of work, I enjoy staying active through cricket and fitness,
            exploring new places through travel and photography, and unwinding
            with music, podcasts, and the occasional late-night system deep dive.
          </p>

          {/* Philosophy anchor */}
          <p className="mt-6 text-sm text-neutral-500 italic">
            Clarity is my favorite feature.
          </p>
        </div>
      </div>
    </section>
  );
}
