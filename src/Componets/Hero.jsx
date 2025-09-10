import React from "react";
import { motion } from "framer-motion";

export default function Hero() {
  return (
    <motion.div
      className="max-w-full"
      initial={{ opacity: 0, scale: 1.1 }}
      whileInView={{ opacity: 1, scale: 1 }}
      transition={{ duration: 1.2, ease: "easeOut" }}
      viewport={{ once: true, amount: 0.2 }} // smooth scroll reveal
    >
      <motion.img
        className="w-full object-cover"
        src="/hero.jpg"
        alt=""
        initial={{ y: 80, opacity: 0 }}
        whileInView={{ y: 0, opacity: 1 }}
        transition={{ duration: 1.3, ease: "easeOut" }}
        viewport={{ once: true, amount: 0.2 }}
      />
    </motion.div>
  );
}
