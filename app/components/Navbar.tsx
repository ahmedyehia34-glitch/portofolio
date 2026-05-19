 "use client";

 import { useState } from "react"; 

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <nav className="w-full fixed top-0 left-0 z-50 bg-black/40 backdrop-blur-md ">
      
      <div className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between">
        
        {/* Logo */}
        <h1 className="text-xl font-bold bg-gradient-to-r from-purple-400 to-blue-500 text-transparent bg-clip-text">
          Ahmed Yehia
        </h1>

        {/* Desktop Links */}
        <ul className="hidden md:flex gap-10 text-gray-300">
          <li><a href="#home" className="hover:text-white">Home</a></li>
          <li><a href="#projects" className="hover:text-white">Projects</a></li>
          <li><a href="#about" className="hover:text-white">About</a></li>
          <li><a href="#contact" className="hover:text-white">Contact</a></li>
        </ul>

        {/* Button */}
        <button className="hidden md:block px-5 py-2 bg-gradient-to-r from-purple-500 to-blue-500 rounded-full hover:opacity-80 transition">
          Hire Me
        </button>

        {/* Mobile Button */}
        <button
          onClick={() => setOpen(!open)}
          className="md:hidden text-white text-2xl"
        >
          ☰
        </button>

      </div>

      {/* Mobile Menu */}
      {open && (
        <div className="md:hidden px-6 pb-4 flex flex-col gap-4 text-gray-300">
          <a href="#home" onClick={() => setOpen(false)}>Home</a>
          <a href="#projects" onClick={() => setOpen(false)}>Projects</a>
          <a href="#about" onClick={() => setOpen(false)}>About</a>
          <a href="#contact" onClick={() => setOpen(false)}>Contact</a>

          <button className="mt-2 px-5 py-2 bg-gradient-to-r from-purple-500 to-blue-500 rounded-full">
            Hire Me
          </button>
        </div>
      )}

    </nav>
  );
}