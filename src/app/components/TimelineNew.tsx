import { motion, useScroll, useTransform } from "motion/react";
import { Briefcase } from "lucide-react";
import { useRef } from "react";

interface TimelineEntry {
  date: string;
  company: string;
  title: string;
  description: string;
  techStack: string[];
}

interface TimelineEntryProps {
  entry: TimelineEntry;
  index: number;
}

function TimelineCard({ entry, index }: TimelineEntryProps) {
  return (
    <div className="relative flex items-start gap-10 group">
      {/* Timeline dot */}
      <motion.div
        initial={{ scale: 0, opacity: 0 }}
        whileInView={{ scale: 1, opacity: 1 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.5, delay: index * 0.2 }}
        className="relative flex-shrink-0"
        style={{ marginLeft: '232px' }}
      >
        {/* Pulsing outer ring */}
        <motion.div
          animate={{ 
            scale: [1, 1.3, 1],
            opacity: [0.5, 0, 0.5]
          }}
          transition={{ 
            duration: 2,
            repeat: Infinity,
            ease: "easeInOut"
          }}
          className="absolute inset-0 rounded-full bg-[#059669]"
        />
        
        {/* Main dot */}
        <div className="relative w-4 h-4 rounded-full bg-gradient-to-br from-[#10b981] to-[#059669] border-4 border-[#0a0a0a] shadow-lg shadow-[#059669]/60 z-10">
          {/* Inner glow */}
          <div className="absolute inset-0 rounded-full bg-[#6ee7b7] opacity-60 blur-sm" />
        </div>
      </motion.div>

      {/* Card content */}
      <motion.div
        initial={{ opacity: 0, x: 50 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.6, delay: index * 0.2 + 0.1 }}
        className="flex-1 max-w-[800px]"
      >
        <div className="relative rounded-2xl bg-gradient-to-br from-[#059669]/10 to-[#047857]/5 backdrop-blur-xl border border-[#d4af37]/20 p-6 md:p-8 transition-all duration-300 hover:bg-[#059669]/[0.15] hover:border-[#d4af37]/40 group">
          {/* Decorative gradient overlay */}
          <div className="absolute -inset-[1px] rounded-2xl bg-gradient-to-br from-[#059669]/0 via-transparent to-[#d4af37]/0 group-hover:from-[#059669]/25 group-hover:to-[#d4af37]/15 -z-10 transition-all duration-300" />
          
          {/* Gold corner accent */}
          <div className="absolute top-0 left-0 w-12 h-12 border-t border-l border-[#d4af37]/30 opacity-0 group-hover:opacity-100 rounded-tl-2xl transition-opacity duration-300" />
          
          <div className="space-y-4">
            {/* Date badge */}
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: index * 0.2 + 0.2 }}
              className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-gradient-to-r from-[#059669]/20 to-[#047857]/20 border border-[#6ee7b7]/30"
            >
              <Briefcase className="w-3.5 h-3.5 text-[#fbbf24]" />
              <span className="text-[#6ee7b7]" style={{ fontSize: '13px', fontWeight: '600' }}>
                {entry.date}
              </span>
            </motion.div>

            {/* Company and title */}
            <div className="space-y-1.5">
              <h3 className="bg-gradient-to-r from-[#fbbf24] to-[#f59e0b] bg-clip-text text-transparent" style={{ fontSize: '20px', fontWeight: '600', lineHeight: '1.4' }}>
                {entry.company}
              </h3>
              <p className="text-[#6ee7b7]" style={{ fontSize: '16px', fontWeight: '500', lineHeight: '1.5' }}>
                {entry.title}
              </p>
            </div>

            {/* Description */}
            <p className="text-white/80" style={{ fontSize: '14px', lineHeight: '1.7' }}>
              {entry.description}
            </p>

            {/* Tech stack pills */}
            <div className="flex flex-wrap gap-2 pt-2">
              {entry.techStack.map((tech, techIndex) => (
                <motion.span
                  key={techIndex}
                  initial={{ opacity: 0, scale: 0.8 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ 
                    duration: 0.3, 
                    delay: index * 0.2 + 0.3 + techIndex * 0.05 
                  }}
                  whileHover={{ scale: 1.05 }}
                  className="inline-flex items-center px-3 py-1 rounded-full bg-[#047857]/30 border border-[#059669]/30 text-white/70 transition-all duration-200 hover:bg-[#047857]/40 hover:border-[#fbbf24]/40 hover:text-[#fbbf24]"
                  style={{ fontSize: '11px', fontWeight: '500' }}
                >
                  {tech}
                </motion.span>
              ))}
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  );
}

