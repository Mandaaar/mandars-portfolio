import { projects } from "../data/projects";

export default function Projects() {
  return (
    <section id="projects" className="py-20">
      <h2 className="text-2xl font-semibold mb-10">Projects</h2>

      <div className="space-y-12">
        {projects.map((project) => (
          <div
            key={project.title}
            className="border border-neutral-800 rounded-lg p-6"
          >
            <h3 className="text-xl font-medium">{project.title}</h3>

            <p className="mt-3 text-neutral-400 max-w-3xl">
              {project.description}
            </p>

            <ul className="mt-4 space-y-2 text-neutral-400 list-disc list-inside">
              {project.highlights.map((point) => (
                <li key={point}>{point}</li>
              ))}
            </ul>

            <div className="mt-4 flex flex-wrap gap-2">
              {project.tech.map((tech) => (
                <span
                  key={tech}
                  className="text-xs px-2 py-1 border border-neutral-700 rounded"
                >
                  {tech}
                </span>
              ))}
            </div>

            <div className="mt-5 flex gap-4 text-sm">
              <a
                href={project.github}
                target="_blank"
                className="text-neutral-300 hover:text-white"
              >
                GitHub →
              </a>

              {project.live && (
                <a
                  href={project.live}
                  target="_blank"
                  className="text-neutral-300 hover:text-white"
                >
                  Live Demo →
                </a>
              )}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
