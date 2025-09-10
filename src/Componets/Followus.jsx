import React from "react";
import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";

const SocialIcon = ({ type, className }) => {
  const icons = {
    linkedin: (
      <svg viewBox="0 0 24 24" aria-hidden="true" className={className}>
        <path d="M4.98 3.5c0 1.38-1.12 2.5-2.5 2.5S0 4.88 0 3.5 1.12 1 2.48 1s2.5 1.12 2.5 2.5zM.5 8.5h4V23h-4V8.5zM8.5 8.5h3.83v1.98h.05c.53-1 1.84-2.06 3.78-2.06 4.04 0 4.79 2.66 4.79 6.12V23h-4v-5.94c0-1.42-.03-3.26-1.99-3.26-1.99 0-2.3 1.55-2.3 3.16V23h-4V8.5z" />
      </svg>
    ),
    instagram: (
      <svg viewBox="0 0 24 24" aria-hidden="true" className={className}>
        <path d="M12 2.2c3.2 0 3.58.01 4.85.07 1.17.05 1.96.24 2.41.4.61.24 1.05.53 1.52 1s.76.91 1 1.52c.16.45.35 1.24.4 2.41.05 1.27.07 1.65.07 4.85s-.01 3.58-.07 4.85c-.05 1.17-.24 1.96-.4 2.41a3.93 3.93 0 0 1-1 1.52c-.47.47-.91.76-1.52 1-.45.16-1.24.35-2.41.4-1.27.05-1.65.07-4.85.07s-3.58-.01-4.85-.07c-1.17-.05-1.96-.24-2.41-.4a3.93 3.93 0 0 1-1.52-1c-.47-.47-.76-.91-1-1.52-.16-.45-.35-1.24-.4-2.41C2.21 15.58 2.2 15.2 2.2 12s.01-3.58.07-4.85c.05-1.17.24-1.96.4-2.41.24-.61.53-1.05 1-1.52.47-.47.91-.76 1.52-1 .45-.16 1.24-.35 2.41-.4C8.42 2.21 8.8 2.2 12 2.2zm0-2.2C8.75 0 8.34.01 7.05.07 5.76.13 4.79.34 3.97.66 3.12.99 2.37 1.44 1.64 2.17.91 2.9.46 3.65.14 4.5c-.31.82-.53 1.79-.58 3.08C-.01 8.87 0 9.28 0 12c0 2.72-.01 3.13.07 4.42.06 1.29.27 2.26.58 3.08.32.85.77 1.6 1.5 2.33.73.73 1.48 1.18 2.33 1.5.82.31 1.79.53 3.08.58C8.87 23.99 9.28 24 12 24s3.13.01 4.42-.07c1.29-.06 2.26-.27 3.08-.58a6.56 6.56 0 0 0 2.33-1.5 6.56 6.56 0 0 0 1.5-2.33c.31-.82.53-1.79.58-3.08.08-1.29.07-1.7.07-4.42 0-2.72.01-3.13-.07-4.42-.06-1.29-.27-2.26-.58-3.08A6.56 6.56 0 0 0 21.86 2.2a6.56 6.56 0 0 0-2.33-1.5c-.82-.31-1.79-.53-3.08-.58C15.13.01 14.72 0 12 0z" />
        <path d="M12 5.84A6.16 6.16 0 1 0 12 18.16 6.16 6.16 0 0 0 12 5.84zm0 10.17A4.01 4.01 0 1 1 12 8a4.01 4.01 0 0 1 0 8.01zM18.4 4.6a1.44 1.44 0 1 0 0 2.89 1.44 1.44 0 0 0 0-2.89z" />
      </svg>
    ),
    facebook: (
      <svg viewBox="0 0 24 24" aria-hidden="true" className={className}>
        <path d="M22.675 0h-21.35C.595 0 0 .594 0 1.326v21.348C0 23.406.595 24 1.326 24h11.495v-9.294H9.691V11.01h3.13V8.414c0-3.1 1.893-4.788 4.658-4.788 1.325 0 2.463.099 2.794.143v3.24l-1.917.001c-1.503 0-1.795.715-1.795 1.763v2.312h3.586l-.467 3.696h-3.119V24h6.116C23.406 24 24 23.406 24 22.674V1.326C24 .594 23.406 0 22.675 0z" />
      </svg>
    ),
  };
  return icons[type] || null;
};

function GlowDot({ className }) {
  return (
    <span
      className={
        "pointer-events-none absolute inline-block h-3 w-3 rounded-full bg-purple-400 blur-[1px] " +
        (className || "")
      }
    >
      <span className="absolute inset-0 rounded-full blur-xl opacity-60 bg-purple-500"></span>
      <span className="absolute inset-0 rounded-full blur-3xl opacity-40 bg-purple-700"></span>
    </span>
  );
}

