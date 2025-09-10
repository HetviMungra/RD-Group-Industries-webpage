import React from "react";
import { motion } from "framer-motion";

export default function Unit() {
  // Animation Variants
  const fadeUp = {
    hidden: { opacity: 0, y: 50 },
    visible: { opacity: 1, y: 0 },
  };

  return (
    <section className="bg-[#0c0b10] text-white py-16 px-6">
      {/* Heading */}
      <motion.div
        className="text-center mb-12"
        initial="hidden"
        whileInView="visible"
        variants={fadeUp}
        transition={{ duration: 0.8, ease: "easeOut" }}
        viewport={{ once: true }}
      >
        <h2 className="text-3xl md:text-4xl font-bold">Our Units</h2>
        <div className="w-20 h-[2px] bg-gray-500 mx-auto mt-3"></div>
      </motion.div>

      {/* Grid Layout */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-2 max-w-7xl mx-auto">
        {/* Row 1 (2 Cards) */}
        <motion.div
          className="bg-gradient-to-b from-[#2a1e4f] to-[#1a0f3a] rounded-lg p-8 text-center border border-gray-400 h-[350px] flex flex-col justify-between"
          initial="hidden"
          whileInView="visible"
          variants={fadeUp}
          transition={{ duration: 0.8, delay: 0.2 }}
          viewport={{ once: true }}
        >
          <div className="flex justify-center">
            <img className="w-20 md:w-28" src="/voltes.png" alt="Voltsec Logo" />
          </div>
          <h3 className="text-xl font-semibold md:text-4xl lg:text-5xl">
            Voltsec.io
          </h3>
          <p className="text-gray-400 text-xs text-left">
            Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book. It has survived not only five centuries, but also the leap into electronic typesetting, remaining essentially unchanged.
          </p>
        </motion.div>

        <motion.div
          className="bg-gradient-to-b from-[#2a1e4f] to-[#1a0f3a] rounded-lg p-8 text-center border border-gray-400 h-[320px] md:h-[350px] flex flex-col justify-between"
          initial="hidden"
          whileInView="visible"
          variants={fadeUp}
          transition={{ duration: 0.8, delay: 0.4 }}
          viewport={{ once: true }}
        >
          <div className="flex justify-center">
            <img className="w-24 md:w-32 lg:w-45" src="/safewing.png" alt="Safewing Logo" />
          </div>
          <h3 className="text-xl font-extralight md:text-4xl lg:text-5xl uppercase underline p-2 tracking-widest">
            Safewing
          </h3>
          <p className="text-gray-400 text-xs text-left">
           Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book. It has survived not only five centuries, but also the leap into electronic typesetting, remaining essentially unchanged.
          </p>
        </motion.div>
      </div>

      {/* Row 2 (3 Cards) */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-2 max-w-7xl mx-auto mt-2">
        {/* Coming Soon 1 */}
        <motion.div
          className="bg-gradient-to-b from-[#2a1e4f] to-[#1a0f3a] rounded-lg flex items-center justify-center text-gray-400 text-lg border border-gray-400 h-[250px] md:h-[350px] md:text-2xl lg:text-5xl"
          initial="hidden"
          whileInView="visible"
          variants={fadeUp}
          transition={{ duration: 0.8, delay: 0.2 }}
          viewport={{ once: true }}
        >
          <h1 className="p-2 uppercase">Coming Soon!</h1>
        </motion.div>

        {/* Coming Soon 2 */}
        <motion.div
          className="bg-gradient-to-b from-[#2a1e4f] to-[#1a0f3a] rounded-lg flex items-center justify-center text-gray-400 text-lg border border-gray-400 h-[250px] md:h-[350px] md:text-2xl lg:text-5xl"
          initial="hidden"
          whileInView="visible"
          variants={fadeUp}
          transition={{ duration: 0.8, delay: 0.4 }}
          viewport={{ once: true }}
        >
          <h1 className="p-2 uppercase">Coming Soon!</h1>
        </motion.div>

        {/* Versatile Studio */}
        <motion.div
          className="bg-gradient-to-b from-[#2a1e4f] to-[#1a0f3a] rounded-lg p-5 text-center border border-gray-400 h-[250px] md:h-[350px] flex flex-col justify-between"
          initial="hidden"
          whileInView="visible"
          variants={fadeUp}
          transition={{ duration: 0.8, delay: 0.6 }}
          viewport={{ once: true }}
        >
          <div className="flex justify-center">
            <img className="w-16 md:w-40" src="/xx.png" alt="Versatile Logo" />
          </div>
          <h3 className="text-xl font-semibold md:text-xl lg:text-3xl underline uppercase text-gray-400 tracking-widest">
            Versatile Studio
          </h3>
          <p className="text-gray-400 text-xs text-left md:mb-6">
            Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book.
          </p>
        </motion.div>
      </div>
    </section>
  );
}
