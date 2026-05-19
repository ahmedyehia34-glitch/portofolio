"use client";

import { useEffect, useRef } from "react";
import Typed from "typed.js";
import { motion } from "framer-motion";

export default function HeroTyping() {
  const el = useRef(null);

  useEffect(() => {
    const typed = new Typed(el.current!, {
      strings: ["Ahmed Yehia", "I am Frontend Developer"],
      typeSpeed: 80,
      backSpeed: 50,
      backDelay: 1500,
      loop: true,
    });

    return () => typed.destroy();
  }, []);

  return (
    <motion.h1
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8 }}
      className="text-4xl md:text-6xl font-bold"
    >
      <span ref={el} />
    </motion.h1>
  );
}