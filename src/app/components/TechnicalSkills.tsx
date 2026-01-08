import { motion } from "motion/react";
import { Code, Database, Blocks, Cloud } from "lucide-react";
import { LucideIcon } from "lucide-react";

interface SkillCategory {
  icon: LucideIcon;
  title: string;
  skills: string[];
}

interface SkillCardProps {
  category: SkillCategory;
  index: number;
}

function SkillCard({ category, index }: SkillCardProps) {
  const Icon = category.icon;
  
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-100px" }}
      transition={{ duration: 0.6, delay: index * 0.1 }}
      whileHover={{ 
        y: -8, 
        scale: 1.02,
        boxShadow: "0 20px 60px rgba(16, 185, 129, 0.4)"
      }}
      className="relative group"
    >
      <div className="relative h-full rounded-2xl bg-gradient-to-br from-[#059669]/10 to-[#047857]/5 backdrop-blur-xl border border-[#d4af37]/20 p-6 transition-all duration-300 hover:border-[#d4af37]/40">
        {/* Hover gradient overlay */}
        <div className="absolute -inset-[1px] rounded-2xl bg-gradient-to-br from-[#059669]/0 via-transparent to-[#d4af37]/0 group-hover:from-[#059669]/25 group-hover:to-[#d4af37]/20 -z-10 transition-all duration-300" />
        
        {/* Gold corner accent */}
        <div className="absolute top-0 right-0 w-12 h-12 border-t border-r border-[#d4af37]/30 opacity-0 group-hover:opacity-100 rounded-tr-2xl transition-opacity duration-300" />
        
        <div className="flex flex-col h-full space-y-6">
          {/* Card header */}
          <div className="flex flex-col items-center text-center space-y-3">
            {/* Icon */}
            <div className="relative">
              <div className="relative w-12 h-12 rounded-xl bg-gradient-to-br from-[#059669]/20 to-[#047857]/20 flex items-center justify-center border border-[#d4af37]/30 group-hover:border-[#d4af37]/50 transition-all duration-300">
                <Icon className="w-6 h-6 text-[#6ee7b7] group-hover:text-[#fbbf24] transition-colors duration-300" strokeWidth={2} />
              </div>
              {/* Icon glow */}
              <div className="absolute inset-0 rounded-xl bg-[#059669] opacity-0 group-hover:opacity-30 blur-xl transition-opacity duration-300" />
            </div>
            
            {/* Category title */}
            <h3 className="relative">
              <span className="bg-gradient-to-r from-[#fbbf24] to-[#d4af37] bg-clip-text text-transparent group-hover:from-[#d4af37] group-hover:to-[#fbbf24] transition-all duration-300" style={{ fontSize: '20px', fontWeight: 'bold', lineHeight: '1.3' }}>
                {category.title}
              </span>
            </h3>
          </div>

          {/* Skills pills */}
          <div className="flex flex-wrap gap-2 justify-center">
            {category.skills.map((skill, skillIndex) => (
              <motion.span
                key={skillIndex}
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ 
                  duration: 0.3, 
                  delay: index * 0.1 + skillIndex * 0.05 
                }}
                whileHover={{ scale: 1.05 }}
                className="inline-flex items-center px-3 py-1.5 rounded-full bg-[#059669]/20 border border-[#6ee7b7]/30 text-white/90 transition-all duration-200 hover:bg-[#059669]/30 hover:border-[#fbbf24]/50 hover:text-[#fbbf24]"
                style={{ fontSize: '12px', fontWeight: '500' }}
              >
                {skill}
              </motion.span>
            ))}
          </div>
        </div>
      </div>
    </motion.div>
  );
}

export function TechnicalSkills() {
  const skillCategories: SkillCategory[] = [
    {
      icon: Code,
      title: "Languages & Frameworks",
      skills: ["C#", ".NET 8", "ASP.NET Core", "ASP.NET MVC", "Blazor", "Serenity Framework"]
    },
    {
      icon: Database,
      title: "Data & Backend",
      skills: ["SQL Server", "MySQL", "Entity Framework", "ADO.NET", "RESTful API", "Web API", "Microservices"]
    },
    {
      icon: Blocks,
      title: "Frontend & Tools",
      skills: ["HTML5", "CSS3", "JavaScript", "Razor Pages", "WPF", "Visual Studio", "Git"]
    },
    {
      icon: Cloud,
      title: "Cloud & DevOps",
      skills: ["Microsoft Azure", "CI/CD", "GitHub Actions", "Azure Pipelines", "Docker"]
    }
  ];

  return (
    <section id="skills" className="relative w-full py-20 md:py-24 px-4 bg-gradient-to-br from-[#0a0a0a] via-[#171717] to-[#0a0a0a] overflow-hidden">
      {/* Animated grid background - similar to About section */}
      <div className="absolute inset-0 opacity-15">
        <svg className="absolute inset-0 w-full h-full">
          <defs>
            <pattern id="skillsGrid" width="50" height="50" patternUnits="userSpaceOnUse">
              <path 
                d="M 50 0 L 0 0 0 50" 
                fill="none" 
                stroke="#059669" 
                strokeWidth="0.5"
                opacity="0.3"
              />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#skillsGrid)" />
        </svg>
      </div>

      {/* Background mesh gradients */}
      <div className="absolute inset-0 opacity-30 pointer-events-none">
        <div className="absolute top-1/4 left-1/3 w-96 h-96 bg-[#059669] rounded-full mix-blend-screen filter blur-[140px]" />
        <div className="absolute bottom-1/4 right-1/3 w-96 h-96 bg-[#d4af37] rounded-full mix-blend-screen filter blur-[140px]" />
      </div>

      <div className="relative z-10 max-w-[1200px] mx-auto">
        {/* Section header */}
        <div className="text-center mb-12 md:mb-16">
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
            Expertise
          </motion.div>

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
              Technical Skills
            </span>
          </motion.h2>
        </div>

        {/* Skills grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {skillCategories.map((category, index) => (
            <SkillCard key={index} category={category} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
}