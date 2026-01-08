import { motion, useScroll, useTransform } from "motion/react";
import { Briefcase, Calendar, CheckCircle2 } from "lucide-react";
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
    <>
      {/* Desktop Layout */}
      <div className="hidden lg:flex relative items-start gap-10 group">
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
              opacity: [0.3, 0, 0.3]
            }}
            transition={{ 
              duration: 2,
              repeat: Infinity,
              ease: "easeInOut"
            }}
            className="absolute inset-0 rounded-full bg-[#2D7A8C]"
          />
          
          {/* Main dot */}
          <div className="relative w-4 h-4 rounded-full bg-gradient-to-br from-[#2D7A8C] to-[#4F7C82] border-4 border-white shadow-lg shadow-[#2D7A8C]/40 z-10">
            {/* Inner glow */}
            <div className="absolute inset-0 rounded-full bg-[#2D7A8C] opacity-60 blur-sm" />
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
          <div className="relative rounded-2xl bg-white border border-[#B8E3E9] p-8 transition-all duration-300 hover:border-[#93B1B5] shadow-lg hover:shadow-xl group">
            {/* Hover gradient overlay */}
            <div className="absolute -inset-[1px] rounded-2xl bg-gradient-to-br from-[#B8E3E9]/0 via-transparent to-[#93B1B5]/0 group-hover:from-[#B8E3E9]/10 group-hover:to-[#93B1B5]/5 -z-10 transition-all duration-300" />
            
            {/* Corner accent */}
            <div className="absolute top-0 left-0 w-12 h-12 border-t border-l border-[#2D7A8C]/30 opacity-0 group-hover:opacity-100 rounded-tl-2xl transition-opacity duration-300" />
            
            <div className="space-y-4">
              {/* Date badge */}
              <motion.div
                initial={{ opacity: 0, y: -10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: index * 0.2 + 0.2 }}
                className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#2D7A8C]/10 border border-[#B8E3E9]"
              >
                <Briefcase className="w-3.5 h-3.5 text-[#2D7A8C]" />
                <span className="text-[#2D7A8C]" style={{ fontSize: '13px', fontWeight: '600' }}>
                  {entry.date}
                </span>
              </motion.div>

              {/* Company and title */}
              <div className="space-y-1.5">
                <h3 className="text-[#0B2E33]" style={{ fontSize: '20px', fontWeight: '600', lineHeight: '1.4' }}>
                  {entry.company}
                </h3>
                <p className="text-[#4F7C82]" style={{ fontSize: '16px', fontWeight: '500', lineHeight: '1.5' }}>
                  {entry.title}
                </p>
              </div>

              {/* Description */}
              <p className="text-[#4F7C82]" style={{ fontSize: '14px', lineHeight: '1.7' }}>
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
                    className="inline-flex items-center px-3 py-1 rounded-full bg-[#F0F4F8] border border-[#B8E3E9] text-[#4F7C82] transition-all duration-200 hover:bg-[#2D7A8C]/10 hover:border-[#2D7A8C] hover:text-[#2D7A8C]"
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

      {/* Mobile & Tablet Layout */}
      <div className="lg:hidden relative">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-50px" }}
          transition={{ duration: 0.5, delay: index * 0.15 }}
          className="relative pl-8 md:pl-12"
        >
          {/* Timeline dot - positioned on the left */}
          <div 
            className="absolute top-6 w-3 h-3 rounded-full bg-gradient-to-br from-[#2D7A8C] to-[#4F7C82] border-2 border-white shadow-lg shadow-[#2D7A8C]/40"
            style={{ left: '10px' }}
          />

          {/* Card */}
          <div 
            className="rounded-2xl bg-white border border-[#B8E3E9] p-5 shadow-lg"
            style={{ 
              width: '100%',
              maxWidth: '343px'
            }}
          >
            <div className="space-y-3">
              {/* Date badge */}
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#2D7A8C]/10 border border-[#B8E3E9]">
                <Briefcase className="w-3 h-3 text-[#2D7A8C]" />
                <span className="text-[#2D7A8C]" style={{ fontSize: '12px', fontWeight: '600' }}>
                  {entry.date}
                </span>
              </div>

              {/* Company */}
              <h3 className="text-[#0B2E33]" style={{ fontSize: '18px', fontWeight: '600', lineHeight: '1.4' }}>
                {entry.company}
              </h3>

              {/* Title */}
              <p className="text-[#4F7C82]" style={{ fontSize: '16px', fontWeight: '500', lineHeight: '1.5' }}>
                {entry.title}
              </p>

              {/* Description */}
              <p className="text-[#4F7C82]" style={{ fontSize: '14px', lineHeight: '1.6' }}>
                {entry.description}
              </p>

              {/* Tech pills */}
              <div className="flex flex-wrap gap-2 pt-1">
                {entry.techStack.map((tech, techIndex) => (
                  <span
                    key={techIndex}
                    className="inline-flex items-center px-2.5 py-0.5 rounded-full bg-[#F0F4F8] border border-[#B8E3E9] text-[#4F7C82]"
                    style={{ fontSize: '11px', fontWeight: '500' }}
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </>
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
    <section ref={sectionRef} id="experience" className="relative w-full py-15 md:py-24 px-4 bg-gradient-to-br from-[#F0F4F8] via-white to-[#F0F4F8] overflow-hidden">
      {/* Radial gradient spotlight following scroll - Desktop only */}
      <motion.div 
        className="hidden lg:block absolute left-1/2 w-full h-1/2 pointer-events-none opacity-10"
        style={{ 
          y: spotlightY,
          background: "radial-gradient(ellipse 800px 400px at 50% 50%, #2D7A8C 0%, transparent 70%)",
          filter: "blur(40px)"
        }}
      />

      {/* Background decorative elements */}
      <div className="absolute inset-0 opacity-20 pointer-events-none">
        <div className="absolute top-1/4 right-1/4 w-96 h-96 bg-[#B8E3E9] rounded-full mix-blend-multiply filter blur-[140px]" />
        <div className="absolute bottom-1/4 left-1/4 w-96 h-96 bg-[#93B1B5] rounded-full mix-blend-multiply filter blur-[140px]" />
      </div>

      <div className="relative z-10 max-w-[1440px] mx-auto">
        {/* Section header */}
        <div className="text-center mb-12 md:mb-20">
          {/* Eyebrow */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="text-[#4F7C82] mb-4"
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
              className="text-[#0B2E33]"
              style={{ fontSize: '48px', fontWeight: 'bold', lineHeight: '1.3' }}
            >
              Work Experience
            </span>
          </motion.h2>
        </div>

        {/* Timeline container */}
        <div className="relative">
          {/* Desktop: Vertical light beam */}
          <motion.div
            initial={{ height: 0 }}
            whileInView={{ height: "100%" }}
            viewport={{ once: true, margin: "-200px" }}
            transition={{ duration: 1, ease: "easeOut" }}
            className="hidden lg:block absolute left-0 top-0 w-1 rounded-full overflow-hidden"
            style={{ 
              marginLeft: '240px',
              background: "linear-gradient(to bottom, #2D7A8C, #93B1B5, #B8E3E9)",
              boxShadow: '0 0 10px rgba(45, 122, 140, 0.3)'
            }}
          >
            {/* Animated glow pulse */}
            <motion.div
              animate={{ 
                opacity: [0.3, 0.6, 0.3],
                scale: [1, 1.1, 1]
              }}
              transition={{ 
                duration: 3,
                repeat: Infinity,
                ease: "easeInOut"
              }}
              className="absolute inset-0 bg-[#2D7A8C] blur-sm"
            />
          </motion.div>

          {/* Desktop: Energy particles traveling up */}
          {[...Array(8)].map((_, i) => (
            <motion.div
              key={i}
              className="hidden lg:block absolute w-1.5 h-1.5 bg-[#2D7A8C] rounded-full"
              style={{ left: '239px' }}
              animate={{
                y: ['100%', '-100%'],
                opacity: [0, 0.8, 0]
              }}
              transition={{
                duration: 4,
                repeat: Infinity,
                delay: i * 0.5,
                ease: "linear"
              }}
            />
          ))}

          {/* Mobile/Tablet: Simple vertical line */}
          <div 
            className="lg:hidden absolute top-0 bottom-0 w-0.5 bg-[#93B1B5] rounded-full"
            style={{ left: '16px' }}
          />

          {/* Timeline entries */}
          <div className="space-y-6 md:space-y-8 lg:space-y-16">
            {experiences.map((entry, index) => (
              <TimelineCard key={index} entry={entry} index={index} />
            ))}
          </div>

          {/* Desktop: Bottom cap */}
          <motion.div
            initial={{ scale: 0, opacity: 0 }}
            whileInView={{ scale: 1, opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.8 }}
            className="hidden lg:flex relative justify-start"
            style={{ marginLeft: '232px', marginTop: '40px' }}
          >
            <div className="w-4 h-4 rounded-full bg-gradient-to-br from-[#2D7A8C] to-[#4F7C82] border-4 border-white shadow-lg shadow-[#2D7A8C]/30" />
          </motion.div>
        </div>
      </div>

      {/* Responsive padding adjustments */}
      <style>{`
        @media (max-width: 1023px) {
          #experience {
            padding-top: 60px !important;
            padding-bottom: 60px !important;
          }
        }
        @media (min-width: 768px) and (max-width: 1023px) {
          #experience .lg\\:hidden > div > div {
            max-width: 90% !important;
            margin-left: auto;
            margin-right: auto;
          }
        }
      `}</style>
    </section>
  );
}