export default function Followus() {
  const fadeUp = {
    hidden: { opacity: 0, y: 50 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: "easeOut" } },
  };

  const fadeIn = {
    hidden: { opacity: 0, scale: 0.95 },
    visible: { opacity: 1, scale: 1, transition: { duration: 0.8, ease: "easeOut" } },
  };

  const [ref1, inView1] = useInView({ triggerOnce: true, threshold: 0.2 });
  const [ref2, inView2] = useInView({ triggerOnce: true, threshold: 0.2 });

  return (
    <div className="min-h-screen w-full bg-[#0c0b10] text-slate-100 relative overflow-hidden">
      <div className="mx-auto max-w-7xl px-4 py-14 md:py-20 relative">
        <div className="grid gap-10 md:gap-6 md:grid-cols-2 items-start">
          {/* Left: Follow Us */}
          <motion.div
            ref={ref1}
            variants={fadeUp}
            initial="hidden"
            animate={inView1 ? "visible" : "hidden"}
            className="relative"
          >
            <h2 className="text-lg md:text-xl lg:text-3xl tracking-[0.35em] text-slate-200 mb-6 select-none">
              <span className="pr-2">Follow Us</span>
              <span className="text-purple-400">&gt;</span>
            </h2>
            <div className="h-px w-54 bg-slate-700 mb-6" />

            <ul className="lg:space-y-15 space-y-8">
              {[
                { icon: "linkedin", handle: "@TheRDGroupOfIndustries" },
                { icon: "instagram", handle: "@TheRDGroupOfIndustries" },
                { icon: "facebook", handle: "@TheRDGroupOfIndustries" },
              ].map((s, i) => (
                <motion.li
                  key={i}
                  variants={fadeUp}
                  initial="hidden"
                  animate={inView1 ? "visible" : "hidden"}
                  transition={{ delay: i * 0.2 }}
                  className="flex items-center gap-5"
                >
                  <SocialIcon
                    type={s.icon}
                    className="lg:h-8 lg:w-8 md:h-5 h-5 w-5 fill-slate-300"
                  />
                  <span className="text-sm lg:text-2xl md:text-sm tracking-wide md:tracking-widest text-slate-300/100">
                    {s.handle}
                  </span>
                </motion.li>
              ))}
            </ul>
          </motion.div>

          {/* Right: Form Card */}
          <motion.div
            ref={ref2}
            variants={fadeIn}
            initial="hidden"
            animate={inView2 ? "visible" : "hidden"}
            className="relative"
          >
            {/* Vertical text */}
            <div className="absolute -left-8 md:-left-9 lg:-left-15 top-100 -translate-y-1/2 -rotate-90 origin-left whitespace-nowrap text-sm md:text-xl tracking-[0.35em] text-slate-300/80 select-none">
              Feel Free To Contact Us :
              <div className="h-px w-64 md:w-90 bg-slate-500 mb-5 " />
            </div>

            <div className="relative">
              <div className="absolute -inset-1 rounded-3xl bg-gradient-to-b from-[#2a1e4f] to-[#1a0f3a] blur-2xl" />

              <div className="relative rounded-3xl border border-[#8e8ab4] bg-gradient-to-b from-[#1a1230]/60 to-[#120e20]/60 p-6 md:p-8 neon-glow">
                {/* form fields remain unchanged */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <label className="block">
                    <span className="block text-lg text-slate-300/70 mb-2">
                      First Name
                    </span>
                    <input className="w-full bg-transparent border-b border-slate-500/40 focus:border-purple-400 outline-none pb-2 text-sm" />
                  </label>
                  <label className="block">
                    <span className="block text-lg text-slate-300/70 mb-2">
                      Last Name
                    </span>
                    <input className="w-full bg-transparent border-b border-slate-500/40 focus:border-purple-400 outline-none pb-2 text-sm" />
                  </label>
                  <label className="block">
                    <span className="block text-lg text-slate-300/70 mb-2">
                      Contact No.
                    </span>
                    <input className="w-full bg-transparent border-b border-slate-500/40 focus:border-purple-400 outline-none pb-2 text-sm" />
                  </label>
                  <label className="block">
                    <span className="block text-lg text-slate-300/70 mb-2">
                      Contact Email
                    </span>
                    <input
                      type="email"
                      className="w-full bg-transparent border-b border-slate-500/40 focus:border-purple-400 outline-none pb-2 text-sm"
                    />
                  </label>
                </div>

                <label className="block mt-6">
                  <span className="block text-lg text-slate-300/70 mb-2">
                    Enter Your Message
                  </span>
                  <textarea
                    rows={3}
                    className="w-full resize-y bg-transparent border-b border-slate-500/40 focus:border-purple-400 outline-none pb-2 text-sm"
                  />
                </label>

                {/* footer button remains same */}
                <div className="mt-10 relative">
                  <div className="mx-auto h-28 w-full max-w-sm relative">
                    <svg
                      viewBox="0 0 560 220"
                      className="absolute inset-0 w-full h-full"
                    >
                      <path
                        d="M20 10h520a10 10 0 0 1 10 10v170L420 210l-40-60H180l-40 60L10 190V20A10 10 0 0 1 20 10z"
                        fill="#101018"
                        stroke="#8B5CF6"
                        strokeOpacity="0.35"
                      />
                      <path
                        d="M210 150h140l28 40H182l28-40z"
                        fill="url(#g)"
                      />
                      <defs>
                        <linearGradient id="g" x1="0" y1="0" x2="1" y2="0">
                          <stop
                            offset="0%"
                            stopColor="#3B82F6"
                            stopOpacity="0.25"
                          />
                          <stop
                            offset="50%"
                            stopColor="#8B5CF6"
                            stopOpacity="0.55"
                          />
                          <stop
                            offset="100%"
                            stopColor="#9333EA"
                            stopOpacity="0.25"
                          />
                        </linearGradient>
                      </defs>
                    </svg>

                    <button className="absolute left-1/2 -translate-x-1/2 bottom-5 px-8 py-2 rounded-xl text-sm font-medium tracking-wide bg-gradient-to-r from-purple-600 to-indigo-500 hover:from-purple-500 hover:to-indigo-500 shadow-[0_0_25px_rgba(139,92,246,0.5)]">
                      Get Started
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
