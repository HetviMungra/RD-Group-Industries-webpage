import React from "react";
import { motion } from "framer-motion";

export default function Footer() {
  return (
    <footer className="bg-[#0c0b10] text-white py-12 px-6 w-full">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 md:gap-30 text-center md:text-left items-center">
        
        {/* Left - Company & Projects */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          viewport={{ once: true }}
        >
          <h2 className="text-lg font-semibold mb-5 md:text-4xl border-b border-gray-600 py-3">
            Company &amp; Projects
          </h2>
          <ul className="space-y-3 text-gray-300 text-sm md:text-xl">
            <li>• Voltsec.io</li>
            <li>• Safewing</li>
            <li>• Versatile Studio</li>
            <li>• Project Rebirth</li>
            <li>• Coming Soon!</li>
            <li>• Coming Soon!</li>
          </ul>
        </motion.div>

        {/* Center - RD Logo */}
        <motion.div
          className="flex justify-center items-center"
          initial={{ scale: 0 }}
          whileInView={{ scale: 1 }}
          transition={{ duration: 1, type: "spring", stiffness: 120 }}
          viewport={{ once: true }}
        >
          <img className="md:w-75 w-50" src="RD-logo.png" alt="RD Logo" />
        </motion.div>

        {/* Right - Resources & Solutions */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut", delay: 0.2 }}
          viewport={{ once: true }}
        >
          <h2 className="text-lg font-semibold mb-5 md:text-4xl border-b border-gray-600 py-3">
            Resources &amp; Solutions
          </h2>
          <ul className="space-y-2 text-gray-300 text-sm md:text-xl">
            <li>• Our Founders</li>
            <li>• Wall Of Fame</li>
            <li>• Earn With Us</li>
            <li>• Webinar</li>
            <li>• Start Your Career With Us</li>
            <li>• Schedule Podcast</li>
          </ul>
        </motion.div>
      </div>

      {/* Bottom - Copyright */}
      <motion.div
        className="mt-10 border-t border-gray-700 pt-6 text-center text-gray-400 text-xs md:text-xl tracking-wide"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        transition={{ duration: 1, delay: 0.5 }}
        viewport={{ once: true }}
      >
        Copyright© The RD Group Of Industries | All Rights Reserved.
      </motion.div>
    </footer>
  );
}