export function Timeline() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"]
  });

  const spotlightY = useTransform(scrollYProgress, [0, 1], ["0%", "100%"]);

  const experiences: TimelineEntry[] = [
    {
      date: "May 2024 – Present",
      company: "NanoSoft",
      title: "Software Engineer",
      description: "Leading development of SDF ERP System—architected Gratuity Module in .NET 8, enhanced HR/Payroll modules, developed Leave & Attendance dashboards with RDLC reports. Managing DSK MIS backend for donor tracking and impact analysis.",
      techStack: [".NET 8", "Entity Framework", "SQL Server", "RDLC", "Azure"]
    },
    {
      date: "Mar 2024 – May 2024",
      company: "NanoSoft",
      title: "Software Engineer – Intern",
      description: "Contributed to complex ERP codebase using Serenity Framework, Web API development, and WPF desktop components.",
      techStack: ["Serenity", ".NET", "Web API", "WPF"]
    },
    {
      date: "Feb 2023 – Apr 2023",
      company: "Trust Bank Ltd.",
      title: "Intern",
      description: "Developed Intern Management System using ASP.NET Core and Blazor with secure authentication and role-based access control.",
      techStack: ["ASP.NET Core", "Blazor", "Authentication"]
    }
  ];

  return (
    <section ref={sectionRef} id="experience" className="relative w-full py-20 md:py-24 px-4 bg-gradient-to-br from-[#0a0a0a] via-[#171717] to-[#0a0a0a] overflow-hidden">
      {/* Radial gradient spotlight following scroll */}
      <motion.div 
        className="absolute left-1/2 w-full h-1/2 pointer-events-none opacity-20"
        style={{ 
          y: spotlightY,
          background: "radial-gradient(ellipse 800px 400px at 50% 50%, #059669 0%, transparent 70%)",
          filter: "blur(40px)"
        }}
      />

      {/* Background decorative elements */}
      <div className="absolute inset-0 opacity-25 pointer-events-none">
        <div className="absolute top-1/4 right-1/4 w-96 h-96 bg-[#059669] rounded-full mix-blend-screen filter blur-[140px]" />
        <div className="absolute bottom-1/4 left-1/4 w-96 h-96 bg-[#d4af37] rounded-full mix-blend-screen filter blur-[140px]" />
      </div>

      <div className="relative z-10 max-w-[1440px] mx-auto">
        {/* Section header */}
        <div className="text-center mb-16 md:mb-20">
          {/* Eyebrow */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="text-[#6ee7b7] mb-4"
            style={{ 
              fontSize: '12px', 
              textTransform: 'uppercase', 
              letterSpacing: '0.1em',
              fontWeight: '600'
            }}
          >
            Journey
          </motion.div>

          {/* Heading */}
          <motion.h2
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="relative inline-block"
          >
            <span 
              className="bg-gradient-to-r from-[#fbbf24] via-[#d4af37] to-[#fbbf24] bg-clip-text text-transparent"
              style={{ fontSize: '36px', fontWeight: 'bold', lineHeight: '1.3' }}
            >
              Work Experience
            </span>
          </motion.h2>
        </div>

        {/* Timeline container */}
        <div className="relative">
          {/* Vertical emerald light beam */}
          <motion.div
            initial={{ height: 0 }}
            whileInView={{ height: "100%" }}
            viewport={{ once: true, margin: "-200px" }}
            transition={{ duration: 1, ease: "easeOut" }}
            className="absolute left-0 top-0 w-1 rounded-full overflow-hidden"
            style={{ 
              marginLeft: '240px',
              background: "linear-gradient(to bottom, #059669, #10b981, #047857)",
              boxShadow: '0 0 20px rgba(5, 150, 105, 0.6), 0 0 40px rgba(5, 150, 105, 0.3)'
            }}
          >
            {/* Animated glow pulse */}
            <motion.div
              animate={{ 
                opacity: [0.5, 1, 0.5],
                scale: [1, 1.2, 1]
              }}
              transition={{ 
                duration: 3,
                repeat: Infinity,
                ease: "easeInOut"
              }}
              className="absolute inset-0 bg-[#6ee7b7] blur-md"
            />
          </motion.div>

          {/* Gold energy particles traveling up */}
          {[...Array(8)].map((_, i) => (
            <motion.div
              key={i}
              className="absolute w-1.5 h-1.5 bg-[#fbbf24] rounded-full"
              style={{ left: '239px' }}
              animate={{
                y: ['100%', '-100%'],
                opacity: [0, 1, 0]
              }}
              transition={{
                duration: 4,
                repeat: Infinity,
                delay: i * 0.5,
                ease: "linear"
              }}
            />
          ))}

          {/* Timeline entries */}
          <div className="space-y-10 md:space-y-16">
            {experiences.map((entry, index) => (
              <TimelineCard key={index} entry={entry} index={index} />
            ))}
          </div>

          {/* Bottom cap */}
          <motion.div
            initial={{ scale: 0, opacity: 0 }}
            whileInView={{ scale: 1, opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.8 }}
            className="relative flex justify-start"
            style={{ marginLeft: '232px', marginTop: '40px' }}
          >
            <div className="w-4 h-4 rounded-full bg-gradient-to-br from-[#047857] to-[#064e3b] border-4 border-[#0a0a0a] shadow-lg shadow-[#047857]/50" />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
