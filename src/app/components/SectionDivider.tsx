import { motion } from "motion/react";

export function SectionDivider() {
  return (
    <div className="relative w-full h-5 flex items-center justify-center overflow-hidden bg-gradient-to-b from-transparent via-[#0a0a0a] to-transparent">
      {/* Main gold gradient line */}
      <motion.div
        initial={{ scaleX: 0 }}
        whileInView={{ scaleX: 1 }}
        viewport={{ once: true, margin: "-50px" }}
        transition={{ duration: 1, ease: "easeOut" }}
        className="relative h-[1px] w-full max-w-[1200px] bg-gradient-to-r from-transparent via-[#d4af37] to-transparent"
      >
        {/* Animated shimmer effect */}
        <motion.div
          className="absolute inset-0 bg-gradient-to-r from-transparent via-[#fbbf24] to-transparent"
          animate={{
            x: ["-100%", "200%"],
          }}
          transition={{
            duration: 3,
            repeat: Infinity,
            ease: "linear",
            repeatDelay: 1,
          }}
        />
      </motion.div>

      {/* Center accent */}
      <motion.div
        initial={{ scale: 0, opacity: 0 }}
        whileInView={{ scale: 1, opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5, delay: 0.3 }}
        className="absolute w-2 h-2 rounded-full bg-[#fbbf24] shadow-[0_0_20px_rgba(251,191,36,0.6)]"
      />
    </div>
  );
}