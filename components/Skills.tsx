"use client";
import React from 'react';
import { 
  FaHtml5, FaCss3Alt, FaJsSquare,  FaNodeJs, FaPython 
} from 'react-icons/fa';
import { 
  SiNextdotjs, SiTailwindcss, SiTypescript, SiSanity, SiShadcnui, SiStreamlit 
} from 'react-icons/si';

const Skills = () => {
  const skills = [
    { icon: <FaHtml5 />, name: "HTML5", color: "text-orange-500" },
    { icon: <FaCss3Alt />, name: "CSS3", color: "text-blue-500" },
    { icon: <FaJsSquare />, name: "JavaScript", color: "text-yellow-500" },
    { icon: <SiNextdotjs />, name: "Next.js", color: "text-white" },
    { icon: <SiTailwindcss />, name: "Tailwind CSS", color: "text-teal-400" },
    { icon: <SiTypescript />, name: "TypeScript", color: "text-blue-600" },
    { icon: <FaNodeJs />, name: "Node.js", color: "text-green-500" },
    { icon: <FaPython />, name: "Python", color: "text-yellow-400" },
    { icon: <SiSanity />, name: "Sanity CMS", color: "text-red-500" },
    { icon: <SiShadcnui />, name: "ShadCN UI", color: "text-purple-500" },
    { icon: <SiStreamlit />, name: "Streamlit", color: "text-green-400" },
  ];

  return (
    <div className="bg-gradient-to-r from-gray-800 via-gray-900 to-black text-white py-24 px-6">
      <h1 className="text-4xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-indigo-500 to-pink-500 text-center mb-12">
        My Skills
      </h1>

      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-8 text-center">
        {skills.map((skill, idx) => (
          <div 
            key={idx} 
            className="flex flex-col items-center p-6 bg-gray-900 rounded-xl shadow-lg group hover:shadow-2xl transition-all duration-300"
          >
            <div className={`text-6xl ${skill.color} group-hover:scale-110 transition-transform mb-4`}>
              {skill.icon}
            </div>
            <p className="text-lg font-semibold">{skill.name}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Skills;
