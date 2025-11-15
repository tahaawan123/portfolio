"use client";
import React from "react";
import { FaCogs, FaRocket, FaServer } from "react-icons/fa";
import { GiArtificialIntelligence, GiUpgrade, GiMagicSwirl } from "react-icons/gi";
import { FaWandMagicSparkles } from "react-icons/fa6";
import { SiGooglecloud } from "react-icons/si";

const services = [
  {
    title: "Next.js Development",
    description:
      "Building high-performance, SEO-friendly web applications with Next.js and modern frontend tools.",
    icon: <FaCogs className="text-4xl text-white" />,
    gradient: "linear-gradient(135deg, #6366F1 0%, #8B5CF6 100%)",
  },
  {
    title: "Tailwind CSS Styling",
    description:
      "Crafting responsive and visually stunning designs using Tailwind CSS for all screen sizes.",
    icon: <GiUpgrade className="text-4xl text-white" />,
    gradient: "linear-gradient(135deg, #10B981 0%, #34D399 100%)",
  },
  {
    title: "Python Backend & Streaming Apps",
    description:
      "Developing robust backend logic and real-time streaming applications using Python.",
    icon: <FaServer className="text-4xl text-white" />,
    gradient: "linear-gradient(135deg, #facc15 0%, #fcd34d 100%)",
  },
  {
    title: "Sanity CMS Integration",
    description:
      "Integrating dynamic content management with Sanity for easy and scalable updates.",
    icon: <GiMagicSwirl className="text-4xl text-white" />,
    gradient: "linear-gradient(135deg, #ec4899 0%, #f472b6 100%)",
  },
  {
    title: "Agentic AI Solutions",
    description:
      "Building intelligent AI agents using Chainlit, LangChain and other advanced AI frameworks.",
    icon: <GiArtificialIntelligence className="text-4xl text-white" />,
    gradient: "linear-gradient(135deg, #22c55e 0%, #4ade80 100%)",
  },
  {
    title: "Gemini CLI Development",
    description:
      "Creating AI-powered applications using Gemini CLI, multimodal prompts, and real-time AI automation.",
    icon: <SiGooglecloud className="text-4xl text-white" />,
    gradient: "linear-gradient(135deg, #06b6d4 0%, #67e8f9 100%)",
  },
  {
    title: "Advanced Prompt Engineering",
    description:
      "Designing optimized prompts for AI models to improve accuracy, reliability, and smart automation.",
    icon: <FaWandMagicSparkles className="text-4xl text-white" />,
    gradient: "linear-gradient(135deg, #d946ef 0%, #f0abfc 100%)",
  },
  {
    title: "Performance & SEO Optimization",
    description:
      "Boosting website speed, analytics, and visibility with advanced optimization techniques.",
    icon: <FaRocket className="text-4xl text-white" />,
    gradient: "linear-gradient(135deg, #8B5CF6 0%, #C084FC 100%)",
  },
];

const Services = () => {
  return (
    <section className="py-24 px-4 bg-gradient-to-br from-gray-900 via-black to-gray-800 text-white">
      <div className="text-center mb-16 max-w-7xl mx-auto">
        <p className="text-lg font-bold mb-2 text-red-400">PREMIUM SERVICES</p>
        <h1 className="text-4xl md:text-5xl font-bold mb-6">
          My{" "}
          <span className="bg-clip-text text-transparent bg-gradient-to-r from-purple-500 to-pink-500">
            Professional
          </span>{" "}
          Solutions
        </h1>
        <div className="w-24 h-1 mx-auto rounded-full bg-gradient-to-r from-purple-500 to-pink-500"></div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
        {services.map((service, index) => (
          <div
            key={index}
            className="relative group h-full p-8 rounded-2xl flex flex-col overflow-hidden bg-gray-900 shadow-lg transition-transform duration-200 hover:scale-105"
            style={{ boxShadow: "0 10px 30px rgba(0,0,0,0.3)" }}
          >
            <div
              className="absolute inset-0 rounded-2xl p-0.5 z-[-1]"
              style={{ background: service.gradient }}
            >
              <div className="w-full h-full rounded-2xl bg-gray-900"></div>
            </div>

            <div
              className="mb-6 w-16 h-16 rounded-full flex items-center justify-center"
              style={{ background: service.gradient }}
            >
              {service.icon}
            </div>

            <h2 className="text-2xl font-bold mb-4 text-white">{service.title}</h2>
            <p className="text-gray-300 mb-6 flex-grow">{service.description}</p>

            <div className="mt-auto">
              <div className="flex items-center text-sm font-medium text-transparent bg-clip-text bg-gradient-to-r from-purple-500 to-pink-500">
                <span>Learn more</span>
                <svg
                  className="ml-2 w-4 h-4 transition-transform group-hover:translate-x-1"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5l7 7-7 7"></path>
                </svg>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Services;
