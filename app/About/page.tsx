"use client";
import React, { useRef } from "react";
import { FaUser, FaCode, FaBrain, FaGraduationCap } from "react-icons/fa";
import { motion, useInView } from "framer-motion";

const About = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <div
      ref={ref}
      className="min-h-screen w-full bg-[#0b0f19] flex flex-col items-center py-24 px-4 sm:px-8 relative overflow-hidden"
    >
      {/* Background Glow */}
      <div className="absolute -top-40 left-1/2 -translate-x-1/2 w-[600px] h-[600px] bg-[#6418ff] blur-[180px] opacity-30"></div>
      <div className="absolute bottom-0 left-10 w-[400px] h-[400px] bg-[#00eaff] blur-[180px] opacity-20"></div>

      {/* Heading */}
      <h1 className="text-5xl md:text-6xl font-extrabold text-center text-white mb-16">
        <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#00eaff] to-[#6418ff]">
          About Me
        </span>
      </h1>

      {/* Cards Section */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10 max-w-6xl w-full">
        {/* Introduction */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.1, ease: "easeOut" }}
          className="group bg-[#131b2e]/80 backdrop-blur-xl border border-white/10 rounded-2xl p-8 shadow-xl hover:shadow-[0_0_30px_#00eaff55] transition-all duration-500"
        >
          <div className="flex items-center gap-4 mb-4">
            <div className="p-4 bg-gradient-to-br from-[#00eaff] to-[#6418ff] rounded-full">
              <FaUser className="text-white text-2xl" />
            </div>
            <h2 className="text-xl font-bold text-white">Introduction</h2>
          </div>
          <p className="text-gray-300 leading-relaxed">
            I am <strong>Muhammad Taha</strong>, a passionate <strong>Full Stack Developer</strong> and <strong>AI enthusiast</strong>. I specialize in building dynamic web applications, integrating **Sanity CMS**, creating **Python-based apps** with **Streamlit**, and developing **AI-powered agents and chatbots** using **Agentic AI** and **Chainlit**.
          </p>
        </motion.div>

        {/* Skills */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.1, ease: "easeOut" }}
          className="group bg-[#131b2e]/80 backdrop-blur-xl border border-white/10 rounded-2xl p-8 shadow-xl hover:shadow-[0_0_30px_#00eaff55] transition-all duration-500"
        >
          <div className="flex items-center gap-4 mb-4">
            <div className="p-4 bg-gradient-to-br from-[#00eaff] to-[#6418ff] rounded-full">
              <FaCode className="text-white text-2xl" />
            </div>
            <h2 className="text-xl font-bold text-white">Skills</h2>
          </div>
          <ul className="text-gray-300 list-disc list-inside space-y-2">
            <li>Frontend: HTML, CSS, Tailwind CSS, JavaScript, TypeScript, Next.js, ShadCN</li>
            <li>Backend & APIs: Sanity CMS, Custom APIs, Node.js</li>
            <li>Python Development: Streamlit apps, automation, data-driven solutions</li>
            <li>AI & Agents: Agentic AI, Chainlit chatbots, autonomous AI agents</li>
            <li>Full Stack Integration: Combining frontend + backend for seamless apps</li>
          </ul>
        </motion.div>

        {/* AI & Goals */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.1, ease: "easeOut" }}
          className="group bg-[#131b2e]/80 backdrop-blur-xl border border-white/10 rounded-2xl p-8 shadow-xl hover:shadow-[0_0_30px_#00eaff55] transition-all duration-500"
        >
          <div className="flex items-center gap-4 mb-4">
            <div className="p-4 bg-gradient-to-br from-[#00eaff] to-[#6418ff] rounded-full">
              <FaBrain className="text-white text-2xl" />
            </div>
            <h2 className="text-xl font-bold text-white">AI & Goals</h2>
          </div>
          <p className="text-gray-300 leading-relaxed">
            My goal is to advance in the field of **Artificial Intelligence**, focusing on developing highly capable **autonomous agents**, intelligent systems, and AI-driven solutions. I am continuously learning and exploring new technologies to create **innovative AI applications** that combine intelligence with usability. I aim to become a leading developer in **AI-powered web solutions and autonomous agents**.
          </p>
        </motion.div>

        {/* Education */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 1, ease: "easeOut" }}
          className="group bg-[#131b2e]/80 backdrop-blur-xl border border-white/10 rounded-2xl p-8 shadow-xl hover:shadow-[0_0_30px_#00eaff55] transition-all duration-500 col-span-full"
        >
          <div className="flex items-center gap-4 mb-4">
            <div className="p-4 bg-gradient-to-br from-[#00eaff] to-[#6418ff] rounded-full">
              <FaGraduationCap className="text-white text-2xl" />
            </div>
            <h2 className="text-xl font-bold text-white">Education & Learning</h2>
          </div>
          <p className="text-gray-300 leading-relaxed">
            I have completed my <strong>BSc in 2024 from Khairpur University</strong>. Currently, I am expanding my expertise in **Artificial Intelligence** by learning advanced concepts in **Agentic AI**, AI-driven agents, and modern AI integration in web applications.
          </p>
        </motion.div>
      </div>
    </div>
  );
};

export default About;
