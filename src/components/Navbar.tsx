export default function Navbar() {
  return (
    <nav className="sticky top-0 z-50 border-b border-neutral-800 bg-neutral-950/80 backdrop-blur">
      <div className="max-w-6xl mx-auto px-6 h-14 flex items-center justify-between">
        <span className="font-medium tracking-tight">
          Mandar Thengrey
        </span>

        <div className="flex items-center gap-6 text-sm text-neutral-300">
          <a href="#projects" className="hover:text-white">
            Projects
          </a>
          <a href="#experience" className="hover:text-white">
            Experience
          </a>
          <a
            href="/resume.pdf"
            target="_blank"
            className="hover:text-white"
          >
            Resume
          </a>
          <a
            href="https://www.linkedin.com/in/mandar-thengrey/"
            target="_blank"
            className="hover:text-white"
          >
            LinkedIn ↗
          </a>
        </div>
      </div>
    </nav>
  );
}
