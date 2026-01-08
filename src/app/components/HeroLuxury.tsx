import { motion } from "motion/react";
import { Download, FolderOpen } from "lucide-react";
import profileImage from "../../assets/f3935451f4950ba386c9244e098293e7be211cb4.png";

export function HeroLuxury() {
  return (
    <section id="home" className="relative w-full h-screen overflow-hidden bg-[#0B2E33]">
      {/* Static background - teal radial gradient top-right */}
      <div className="absolute inset-0">
        <div 
          className="absolute top-0 right-0 w-[800px] h-[800px] opacity-30"
          style={{
            background: "radial-gradient(circle at center, #4F7C82 0%, transparent 70%)",
            filter: "blur(80px)"
          }}
        />
      </div>

      {/* Scattered blue dots (static) */}
      <div className="absolute inset-0">
        {[
          { x: '15%', y: '20%', size: '3px' },
          { x: '25%', y: '35%', size: '2px' },
          { x: '35%', y: '25%', size: '4px' },
          { x: '45%', y: '50%', size: '2px' },
          { x: '55%', y: '15%', size: '3px' },
          { x: '65%', y: '40%', size: '2px' },
          { x: '75%', y: '30%', size: '4px' },
          { x: '85%', y: '55%', size: '3px' },
          { x: '20%', y: '60%', size: '2px' },
          { x: '30%', y: '70%', size: '3px' },
          { x: '40%', y: '80%', size: '2px' },
          { x: '60%', y: '70%', size: '4px' },
          { x: '70%', y: '65%', size: '2px' },
          { x: '80%', y: '75%', size: '3px' },
          { x: '10%', y: '45%', size: '2px' },
          { x: '50%', y: '85%', size: '3px' },
          { x: '90%', y: '25%', size: '2px' },
          { x: '12%', y: '75%', size: '4px' },
          { x: '68%', y: '20%', size: '2px' },
          { x: '88%', y: '45%', size: '3px' },
          { x: '22%', y: '88%', size: '2px' },
          { x: '48%', y: '12%', size: '3px' },
          { x: '78%', y: '82%', size: '2px' },
          { x: '38%', y: '55%', size: '4px' },
          { x: '58%', y: '35%', size: '2px' },
        ].map((dot, i) => (
          <div
            key={i}
            className="absolute rounded-full bg-[#B8E3E9]"
            style={{
              left: dot.x,
              top: dot.y,
              width: dot.size,
              height: dot.size,
              opacity: 0.6
            }}
          />
        ))}
      </div>

      {/* Desktop & Tablet Layout (>= 768px) */}
      <div className="hidden md:flex relative z-10 h-full max-w-[1440px] mx-auto">
        {/* Left Content - 55% */}
        <div className="w-full lg:w-[55%] flex items-center px-8 lg:pl-[120px] lg:pr-12">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="space-y-6 max-w-[600px]"
          >
            {/* Label */}
            <div 
              className="text-[#93B1B5]"
              style={{ 
                fontSize: '12px', 
                fontWeight: '600',
                textTransform: 'uppercase', 
                letterSpacing: '0.15em'
              }}
            >
              .NET ENGINEER
            </div>

            {/* Name */}
            <h1 
              className="text-white"
              style={{ 
                fontSize: '72px', 
                fontWeight: 'bold', 
                lineHeight: '1.1',
                letterSpacing: '-0.02em'
              }}
            >
              RIZVE AHMAD
            </h1>

            {/* Subtitle */}
            <p 
              className="text-[#93B1B5]"
              style={{ 
                fontSize: '20px', 
                fontWeight: '500',
                lineHeight: '1.6'
              }}
            >
              .NET Software Engineer | Enterprise ERP & MIS Specialist
            </p>

            {/* Tagline */}
            <p 
              className="text-white/80"
              style={{ 
                fontSize: '18px', 
                lineHeight: '1.7',
                maxWidth: '540px'
              }}
            >
              Building scalable enterprise solutions with .NET 8 & Azure
            </p>

            {/* CTA Buttons */}
            <div className="flex items-center gap-4 pt-4">
              {/* Primary CTA */}
              <motion.a
                href="#projects"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.98 }}
                className="inline-flex items-center justify-center gap-2 bg-[#93B1B5] text-[#0B2E33] rounded-xl transition-all duration-300 hover:bg-[#B8E3E9] hover:shadow-lg hover:shadow-[#93B1B5]/40"
                style={{ 
                  width: '180px', 
                  height: '56px',
                  fontSize: '16px', 
                  fontWeight: '700'
                }}
              >
                <FolderOpen className="w-5 h-5" />
                View Projects
              </motion.a>

              {/* Secondary CTA */}
              <motion.a
                href="#contact"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.98 }}
                className="inline-flex items-center justify-center gap-2 bg-transparent border-2 border-[#4F7C82] text-white rounded-xl transition-all duration-300 hover:bg-[#4F7C82]/10 hover:border-[#93B1B5]"
                style={{ 
                  width: '200px', 
                  height: '56px',
                  fontSize: '16px', 
                  fontWeight: '600'
                }}
              >
                <Download className="w-5 h-5" />
                Download Resume
              </motion.a>
            </div>
          </motion.div>
        </div>

        {/* Right Portrait - 45% */}
        <div className="hidden lg:flex w-[45%] items-center justify-center px-12 pr-[120px]">
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="relative"
          >
            {/* Portrait container */}
            <div 
              className="relative rounded-2xl overflow-hidden border-[3px] border-[#4F7C82] shadow-[0_0_40px_rgba(79,124,130,0.4)]"
              style={{ width: '480px', height: '580px' }}
            >
              <img
                src={profileImage}
                alt="Rizve Ahmad"
                className="w-full h-full object-cover"
              />
            </div>

            {/* Glow effect behind portrait */}
            <div className="absolute -inset-2 rounded-2xl bg-[#4F7C82]/20 blur-2xl -z-10" />
          </motion.div>
        </div>
      </div>

      {/* Mobile Layout (< 768px) */}
      <div className="md:hidden relative z-10 h-full flex flex-col items-center justify-center px-6 py-16">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="flex flex-col items-center text-center space-y-8 w-full"
        >
          {/* Portrait first on mobile */}
          <div className="relative">
            <div 
              className="relative rounded-2xl overflow-hidden border-[3px] border-[#4F7C82] shadow-[0_0_40px_rgba(79,124,130,0.4)]"
              style={{ width: '200px', height: '240px' }}
            >
              <img
                src={profileImage}
                alt="Rizve Ahmad"
                className="w-full h-full object-cover"
              />
            </div>
            <div className="absolute -inset-2 rounded-2xl bg-[#4F7C82]/20 blur-2xl -z-10" />
          </div>

          {/* Content below portrait */}
          <div className="space-y-4 w-full">
            {/* Label */}
            <div 
              className="text-[#93B1B5]"
              style={{ 
                fontSize: '11px', 
                fontWeight: '600',
                textTransform: 'uppercase', 
                letterSpacing: '0.15em'
              }}
            >
              .NET ENGINEER
            </div>

            {/* Name */}
            <h1 
              className="text-white"
              style={{ 
                fontSize: '36px', 
                fontWeight: 'bold', 
                lineHeight: '1.2',
                letterSpacing: '-0.01em'
              }}
            >
              RIZVE AHMAD
            </h1>

            {/* Subtitle */}
            <p 
              className="text-[#93B1B5]"
              style={{ 
                fontSize: '16px', 
                fontWeight: '500',
                lineHeight: '1.5'
              }}
            >
              .NET Software Engineer | Enterprise ERP & MIS Specialist
            </p>

            {/* Tagline */}
            <p 
              className="text-white/80"
              style={{ 
                fontSize: '15px', 
                lineHeight: '1.6'
              }}
            >
              Building scalable enterprise solutions with .NET 8 & Azure
            </p>

            {/* Buttons - Full width stacked */}
            <div className="flex flex-col gap-3 pt-4 w-full">
              <motion.a
                href="#projects"
                whileTap={{ scale: 0.98 }}
                className="inline-flex items-center justify-center gap-2 bg-[#93B1B5] text-[#0B2E33] rounded-xl transition-all duration-300"
                style={{ 
                  width: '100%', 
                  height: '56px',
                  fontSize: '16px', 
                  fontWeight: '700'
                }}
              >
                <FolderOpen className="w-5 h-5" />
                View Projects
              </motion.a>

              <motion.a
                href="#contact"
                whileTap={{ scale: 0.98 }}
                className="inline-flex items-center justify-center gap-2 bg-transparent border-2 border-[#4F7C82] text-white rounded-xl transition-all duration-300"
                style={{ 
                  width: '100%', 
                  height: '56px',
                  fontSize: '16px', 
                  fontWeight: '600'
                }}
              >
                <Download className="w-5 h-5" />
                Download Resume
              </motion.a>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Tablet intermediate sizing (768px-1023px) */}
      <style>{`
        @media (min-width: 768px) and (max-width: 1023px) {
          #home h1 {
            font-size: 56px !important;
          }
          #home .lg\\:pl-\\[120px\\] {
            padding-left: 60px !important;
          }
          #home .lg\\:pr-\\[120px\\] {
            padding-right: 60px !important;
          }
        }
      `}</style>
    </section>
  );
}