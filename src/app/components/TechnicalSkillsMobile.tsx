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
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.6, delay: index * 0.1 }}
      className="relative group"
    >
      <div className="relative h-full rounded-xl bg-white/10 backdrop-blur-xl border border-white/20 p-5 transition-all duration-300">
        {/* Hover gradient overlay */}
        <div className="absolute -inset-[1px] rounded-xl bg-gradient-to-br from-[#6366f1]/0 via-transparent to-[#4338ca]/0 group-hover:from-[#6366f1]/30 group-hover:to-[#4338ca]/30 -z-10 transition-all duration-300" />
        
        <div className="flex flex-col h-full space-y-4">
          {/* Card header */}
          <div className="flex flex-col items-center text-center space-y-2.5">
            {/* Icon */}
            <div className="relative">
              <div className="relative w-10 h-10 rounded-lg bg-[#6366f1]/20 flex items-center justify-center border border-[#6366f1]/30 group-hover:border-[#6366f1]/50 transition-all duration-300">
                <Icon className="w-5 h-5 text-[#818cf8] group-hover:text-[#6366f1] transition-colors duration-300" strokeWidth={2} />
              </div>
              {/* Icon glow */}
              <div className="absolute inset-0 rounded-lg bg-[#6366f1] opacity-0 group-hover:opacity-20 blur-lg transition-opacity duration-300" />
            </div>
            
            {/* Category title */}
            <h3 className="text-white" style={{ fontSize: '17px', fontWeight: 'bold', lineHeight: '1.3' }}>
              {category.title}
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
                className="inline-flex items-center px-2.5 py-1 rounded-full bg-[#818cf8]/20 border border-[#818cf8]/30 text-white/90 transition-all duration-200"
                style={{ fontSize: '11px', fontWeight: '500' }}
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

/**
 * Mobile-optimized Technical Skills section (375px viewport)
 * This component demonstrates the stacked card layout for mobile devices
 */
export function TechnicalSkillsMobile() {
  const categories: SkillCategory[] = [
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
    <section className="relative w-[375px] h-auto py-12 px-6 bg-gradient-to-br from-[#0a0b1e] via-[#1a1b3e] to-[#0f1035]">
      {/* Background decorative elements */}
      <div className="absolute inset-0 opacity-20 pointer-events-none">
        <div className="absolute top-20 left-10 w-48 h-48 bg-[#6366f1] rounded-full mix-blend-multiply filter blur-[80px] animate-blob" />
        <div className="absolute bottom-40 right-10 w-48 h-48 bg-[#4338ca] rounded-full mix-blend-multiply filter blur-[80px] animate-blob animation-delay-2000" />
      </div>

      <div className="relative z-10">
        {/* Section header */}
        <div className="text-center mb-8">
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
            Expertise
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
            Technical Skills
          </motion.h2>
        </div>

        {/* Skills grid - stacked vertically */}
        <div className="grid grid-cols-1 gap-4">
          {categories.map((category, index) => (
            <SkillCard key={index} category={category} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
}
