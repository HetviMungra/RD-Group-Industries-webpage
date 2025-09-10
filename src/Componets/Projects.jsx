import React, { useEffect } from "react";
import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";

export default function Projects() {
  // Animation variants
  const fadeUp = {
    hidden: { opacity: 0, y: 60 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: "easeOut" } },
  };

  const fadeIn = {
    hidden: { opacity: 0, scale: 0.9 },
    visible: { opacity: 1, scale: 1, transition: { duration: 0.8, ease: "easeOut" } },
  };

  // Hook for smooth reveal
  const [ref1, inView1] = useInView({ triggerOnce: true, threshold: 0.2 });
  const [ref2, inView2] = useInView({ triggerOnce: true, threshold: 0.2 });
  const [ref3, inView3] = useInView({ triggerOnce: true, threshold: 0.2 });
  const [ref4, inView4] = useInView({ triggerOnce: true, threshold: 0.2 });
  const [ref5, inView5] = useInView({ triggerOnce: true, threshold: 0.2 });

  return (
    <div>
      {/* Section One */}
      <section className="bg-[#0c0b10] text-white py-10 px-6 relative">
        {/* Heading */}
        <motion.div
          className="text-center mb-12"
          variants={fadeUp}
          initial="hidden"
          animate="visible"
        >
          <h2 className="text-3xl md:text-4xl font-bold">Our Upcoming Projects</h2>
          <div className="w-20 h-[2px] bg-gray-500 mx-auto mt-3"></div>
        </motion.div>

        {/* Cards */}
        <div className="grid grid-cols-1 md:grid-cols-1 lg:grid-cols-3 gap-5 max-w-7xl mx-auto relative z-10">
          {/* Project Rebirth */}
          <motion.div
            ref={ref1}
            className="project-card clip-left text-center"
            variants={fadeUp}
            initial="hidden"
            animate={inView1 ? "visible" : "hidden"}
          >
            <div className="flex justify-center mb-4">
              <div
                className="md:w-60 md:h-55 w-48 h-42 bg-gray-400 rounded-md m-5"
                id="slanted-edge"
              ></div>
            </div>
            <h3 className="text-lg font-semibold mb-2">Project Rebirth</h3>
            <p className="text-gray-400 text-xs">
              Lorem Ipsum is simply dummy text of the printing and typesetting
              industry. Lorem Ipsum has been the industry’s standard dummy text
              ever since the 1500s.
            </p>
          </motion.div>

          {/* Coming Soon 1 */}
          <motion.div
            ref={ref2}
            className="project-card clip-mid text-center"
            variants={fadeUp}
            initial="hidden"
            animate={inView2 ? "visible" : "hidden"}
          >
            <div className="flex justify-center mb-4">
              <div
                className="md:w-60 md:h-55 w-48 h-42 bg-gray-400 rounded-md m-5"
                id="slanted-edge"
              ></div>
            </div>
            <h3 className="text-lg font-semibold mb-2">Coming Soon!</h3>
            <p className="text-gray-400 text-xs">
              Lorem Ipsum is simply dummy text of the printing and typesetting
              industry. Lorem Ipsum has been the industry’s standard dummy text
              ever since the 1500s.
            </p>
          </motion.div>

          {/* Coming Soon 2 */}
          <motion.div
            ref={ref3}
            className="project-card clip-right text-center"
            variants={fadeUp}
            initial="hidden"
            animate={inView3 ? "visible" : "hidden"}
          >
            <div className="flex justify-center mb-4">
              <div
                className="md:w-60 md:h-55 w-48 h-42 bg-gray-400 rounded-md m-5"
                id="slanted-edge"
              ></div>
            </div>
            <h3 className="text-lg font-semibold mb-2">Coming Soon!</h3>
            <p className="text-gray-400 text-xs">
              Lorem Ipsum is simply dummy text of the printing and typesetting
              industry. Lorem Ipsum has been the industry’s standard dummy text
              ever since the 1500s.
            </p>

            {/* Read More Button */}
            <div className="mt-4">
              <button className="px-6 py-2 bg-transparent border border-purple-400 rounded-md text-purple-400 text-sm hover:bg-purple-500 hover:text-white transition">
                Read More
              </button>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Section Two */}
      <main className="bg-[#0a0911] min-h-screen flex flex-col items-center justify-center px-6  space-y-20">
        {/* Top Box */}
        <motion.div
          ref={ref4}
          className="relative w-full max-w-5xl neon-glow rounded-lg border border-[#a39fcc] bg-gradient-to-b from-[#2a1e4f] to-[#1a0f3a] text-white px-10 pt-8 pb-12"
          variants={fadeIn}
          initial="hidden"
          animate={inView4 ? "visible" : "hidden"}
        >
          {/* <!-- Horizontal lines with circles --> */} <div className="absolute top-1/2 left-0 w-1/3 flex items-center space-x-2 -translate-y-1/2"> <div className="w-1/2 h-[1px] line-glow"></div> <div className="w-3 h-3 rounded-full bg-[#716bb4] circle-glow"></div> </div> <div className="absolute top-1/2 right-0 w-1/3 flex items-center justify-end space-x-2 -translate-y-1/2"> <div className="w-3 h-3 rounded-full bg-[#716bb4] circle-glow"></div> <div className="w-1/2 h-[1px] line-glow"></div> </div>
          <p className="text-center text-white text-xs md:text-[35px] tracking-wider leading-tight mt-5 md:mt-5 md:py-2 font-medium">
            Start Unknown
            <br />
            Finish Unforgettable.
          </p>
          <div className="mx-auto mt-2 w-25 md:w-75 h-[1px] bg-[#716bb4] line-glow md:my-5"></div>
          <p className="absolute bottom-3 left-1/2 -translate-x-1/2 text-[#dcdcdc] text-xs md:text-[15px] font-light tracking-widest">
            _By Prashant Goel
          </p>
        </motion.div>

        {/* Bottom Box */}
        <motion.div
          ref={ref5}
          className="relative w-full max-w-5xl neon-glow rounded-lg border border-[#a39fcc] bg-gradient-to-b from-[#2a1e4f] to-[#1a0f3a] text-white px-10 pt-8 pb-16"
          variants={fadeIn}
          initial="hidden"
          animate={inView5 ? "visible" : "hidden"}
        >
          {/* <!-- Horizontal lines with circles --> */} <div className="absolute top-1/2 left-0 w-1/3 flex items-center space-x-2 -translate-y-1/2"> <div className="w-1/2 h-[1px] line-glow"></div> <div className="w-3 h-3 rounded-full bg-[#716bb4] circle-glow"></div> </div> <div className="absolute top-1/2 right-0 w-1/3 flex items-center justify-end space-x-2 -translate-y-1/2"> <div className="w-3 h-3 rounded-full bg-[#716bb4] circle-glow"></div> <div className="w-1/2 h-[1px] line-glow"></div> </div>
          
          <p className="text-center text-white text-xs md:text-[35px] tracking-wider leading-tight mt-5 md:mt-5 md:py-2 font-medium">
            Earn With Us
            <br />
            Invest In Projects.
          </p>
          <div className="mx-auto mt-2 w-25 md:w-75 h-[1px] bg-[#7c6fff] line-glow md:my-5"></div>
          <button
            className="absolute bottom-0 left-1/2 -translate-x-1/2 mb-0 w-36 h-8 md:w-80 md:h-10 bg-[#1a182a] border border-[#7c6fff] rounded-t-md text-[12px] md:text-xl text-white tracking-widest hover:bg-[#2a2550] transition"
            type="button"
          >
            Explore &gt;
          </button>
        </motion.div>
      </main>
    </div>
  );
}
