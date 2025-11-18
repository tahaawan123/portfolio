"use client";
import React from "react";
import Image from "next/image";
import Link from "next/link";
import {
  FaGithub,
  FaLinkedin,
  FaFileDownload,
  FaPython,
  FaReact,
} from "react-icons/fa";
import { SiNextdotjs, SiOpenai } from "react-icons/si";

const Hero = () => {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-gradient-to-br from-gray-900 via-black to-gray-900 text-white">
      
      {/* Background Effects */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-16 left-10 w-72 h-72 bg-red-500 rounded-full blur-3xl opacity-20"></div>
        <div className="absolute bottom-16 right-10 w-96 h-96 bg-purple-600 rounded-full blur-3xl opacity-20"></div>
        <div className="absolute top-1/3 right-1/4 w-48 h-48 bg-blue-500 rounded-full blur-3xl opacity-20"></div>
      </div>

      <div className="relative z-10 container mx-auto px-6 py-16 flex flex-col md:flex-row items-center justify-between gap-10">
        
        {/* Left Section */}
        <div className="max-w-2xl text-center md:text-left">
          <p className="text-lg md:text-xl font-mono text-red-400 mb-2">👋 Hello, I’m</p>
          <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold mb-4 bg-clip-text text-transparent bg-gradient-to-r from-red-400 via-purple-500 to-pink-500">
            Muhammad Taha
          </h1>
          <h2 className="text-xl md:text-2xl font-semibold text-gray-300 mb-6">
            Full Stack & AI Developer
          </h2>

          <p className="text-gray-400 text-lg md:text-xl mb-8 leading-relaxed">
            I specialize in building intuitive and responsive web applications using modern technologies.  
            Skilled in <span className="text-red-400">Next.js</span>, <span className="text-purple-400">React</span>, <span className="text-pink-400">Python</span>, and <span className="text-green-400">Agentic AI</span>,  
            I aim to deliver seamless user experiences with clean design and smart functionality.
          </p>

          {/* Buttons */}
          <div className="flex flex-wrap justify-center md:justify-start gap-4 mb-6">
            <Link
              href="/Cv/Taha-Resume.pdf"
              target="_blank"
              className="flex items-center gap-2 bg-gradient-to-r from-red-500 to-purple-600 text-white py-3 px-6 rounded-full font-medium shadow-lg hover:scale-105 transition-transform"
            >
              <FaFileDownload className="text-xl" /> Download CV
            </Link>

            <Link
              href="https://github.com/tahaawan123"
              target="_blank"
              className="flex items-center gap-2 bg-gray-800 hover:bg-gray-700 text-white py-3 px-6 rounded-full font-medium shadow-lg"
            >
              <FaGithub className="text-xl" /> GitHub
            </Link>

            <Link
              href="https://www.linkedin.com/in/muhammad-taha-4735912b6/"
              target="_blank"
              className="flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white py-3 px-6 rounded-full font-medium shadow-lg"
            >
              <FaLinkedin className="text-xl" /> LinkedIn
            </Link>
          </div>

          {/* Icons */}
          <div className="flex justify-center md:justify-start gap-5 text-4xl text-gray-400 mb-8">
            <SiNextdotjs className="hover:text-white transition-colors" title="Next.js" />
            <FaReact className="hover:text-sky-400 transition-colors" title="React" />
            <FaPython className="hover:text-yellow-400 transition-colors" title="Python" />
            <SiOpenai className="hover:text-green-400 transition-colors" title="Agentic AI" />
          </div>

          {/* Stats */}
          <div className="flex flex-wrap justify-center md:justify-start gap-10">
            <div className="text-center">
              <div className="text-3xl md:text-4xl font-bold text-red-500">15+</div>
              <div className="text-gray-400 text-sm md:text-base">Projects Completed</div>
            </div>

            <div className="text-center">
              <div className="text-3xl md:text-4xl font-bold text-purple-500">3+</div>
              <div className="text-gray-400 text-sm md:text-base">Years of Learning</div>
            </div>

            <div className="text-center">
              <div className="text-3xl md:text-4xl font-bold text-pink-500">100%</div>
              <div className="text-gray-400 text-sm md:text-base">Client Satisfaction</div>
            </div>
          </div>
        </div>

        {/* Right Section Image */}
        <div className="relative">
          <div className="relative w-64 h-64 md:w-80 md:h-80 rounded-full overflow-hidden border-4 border-transparent bg-gradient-to-r from-red-500 via-purple-500 to-pink-500 p-1 shadow-2xl">
            <div className="relative w-full h-full rounded-full overflow-hidden">
              <Image
                src="/img.jpg"
                alt="Muhammad Taha - Full Stack Developer"
                fill
                className="object-cover transition-all duration-500 hover:scale-105"
              />
            </div>
          </div>
        </div>

      </div>
    </section>
  );
};

export default Hero;
