"use client";
import React from "react";
import Image from "next/image";
import Link from "next/link";
import { FaExternalLinkAlt } from "react-icons/fa";
import { motion } from "framer-motion";

const projects = [
  {
    title: "Gym Website",
    imageSrc: "/gympic.png",
    projectLink: "https://gym-website-flax-three.vercel.app/",
    gradient: "from-indigo-500 to-purple-600",
  },
  {
    title: "Pakistan Travel Places",
    imageSrc: "/pakistanTravel.png",
    projectLink: "https://pakistan-travel-places.vercel.app/",
    gradient: "from-emerald-500 to-cyan-600",
  },
  {
    title: "Ecommerce Shopping Store",
    imageSrc: "/EcommerceStore.png",
    projectLink: "https://dynamic-ecommerce-seven.vercel.app/",
    gradient: "from-amber-500 to-orange-600",
  },
  {
    title: "Comforty Furniture Store",
    imageSrc: "/furniture.png",
    projectLink: "https://taha-api-integration-and-data-migration.vercel.app/",
    gradient: "from-rose-500 to-pink-600",
  },
  {
    title: "Fast Food Website",
    imageSrc: "/FastFoodWeb.png",
    projectLink: "https://second-hackathon-liard.vercel.app/",
    gradient: "from-lime-500 to-green-600",
  },
  {
    title: "Dynamic Resume Builder",
    imageSrc: "/resume.png",
    projectLink: "https://hackathon-milestone.vercel.app/",
    gradient: "from-violet-500 to-blue-600",
  },
  {
    title: "BMI Calculator",
    imageSrc: "/bmi-cal.png",
    projectLink: "https://assignment04-q32jqj78fkk8cfd8dsxpat.streamlit.app/",
    gradient: "from-sky-500 to-teal-600",
  },
  {
    title: "Unit Converter",
    imageSrc: "/unit-con.png",
    projectLink: "https://unit-convertor-gk9yntb2brnc75ahmon92v.streamlit.app/",
    gradient: "from-fuchsia-500 to-purple-600",
  },
  {
    title: "Data Sweeper",
    imageSrc: "/dataapp.png",
    projectLink: "https://file-cleaner-app-app-eeumlsknmcqjk2sbes2bn4.streamlit.app/",
    gradient: "from-amber-500 to-red-600",
  },
  {
    title: "Secure Data App",
    imageSrc: "/securedata.png",
    projectLink: "https://securedataencryption-bx35srpo3kyb6rpvis2vx4.streamlit.app/",
    gradient: "from-amber-500 to-red-600",
  },
  {
    title: "Personal Library",
    imageSrc: "/library.png",
    projectLink:
      "https://personallibrarymanager-niufgytsppmw8a4bjx9qpy.streamlit.app/",
    gradient: "from-amber-500 to-red-600",
  },
  {
    title: "Password Generator",
    imageSrc: "/password-genr.png",
    projectLink:
      "https://passwordgenerate-cwzi2sbwpftrvqudlfjhxf.streamlit.app/",
    gradient: "from-amber-500 to-red-600",
  },
];

const Projects = () => {
  return (
    <div className="min-h-screen relative bg-[#0b0f19] py-24 px-6 sm:px-10 overflow-hidden">
      
      {/* Background Glow */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[700px] h-[700px] bg-[#6418ff] blur-[200px] opacity-25"></div>
      <div className="absolute bottom-0 right-10 w-[500px] h-[500px] bg-[#00eaff] blur-[180px] opacity-20"></div>

      {/* Page Heading */}
      <motion.h1
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.2 }}
        className="text-5xl md:text-6xl font-extrabold text-center text-white mb-20"
      >
        <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#00eaff] to-[#6418ff]">
          Projects
        </span>
      </motion.h1>

      {/* Projects Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-12 max-w-7xl mx-auto">
        {projects.map((project, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.2, delay: index * 0.08 }}
            viewport={{ once: true }}
            className="group relative rounded-3xl overflow-hidden bg-[#111726]/80 border border-white/10 shadow-xl backdrop-blur-xl"
          >
            <Link href={project.projectLink} target="_blank">
              <div className="relative w-full aspect-video overflow-hidden">
                <Image
                  src={project.imageSrc}
                  alt={project.title}
                  fill
                  className="object-cover duration-700 group-hover:scale-110"
                />

                {/* Reflection Glass Overlay */}
                <div className="absolute inset-0 bg-gradient-to-b from-transparent to-black/60 group-hover:opacity-90 opacity-60 transition duration-500"></div>

                {/* Hover Gradient */}
                <div
                  className={`absolute inset-0 bg-gradient-to-r ${project.gradient} opacity-0 group-hover:opacity-20 transition duration-500`}
                ></div>
              </div>

              {/* Content */}
              <div className="p-6">
                <h3 className="text-xl font-bold text-white mb-3 group-hover:text-[#00eaff] transition">
                  {project.title}
                </h3>

                <button className="w-full py-3 rounded-xl text-white font-semibold bg-gradient-to-r from-[#00eaff] to-[#6418ff] flex items-center justify-center gap-2 transition-all duration-300 hover:shadow-[0_0_25px_#00eaff50] hover:gap-3">
                  View Project <FaExternalLinkAlt />
                </button>
              </div>

              {/* Glow Border */}
              <div className="absolute inset-0 rounded-3xl border border-transparent group-hover:border-[#00eaff] transition-all duration-500 pointer-events-none"></div>

              {/* Outer Glow */}
              <div className="absolute inset-0 rounded-3xl bg-gradient-to-r from-[#00eaff] to-[#6418ff] opacity-0 group-hover:opacity-10 blur-2xl transition-all duration-500"></div>
            </Link>
          </motion.div>
        ))}
      </div>
    </div>
  );
};

export default Projects;
