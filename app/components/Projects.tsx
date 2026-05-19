"use client";

import { motion } from "framer-motion";

export default function Projects() {
  const projects = [
    {
      title: "DND E-Commerce Design",
      type: "E-commerce",
      link: "https://my-app-nine-nu-23.vercel.app/",
      image: "/projects/ecommerce.jpg",
    },
    {
      title: "Bayan Dental Clinic",
      type: "Landing Page",
      link: "https://my-portfolio-fq9wwifmp-ahmedyehia34-4517s-projects.vercel.app/",
      image: "/projects/dental.jpg",
    },
    {
      title: "Abou El Dahab",
      type: "Landing Page",
      link: "https://abou-eldahab2.netlify.app",
      image: "/projects/landing.jpg",
    },
  ];

  return (
    <section className="w-full py-24 px-6 bg-black">
      
      {/* Title */}
      <h2 className="text-3xl md:text-5xl font-bold text-center mb-16">
        My Projects
      </h2>

      {/* Grid */}
      <div className="max-w-6xl mx-auto grid md:grid-cols-3 gap-10">

        {projects.map((project, index) => (
          
          <motion.a
            key={index}
            href={project.link}
            target="_blank"
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: index * 0.1 }}
            viewport={{ once: true }}
            className="group relative h-[280px] rounded-2xl overflow-hidden border border-white/10"
          >

            {/* Background Image */}
            <div
              className="absolute inset-0 bg-cover bg-center scale-100 group-hover:scale-110 transition duration-700"
              style={{
                backgroundImage: `url(${project.image})`,
                filter: "brightness(1.15) contrast(1.25) saturate(1.4)",
              }}
            />

            {/* Soft Gradient Overlay */}
            <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />

            {/* Glow on Hover */}
            <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition bg-gradient-to-r from-purple-500/10 to-blue-500/10" />

            {/* Content */}
            <div className="relative z-10 p-6 h-full flex flex-col justify-end">

              {/* Type Badge */}
              <span className="text-xs px-3 py-1 w-fit rounded-full bg-white/10 text-gray-200 backdrop-blur">
                {project.type}
              </span>

              {/* Title */}
              <h3 className="text-xl font-semibold mt-2">
                {project.title}
              </h3>

              {/* Hover Hint */}
              <p className="text-sm text-gray-300 mt-2 opacity-0 group-hover:opacity-100 transition">
                Click to view project →
              </p>

            </div>

          </motion.a>

        ))}

      </div>
    </section>
  );
}