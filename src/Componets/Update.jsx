import React from "react";
import { motion } from "framer-motion";

export default function Update() {
  // Variants for fade + slide up
  const fadeUp = {
    hidden: { opacity: 0, y: 50 },
    visible: { opacity: 1, y: 0 },
  };

  return (
    <section className="bg-[#0c0b10] text-white py-16 px-6">
      {/* Section Heading */}
      <motion.div
        className="text-center mb-12"
        initial="hidden"
        whileInView="visible"
        variants={fadeUp}
        transition={{ duration: 0.8 }}
        viewport={{ once: true }}
      >
        <h2 className="text-3xl md:text-4xl font-bold">Latest Updates</h2>
        <div className="w-20 h-[2px] bg-gray-500 mx-auto mt-3"></div>
      </motion.div>

      {/* Updates Container */}
      <div className="max-w-6xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Card 1 */}
          <motion.div
            className="relative bg-gradient-to-b from-[#2a1e4f] to-[#1a0f3a] border border-[#3f3b53] rounded-lg overflow-hidden shadow-lg neon-glow"
            initial="hidden"
            whileInView="visible"
            variants={fadeUp}
            transition={{ duration: 0.8, delay: 0.2 }}
            viewport={{ once: true }}
          >
            {/* Side Label */}
            <div className="absolute left-0 top-0 h-full bg-gradient-to-b from-[#2a1e4f] to-[#1a0f3a] flex items-center px-4 text-sm md:text-base tracking-wider rotate-180 [writing-mode:vertical-rl] font-semibold ">
              Latest Update
            </div>

            {/* Blog Content */}
            <div className="p-5 pl-16">
              <div className="bg-[#0c0b10] inline-block px-4 py-1 mb-4 text-sm rounded-t-md border border-gray-700">
                Blog Title
              </div>
              <img
                src="https://images.unsplash.com/photo-1517336714731-489689fd1ca8"
                alt="blog1"
                className="rounded-md mb-4"
              />
              <p className="text-gray-400 text-sm mb-4">
                Lorem Ipsum is simply dummy text of the printing and
                typesetting industry. Lorem Ipsum has been the industry's
                standard dummy text ever since the 1500s.
              </p>
              <button className="bg-[#0c0b10] border border-gray-600 px-4 py-2 rounded-md text-sm hover:bg-gray-800">
                Read More &gt;
              </button>
            </div>
          </motion.div>

          {/* Card 2 */}
          <motion.div
            className="relative bg-gradient-to-b from-[#2a1e4f] to-[#1a0f3a] border border-[#3f3b53] rounded-lg overflow-hidden shadow-lg neon-glow"
            initial="hidden"
            whileInView="visible"
            variants={fadeUp}
            transition={{ duration: 0.8, delay: 0.4 }}
            viewport={{ once: true }}
          >
            {/* Blog Content */}
            <div className="p-5">
              <div className="bg-[#0c0b10] inline-block px-4 py-1 mb-4 text-sm rounded-t-md border border-gray-700">
                Blog Title
              </div>
              <img
                src="https://images.unsplash.com/photo-1555066931-4365d14bab8c"
                alt="blog2"
                className="rounded-md mb-4"
              />
              <p className="text-gray-400 text-sm mb-4">
                Lorem Ipsum is simply dummy text of the printing and
                typesetting industry. Lorem Ipsum has been the industry's
                standard dummy text ever since the 1500s.
              </p>
              <button className="bg-[#0c0b10] border border-gray-600 px-4 py-2 rounded-md text-sm hover:bg-gray-800">
                Read More &gt;
              </button>
            </div>
          </motion.div>
        </div>

        {/* View All Button */}
        <motion.div
          className="flex justify-center mt-10"
          initial="hidden"
          whileInView="visible"
          variants={fadeUp}
          transition={{ duration: 0.8, delay: 0.6 }}
          viewport={{ once: true }}
        >
          <button className="bg-[#0c0b10] px-8 py-3 rounded-md border border-gray-600 hover:shadow-lg hover:shadow-purple-500/40 transition">
            View All
          </button>
        </motion.div>
      </div>
    </section>
  );
}
