import Navbar from "../components/Navbar";
import Hero from "../components/Hero";
import About from "../components/About";
import SystemSnapshot from "../components/SystemSnapshot";
import Experience from "../components/Experience";
import Projects from "../components/Projects";
import Footer from "../components/Footer";
import Divider from "../components/Divider";

export default function Home() {
  return (
    <>
      <Navbar />
      <main className="max-w-6xl mx-auto px-6">
        <Hero />

        <Divider />
        <About />

        <Divider />
        <SystemSnapshot />

        <Divider />
        <Experience />

        <Divider />
        <Projects />
      </main>
      <Footer />
    </>
  );
}
