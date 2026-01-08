import { motion } from "motion/react";
import { ChevronDown } from "lucide-react";
import { ImageWithFallback } from "./figma/ImageWithFallback";

/**
 * Mobile-optimized hero section (375px viewport)
 * This component demonstrates the responsive layout for mobile devices
 */
export function HeroSectionMobile() {
  return (
    <div className="relative h-[667px] w-[375px] overflow-hidden bg-gradient-to-br from-[#0a0b1e] via-[#1a1b3e] to-[#0f1035]">
      {/* Animated background mesh gradient - optimized for mobile */}
      <div className="absolute inset-0 opacity-30">
        <div className="absolute top-10 left-10 w-48 h-48 bg-[#6366f1] rounded-full mix-blend-multiply filter blur-[64px] animate-blob" />
        <div className="absolute top-20 right-10 w-48 h-48 bg-[#4338ca] rounded-full mix-blend-multiply filter blur-[64px] animate-blob animation-delay-2000" />
        <div className="absolute bottom-20 left-20 w-48 h-48 bg-[#4f46e5] rounded-full mix-blend-multiply filter blur-[64px] animate-blob animation-delay-4000" />
      </div>

      {/* Glass card container */}
      <div className="relative z-10 flex h-full items-center justify-center px-6 py-12">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="w-full"
        >
          {/* Main glass card */}
          <div className="relative rounded-2xl bg-white/10 backdrop-blur-xl border border-white/20 p-6 shadow-2xl shadow-[#6366f1]/20">
            {/* Decorative glow effect */}
            <div className="absolute -inset-[1px] rounded-2xl bg-gradient-to-br from-[#6366f1]/20 via-transparent to-[#4338ca]/20 -z-10" />
            
            <div className="flex flex-col items-center text-center space-y-4">
              {/* Professional headshot */}
              <motion.div
                initial={{ scale: 0.8, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ duration: 0.6, delay: 0.2 }}
                className="relative"
              >
                <div className="relative w-[100px] h-[100px] rounded-full overflow-hidden border-3 border-white/20 shadow-lg shadow-[#6366f1]/30">
                  <ImageWithFallback
                    src="https://images.unsplash.com/photo-1562228802-4b1052d0f845?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwcm9mZXNzaW9uYWwlMjBoZWFkc2hvdCUyMHBvcnRyYWl0fGVufDF8fHx8MTc2NzM5MjA5M3ww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
                    alt="Rizve Ahmad"
                    className="w-full h-full object-cover"
                  />
                </div>
                {/* Glowing ring animation */}
                <div className="absolute -inset-1 rounded-full bg-gradient-to-r from-[#6366f1] to-[#4338ca] opacity-75 blur-md animate-pulse" style={{ zIndex: -1 }} />
              </motion.div>

              {/* Name */}
              <motion.h1
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.3 }}
                className="text-white"
                style={{ fontSize: '32px', fontWeight: 'bold', lineHeight: '1.2' }}
              >
                Rizve Ahmad
              </motion.h1>

              {/* Title */}
              <motion.h2
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.4 }}
                className="text-[#a5b4fc]"
                style={{ fontSize: '18px', fontWeight: '500', lineHeight: '1.4' }}
              >
                .NET Software Engineer | Enterprise ERP & MIS Specialist
              </motion.h2>

              {/* Tagline */}
              <motion.p
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.5 }}
                className="text-white/80"
                style={{ fontSize: '14px', lineHeight: '1.6' }}
              >
                Building scalable enterprise solutions with .NET 8 & Azure
              </motion.p>

              {/* CTA Button */}
              <motion.button
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.6 }}
                whileHover={{ scale: 1.05, boxShadow: "0 0 25px rgba(99, 102, 241, 0.6)" }}
                whileTap={{ scale: 0.95 }}
                className="group relative mt-2 px-6 py-3 bg-[#4f46e5] text-white rounded-lg overflow-hidden transition-all duration-300 hover:bg-[#4338ca]"
                style={{ fontSize: '14px', fontWeight: '600' }}
              >
                {/* Button glow effect */}
                <div className="absolute inset-0 bg-gradient-to-r from-[#6366f1] to-[#4338ca] opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                <span className="relative z-10">View Projects</span>
              </motion.button>
            </div>
          </div>

          {/* Scroll indicator */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.8 }}
            className="flex justify-center mt-8"
          >
            <motion.div
              animate={{ y: [0, 8, 0] }}
              transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
              className="flex flex-col items-center text-white/60 cursor-pointer hover:text-white/80 transition-colors"
            >
              <span className="text-xs mb-1">Scroll to explore</span>
              <ChevronDown className="w-5 h-5" />
            </motion.div>
          </motion.div>
        </motion.div>
      </div>
    </div>
  );
}
