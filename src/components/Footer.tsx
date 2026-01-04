export default function Footer() {
  return (
    <footer className="border-t border-neutral-800 mt-24">
      <div className="max-w-5xl mx-auto px-6 py-10 flex flex-col sm:flex-row justify-between gap-4 text-sm text-neutral-400">
        <span>© {new Date().getFullYear()} Mandar Thengrey</span>

        <div className="flex gap-6">
          <a
            href="mailto:mandarsjournal@gmail.com"
            className="hover:text-white"
          >
            Email
          </a>
          <a
            href="https://github.com/Mandaaar"
            target="_blank"
            className="hover:text-white"
          >
            GitHub
          </a>
          <a
            href="https://www.linkedin.com/in/mandar-thengrey"
            target="_blank"
            className="hover:text-white"
          >
            LinkedIn
          </a>
        </div>
      </div>
    </footer>
  );
}
