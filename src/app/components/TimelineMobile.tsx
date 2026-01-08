import { motion } from "motion/react";
import { Briefcase } from "lucide-react";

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
    <div className="relative flex items-start gap-4 group">
      {/* Timeline dot */}
      <motion.div
        initial={{ scale: 0, opacity: 0 }}
        whileInView={{ scale: 1, opacity: 1 }}
        viewport={{ once: true, margin: "-50px" }}
        transition={{ duration: 0.5, delay: index * 0.15 }}
        className="relative flex-shrink-0"
        style={{ marginLeft: '8px' }}
      >
        {/* Pulsing outer ring */}
        <motion.div
          animate={{ 
            scale: [1, 1.4, 1],
            opacity: [0.5, 0, 0.5]
          }}
          transition={{ 
            duration: 2,
            repeat: Infinity,
            ease: "easeInOut"
          }}
          className="absolute inset-0 rounded-full bg-[#6366f1]"
        />
        
        {/* Main dot */}
        <div className="relative w-3 h-3 rounded-full bg-[#6366f1] border-2 border-[#0a0b1e] shadow-lg shadow-[#6366f1]/50 z-10">
          {/* Inner glow */}
          <div className="absolute inset-0 rounded-full bg-[#818cf8] opacity-60 blur-sm" />
        </div>
      </motion.div>

      {/* Card content */}
      <motion.div
        initial={{ opacity: 0, x: 30 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true, margin: "-50px" }}
        transition={{ duration: 0.6, delay: index * 0.15 + 0.1 }}
        className="flex-1"
      >
        <div className="relative rounded-xl bg-white/10 backdrop-blur-xl border border-white/20 p-5 transition-all duration-300">
          {/* Decorative gradient overlay */}
          <div className="absolute -inset-[1px] rounded-xl bg-gradient-to-br from-[#6366f1]/0 via-transparent to-[#4338ca]/0 group-hover:from-[#6366f1]/20 group-hover:to-[#4338ca]/20 -z-10 transition-all duration-300" />
          
          <div className="space-y-3">
            {/* Date badge */}
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: index * 0.15 + 0.2 }}
              className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#818cf8]/20 border border-[#6366f1]/30"
            >
              <Briefcase className="w-3 h-3 text-[#6366f1]" />
              <span className="text-[#6366f1]" style={{ fontSize: '11px', fontWeight: '600' }}>
                {entry.date}
              </span>
            </motion.div>

            {/* Company and title */}
            <div className="space-y-1">
              <h3 className="text-white" style={{ fontSize: '17px', fontWeight: '600', lineHeight: '1.4' }}>
                {entry.company}
              </h3>
              <p className="text-[#818cf8]" style={{ fontSize: '14px', fontWeight: '500', lineHeight: '1.5' }}>
                {entry.title}
              </p>
            </div>

            {/* Description */}
            <p className="text-white/80" style={{ fontSize: '13px', lineHeight: '1.6' }}>
              {entry.description}
            </p>

            {/* Tech stack pills */}
            <div className="flex flex-wrap gap-1.5 pt-1">
              {entry.techStack.map((tech, techIndex) => (
                <motion.span
                  key={techIndex}
                  initial={{ opacity: 0, scale: 0.8 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ 
                    duration: 0.3, 
                    delay: index * 0.15 + 0.3 + techIndex * 0.05 
                  }}
                  className="inline-flex items-center px-2.5 py-0.5 rounded-full bg-[#4338ca]/30 border border-[#6366f1]/20 text-white/70 transition-all duration-200"
                  style={{ fontSize: '10px', fontWeight: '500' }}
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

/**
 * Mobile-optimized Timeline section (375px viewport)
 * This component demonstrates the simplified timeline layout for mobile devices
 */
export function TimelineMobile() {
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
    <section className="relative w-[375px] h-auto py-12 px-6 bg-gradient-to-br from-[#0a0b1e] via-[#1a1b3e] to-[#0f1035]">
      {/* Background decorative elements */}
      <div className="absolute inset-0 opacity-20 pointer-events-none">
        <div className="absolute top-20 right-10 w-48 h-48 bg-[#6366f1] rounded-full mix-blend-multiply filter blur-[80px]" />
        <div className="absolute bottom-40 left-10 w-48 h-48 bg-[#4338ca] rounded-full mix-blend-multiply filter blur-[80px]" />
      </div>

      <div className="relative z-10">
        {/* Section header */}
        <div className="text-center mb-10">
          {/* Eyebrow */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="text-[#818cf8] mb-3"
            style={{ 
              fontSize: '11px', 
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
            className="text-white"
            style={{ fontSize: '28px', fontWeight: 'bold', lineHeight: '1.3' }}
          >
            Work Experience
          </motion.h2>
        </div>

        {/* Timeline container */}
        <div className="relative pl-2">
          {/* Vertical timeline line */}
          <motion.div
            initial={{ height: 0 }}
            whileInView={{ height: "100%" }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 1, ease: "easeOut" }}
            className="absolute left-0 top-0 w-0.5 bg-gradient-to-b from-[#6366f1] via-[#4f46e5] to-[#4338ca] rounded-full"
            style={{ 
              marginLeft: '9.5px',
              boxShadow: '0 0 10px rgba(99, 102, 241, 0.5)'
            }}
          />

          {/* Timeline entries */}
          <div className="space-y-6">
            {experiences.map((entry, index) => (
              <TimelineCard key={index} entry={entry} index={index} />
            ))}
          </div>

          {/* Bottom cap */}
          <motion.div
            initial={{ scale: 0, opacity: 0 }}
            whileInView={{ scale: 1, opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.6 }}
            className="relative flex justify-start"
            style={{ marginLeft: '6.5px', marginTop: '24px' }}
          >
            <div className="w-3 h-3 rounded-full bg-[#4338ca] border-2 border-[#0a0b1e] shadow-lg shadow-[#4338ca]/50" />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
