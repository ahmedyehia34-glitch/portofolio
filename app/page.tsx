import Navbar from "./components/Navbar";
import HeroTyping from "./components/HeroTyping";
import Projects from "./components/Projects";
import About from "./components/About";
import Contact from "./components/Contact";

export default function Home() {
  return (
    <>
      {/* NAVBAR */}
      <Navbar />

      <main className="bg-black text-white min-h-screen pt-20 scroll-smooth">

        {/* HERO SECTION */}
        <section
          id="home"
          className="relative flex items-center justify-center min-h-screen overflow-hidden"
        >
          {/* Background Glow */}
          <div className="absolute w-[500px] h-[500px] bg-purple-600 opacity-20 blur-3xl rounded-full top-[-120px] left-[-120px]" />
          <div className="absolute w-[400px] h-[400px] bg-blue-500 opacity-20 blur-3xl rounded-full bottom-[-120px] right-[-120px]" />

          {/* Content */}
          <div className="text-center space-y-6 z-10 px-4">

            {/* Typing Name */}
            <div className="bg-gradient-to-r from-purple-400 to-blue-500 text-transparent bg-clip-text">
              <HeroTyping />
            </div>

            {/* Subtitle */}
            <p className="text-gray-400 text-lg md:text-xl">
              I build modern and fast websites
            </p>

            {/* CTA Button */}
            <button className="px-8 py-3 bg-gradient-to-r from-purple-500 to-blue-500 hover:opacity-80 transition rounded-full shadow-xl text-lg">
              Contact Me
            </button>

          </div>
        </section>

        {/* PROJECTS */}
        <section id="projects" className="py-24">
          <Projects />
        </section>

        {/* ABOUT */}
        <section id="about" className="py-24">
          <About />
        </section>

        {/* CONTACT */}
        <section id="contact" className="py-24">
          <Contact />
        </section>

        {/* FOOTER */}
        <footer className="text-center py-10 border-t border-white/10 text-gray-500">
          © {new Date().getFullYear()} Ahmed Yehia. All rights reserved.
        </footer>

      </main>
    </>
  );
}