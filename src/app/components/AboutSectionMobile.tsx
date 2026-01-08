import { motion } from "motion/react";

interface StatCardProps {
  number: string;
  label: string;
  delay: number;
}

function StatCard({ number, label, delay }: StatCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.6, delay }}
      className="relative group"
    >
      <div className="relative rounded-xl bg-white/10 backdrop-blur-xl border border-white/20 p-5 transition-all duration-300">
        {/* Hover glow effect */}
        <div className="absolute -inset-[1px] rounded-xl bg-gradient-to-br from-[#6366f1]/0 via-transparent to-[#4338ca]/0 group-hover:from-[#6366f1]/30 group-hover:to-[#4338ca]/30 -z-10 transition-all duration-300" />
        
        <div className="flex flex-col items-center text-center space-y-1.5">
          <div className="text-[#818cf8]" style={{ fontSize: '28px', fontWeight: 'bold', lineHeight: '1.2' }}>
            {number}
          </div>
          <div className="text-white/70" style={{ fontSize: '13px', lineHeight: '1.5' }}>
            {label}
          </div>
        </div>
      </div>
    </motion.div>
  );
}

/**
 * Mobile-optimized About section (375px viewport)
 * This component demonstrates the responsive stacked layout for mobile devices
 */
export function AboutSectionMobile() {
  const stats = [
    { number: "2+ Years", label: "Professional Experience" },
    { number: "4+ Projects", label: "Enterprise Systems Delivered" },
    { number: "3 Companies", label: "Trusted by Organizations" },
  ];

  return (
    <section className="relative w-[375px] h-auto py-12 px-6 bg-gradient-to-br from-[#0a0b1e] via-[#1a1b3e] to-[#0f1035]">
      {/* Background decorative elements */}
      <div className="absolute inset-0 opacity-20 pointer-events-none">
        <div className="absolute top-20 right-10 w-40 h-40 bg-[#6366f1] rounded-full mix-blend-multiply filter blur-[60px]" />
        <div className="absolute bottom-20 left-10 w-40 h-40 bg-[#4338ca] rounded-full mix-blend-multiply filter blur-[60px]" />
      </div>

      <div className="relative z-10">
        {/* Main glass panel */}
        <div className="relative rounded-2xl bg-white/5 backdrop-blur-xl border border-white/10 p-6 shadow-2xl shadow-[#6366f1]/10">
          {/* Decorative glow */}
          <div className="absolute -inset-[1px] rounded-2xl bg-gradient-to-br from-[#6366f1]/10 via-transparent to-[#4338ca]/10 -z-10" />

          {/* Content - stacked layout */}
          <div className="space-y-6">
            {/* Text content */}
            <div className="space-y-4">
              {/* Eyebrow */}
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5 }}
                className="text-[#818cf8]"
                style={{ 
                  fontSize: '11px', 
                  textTransform: 'uppercase', 
                  letterSpacing: '0.1em',
                  fontWeight: '600'
                }}
              >
                About
              </motion.div>

              {/* Heading */}
              <motion.h2
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: 0.1 }}
                className="text-white"
                style={{ fontSize: '28px', fontWeight: 'bold', lineHeight: '1.3' }}
              >
                About Me
              </motion.h2>

              {/* Body text */}
              <motion.p
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: 0.2 }}
                className="text-white/90"
                style={{ fontSize: '15px', lineHeight: '1.7' }}
              >
                Result-oriented .NET Software Engineer with approximately 2 years of professional 
                experience architecting and maintaining large-scale ERP and MIS applications. 
                Proven expertise in delivering end-to-end enterprise modules—from direct client 
                requirement gathering to production deployment.
              </motion.p>
            </div>

            {/* Stats - vertical stack */}
            <div className="grid grid-cols-1 gap-3 pt-2">
              {stats.map((stat, index) => (
                <StatCard
                  key={index}
                  number={stat.number}
                  label={stat.label}
                  delay={0.3 + index * 0.1}
                />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
