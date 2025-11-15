"use client";
import React from "react";
import { HiOutlineMail } from "react-icons/hi";
import { FiPhoneCall } from "react-icons/fi";
import { IoLocationOutline } from "react-icons/io5";
import Link from "next/link";
import { motion } from "framer-motion";

const Contact = () => {
  return (
    <div className="min-h-screen w-full bg-[#0b0f19] flex flex-col items-center py-20 px-4 relative overflow-hidden">
      {/* Background Glow */}
      <div className="absolute -top-40 left-1/2 -translate-x-1/2 w-[600px] h-[600px] bg-[#6418ff] blur-[180px] opacity-30"></div>
      <div className="absolute bottom-0 left-10 w-[400px] h-[400px] bg-[#00eaff] blur-[180px] opacity-20"></div>

      {/* Heading */}
      <motion.h1
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.1, ease: "easeOut" }}
        className="text-5xl font-extrabold text-white tracking-wide text-center mb-16"
      >
        Let’s <span className="text-[#00eaff]">Connect</span>
      </motion.h1>

      {/* Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-10 w-full max-w-5xl">
        {/* Email */}
        <Link href="mailto:tahaawan598@gmail.com">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.1, ease: "easeOut" }}
            whileHover={{ scale: 1.05, rotate: 1 }}
            className="group bg-[#131b2e]/80 backdrop-blur-xl border border-white/10 hover:border-[#00eaff]/40 transition-all duration-300 p-8 rounded-2xl shadow-xl hover:shadow-[0_0_25px_#00eaff55] flex flex-col items-center gap-4"
          >
            <div className="p-4 bg-gradient-to-br from-[#00eaff] to-[#007bff] rounded-full group-hover:scale-110 transition-all duration-300">
              <HiOutlineMail className="text-4xl text-white" />
            </div>
            <h3 className="text-xl font-semibold text-white">Email</h3>
            <p className="text-gray-300 text-sm">tahaawan598@gmail.com</p>
          </motion.div>
        </Link>

        {/* Phone */}
        <Link href="tel:03082520161">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.1, ease: "easeOut", delay: 0.1 }}
            whileHover={{ scale: 1.05, rotate: 1 }}
            className="group bg-[#131b2e]/80 backdrop-blur-xl border border-white/10 hover:border-[#00eaff]/40 transition-all duration-300 p-8 rounded-2xl shadow-xl hover:shadow-[0_0_25px_#00eaff55] flex flex-col items-center gap-4"
          >
            <div className="p-4 bg-gradient-to-br from-[#00eaff] to-[#007bff] rounded-full group-hover:scale-110 transition-all duration-300">
              <FiPhoneCall className="text-4xl text-white" />
            </div>
            <h3 className="text-xl font-semibold text-white">Phone</h3>
            <p className="text-gray-300 text-sm">0308 2520161</p>
          </motion.div>
        </Link>

        {/* Location */}
        <Link
          href="https://www.google.com/maps/search/?api=1&query=Karachi"
          target="_blank"
        >
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.1, ease: "easeOut", delay: 0.2 }}
            whileHover={{ scale: 1.05, rotate: 1 }}
            className="group bg-[#131b2e]/80 backdrop-blur-xl border border-white/10 hover:border-[#00eaff]/40 transition-all duration-300 p-8 rounded-2xl shadow-xl hover:shadow-[0_0_25px_#00eaff55] flex flex-col items-center gap-4"
          >
            <div className="p-4 bg-gradient-to-br from-[#00eaff] to-[#007bff] rounded-full group-hover:scale-110 transition-all duration-300">
              <IoLocationOutline className="text-4xl text-white" />
            </div>
            <h3 className="text-xl font-semibold text-white">Location</h3>
            <p className="text-gray-300 text-sm">Karachi, Pakistan</p>
          </motion.div>
        </Link>
      </div>

      {/* Contact Form */}
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.2, ease: "easeOut" }}
        className="w-full max-w-xl mt-20 bg-[#0f1629]/70 backdrop-blur-xl border border-white/10 p-10 rounded-2xl shadow-2xl hover:shadow-[0_0_35px_#00eaff44] transition-all duration-500"
      >
        <h2 className="text-3xl font-bold text-white mb-8 text-center">
          Send Me a <span className="text-[#00eaff]">Message</span>
        </h2>

        <div className="flex flex-col gap-6">
          <input
            type="text"
            placeholder="Your Name"
            className="h-14 px-5 bg-white/5 border border-white/10 rounded-xl text-white placeholder-gray-400 focus:border-[#00eaff] outline-none transition-all duration-300"
          />

          <input
            type="email"
            placeholder="Your Email"
            className="h-14 px-5 bg-white/5 border border-white/10 rounded-xl text-white placeholder-gray-400 focus:border-[#00eaff] outline-none transition-all duration-300"
          />

          <textarea
            placeholder="Your Message"
            className="min-h-[130px] p-5 bg-white/5 border border-white/10 rounded-xl text-white placeholder-gray-400 focus:border-[#00eaff] outline-none transition-all duration-300 resize-none"
          ></textarea>

          <motion.button
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.97 }}
            className="w-full h-14 bg-gradient-to-r from-[#00eaff] to-[#008cff] text-black font-extrabold rounded-xl shadow-lg hover:shadow-[0_0_25px_#00eaff] transition-all duration-300"
          >
            Send Message
          </motion.button>
        </div>
      </motion.div>
    </div>
  );
};

export default Contact;
