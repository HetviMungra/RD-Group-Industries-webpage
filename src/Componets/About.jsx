import React from "react";
import { motion } from "framer-motion";


export default function About() {

  return (
    <div className="bg-[#0c0b10] text-white min-h-screen flex flex-col justify-center items-center px-6 py-16">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12 lg:gap-20 max-w-7xl w-full items-center">
        
        {/* About Us */}
        <motion.div
          className="text-center md:text-left"
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          viewport={{ once: true }}
        >
          <h2 className="text-3xl md:text-4xl tracking-wide mb-4 border-b border-gray-600 inline-block pb-2">
            About Us
          </h2>
          <p className="text-gray-300 leading-relaxed text-sm md:text-base lg:text-lg pt-6 max-w-75 mx-auto md:mx-0">
            Lorem Ipsum is simply dummy text of the printing and typesetting industry. 
            Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, 
            when an unknown printer took a galley of type and scrambled it to make a type specimen book. 
            It has survived not only five centuries, but also the leap into electronic typesetting, 
            remaining essentially unchanged. It was popularised in the 1960s with the release of 
            Letraset sheets containing Lorem Ipsum passages, and more recently with desktop 
            publishing software like Aldus PageMaker including versions of Lorem Ipsum.
          </p>
        </motion.div>

        {/* Center Card */}
        <motion.div
          className="flex flex-col justify-center items-center relative"
          initial={{ opacity: 0, scale: 0.8 }}
          whileInView={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.9, ease: "easeOut" }}
          viewport={{ once: true }}
        >
          <div
            className="relative bg-gradient-to-br from-violet-800 via-black to-black 
              clip-path-[polygon(0_0,100%_0,99%_100%,75%_100%,64%_85%,49%_85%,35%_85%,25%_100%,0_100%)]  
              rounded-xl border-2 border-violet-800 shadow-violet-800 shadow-2xl 
              flex items-center justify-center 
              w-64 h-64 sm:w-72 sm:h-72 md:w-80 md:h-100 lg:w-[26rem] lg:h-[36rem]"
          >
            <img
              className="w-32 sm:w-40 md:w-56 object-contain"
              src="/RD-logo.png"
              alt="RD Logo"
            />

            <div className="absolute -bottom-10 sm:-bottom-12">
              <button
                className="px-6 py-2 sm:px-8 sm:py-3 md:px-10 md:py-4 
                  bg-gradient-to-r from-violet-950 to-black border border-violet-950 
                  text-white rounded-md shadow-lg hover:scale-105 transition"
              >
                Get Started
              </button>
            </div>
          </div>
        </motion.div>

        {/* Our Vision */}
        <motion.div
          className="text-center md:text-left lg:mx-10"
          initial={{ opacity: 0, x: 50 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, ease: "easeOut", delay: 0.2 }}
          viewport={{ once: true }}
        >
          <h2 className="text-3xl md:text-4xl tracking-wide mb-4 border-b border-gray-600 inline-block pb-2">
            Our Vision
          </h2>
          <p className="text-gray-300 leading-relaxed text-sm md:text-base lg:text-lg pt-6 max-w-md mx-auto md:mx-0">
            Lorem Ipsum is simply dummy text of the printing and typesetting industry. 
            Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, 
            when an unknown printer took a galley of type and scrambled it to make a type specimen book. 
            It has survived not only five centuries, but also the leap into electronic typesetting, 
            remaining essentially unchanged. It was popularised in the 1960s with the release of 
            Letraset sheets containing Lorem Ipsum passages, and more recently with desktop 
            publishing software like Aldus PageMaker including versions of Lorem Ipsum.
          </p>
        </motion.div>
      </div>
    </div>
  );
}
