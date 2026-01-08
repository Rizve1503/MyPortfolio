import { motion } from "motion/react";
import { ChevronDown } from "lucide-react";
import { Send, Briefcase, Github, Linkedin, Mail } from "lucide-react";
import { ImageWithFallback } from "./figma/ImageWithFallback";

export function HeroSection() {
  return (
    <section
      id="home"
      className="relative w-full min-h-screen flex items-center justify-center px-4 bg-gradient-to-br from-[#F0F4F8] via-[#F0F4F8] to-[#B8E3E9]/20 overflow-hidden"
    >
      {/* Background decorative elements */}
      <div className="absolute inset-0 overflow-hidden opacity-30">
        <div className="absolute top-1/4 right-1/4 w-[600px] h-[600px] bg-[#B8E3E9] rounded-full mix-blend-multiply filter blur-[120px]" />
        <div className="absolute bottom-1/4 left-1/4 w-[600px] h-[600px] bg-[#93B1B5] rounded-full mix-blend-multiply filter blur-[120px]" />
      </div>

      {/* Main content */}
      <div className="relative z-10 max-w-[1440px] w-full mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 items-center py-20">
        {/* LEFT: Text Content */}
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="text-left space-y-6"
        >
          {/* Tag/Role */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="inline-block"
          >
            <span
              className="px-4 py-2 rounded-full bg-[#2D7A8C]/10 border border-[#B8E3E9] text-[#2D7A8C]"
              style={{ fontSize: "14px", fontWeight: "600", letterSpacing: "0.05em" }}
            >
              .NET SOFTWARE ENGINEER
            </span>
          </motion.div>

          {/* Name */}
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.5 }}
            className="text-[#0B2E33]"
            style={{ fontSize: "64px", fontWeight: "bold", lineHeight: "1.1", letterSpacing: "-0.02em" }}
          >
            Rizve Ahmad
          </motion.h1>

          {/* Tagline */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.6 }}
            className="text-[#4F7C82] max-w-[540px]"
            style={{ fontSize: "18px", lineHeight: "1.7", fontWeight: "400" }}
          >
            Crafting enterprise-grade solutions with precision and innovation. Specialized in .NET architecture, cloud infrastructure, and high-performance systems.
          </motion.p>

          {/* CTA Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.7 }}
            className="flex flex-wrap gap-4 pt-4"
          >
            {/* Primary CTA */}
            <motion.a
              href="#contact"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.98 }}
              className="inline-flex items-center justify-center gap-2 bg-gradient-to-r from-[#2D7A8C] to-[#4F7C82] text-white rounded-xl hover:shadow-lg transition-all duration-300"
              style={{
                width: "200px",
                height: "56px",
                fontSize: "16px",
                fontWeight: "700"
              }}
            >
              <Send className="w-5 h-5" />
              Get In Touch
            </motion.a>

            {/* Secondary CTA */}
            <motion.a
              href="#projects"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.98 }}
              className="inline-flex items-center justify-center gap-2 bg-white border-2 border-[#B8E3E9] text-[#2D7A8C] rounded-xl hover:bg-[#B8E3E9]/10 transition-all duration-300"
              style={{
                width: "200px",
                height: "56px",
                fontSize: "16px",
                fontWeight: "700"
              }}
            >
              <Briefcase className="w-5 h-5" />
              View Projects
            </motion.a>
          </motion.div>

          {/* Social Links */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.8 }}
            className="flex gap-4 pt-6"
          >
            {[
              { icon: Github, link: "https://github.com" },
              { icon: Linkedin, link: "https://linkedin.com" },
              { icon: Mail, link: "mailto:rizve@example.com" }
            ].map((social, index) => {
              const Icon = social.icon;
              return (
                <motion.a
                  key={index}
                  href={social.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  whileHover={{ scale: 1.1, y: -2 }}
                  whileTap={{ scale: 0.95 }}
                  className="w-12 h-12 rounded-full bg-white border border-[#B8E3E9] flex items-center justify-center hover:bg-[#2D7A8C] hover:border-[#2D7A8C] transition-all duration-300 group"
                >
                  <Icon className="w-5 h-5 text-[#4F7C82] group-hover:text-white transition-colors duration-300" strokeWidth={2} />
                </motion.a>
              );
            })}
          </motion.div>
        </motion.div>

        {/* RIGHT: Profile Image */}
        <motion.div
          initial={{ opacity: 0, x: 50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="flex justify-center lg:justify-end"
        >
          <div className="relative">
            {/* Decorative backdrop circle */}
            <div className="absolute inset-0 bg-gradient-to-br from-[#2D7A8C]/20 to-[#B8E3E9]/20 rounded-3xl blur-3xl" />
            
            {/* Profile image container */}
            <div className="relative">
              <ImageWithFallback
                src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=480&h=580&fit=crop"
                alt="Rizve Ahmad - .NET Software Engineer"
                className="rounded-2xl border-4 border-[#93B1B5] shadow-2xl"
                style={{ width: "480px", height: "580px", objectFit: "cover" }}
              />
              
              {/* Floating badge */}
              <motion.div
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.6, delay: 1 }}
                className="absolute -bottom-6 -left-6 bg-white border-2 border-[#B8E3E9] rounded-2xl p-6 shadow-xl"
              >
                <div className="flex items-center gap-3">
                  <div className="w-3 h-3 bg-green-500 rounded-full animate-pulse" />
                  <div>
                    <p className="text-[#0B2E33]" style={{ fontSize: "16px", fontWeight: "700" }}>
                      Available for work
                    </p>
                    <p className="text-[#4F7C82]" style={{ fontSize: "13px", fontWeight: "500" }}>
                      Open to opportunities
                    </p>
                  </div>
                </div>
              </motion.div>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Scroll Indicator */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{
          duration: 0.8,
          delay: 1.2,
          repeat: Infinity,
          repeatType: "reverse",
          repeatDelay: 0.5
        }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2"
      >
        <div className="flex flex-col items-center gap-2">
          <span className="text-[#4F7C82]" style={{ fontSize: "12px", fontWeight: "600", letterSpacing: "0.1em" }}>
            SCROLL
          </span>
          <ChevronDown className="w-6 h-6 text-[#2D7A8C]" strokeWidth={2.5} />
        </div>
      </motion.div>
    </section>
  );
}