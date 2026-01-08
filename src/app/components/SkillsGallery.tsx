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
      initial={{ opacity: 0, scale: 0.9, y: 40 }}
      whileInView={{ opacity: 1, scale: 1, y: 0 }}
      viewport={{ once: true, margin: "-100px" }}
      transition={{ 
        duration: 0.6, 
        delay: index * 0.15,
        ease: [0.25, 0.46, 0.45, 0.94]
      }}
      whileHover={{ 
        y: -12, 
        scale: 1.02,
        boxShadow: "0 24px 48px rgba(79, 124, 130, 0.15), 0 16px 32px rgba(147, 177, 181, 0.1)"
      }}
      className="relative group"
    >
      <div className="relative h-full rounded-3xl bg-white backdrop-blur-[16px] border border-[#B8E3E9] p-8 transition-all duration-400 hover:border-[#93B1B5] shadow-lg hover:shadow-xl" style={{ minHeight: '380px' }}>
        {/* Hover gradient overlay */}
        <div className="absolute -inset-[1px] rounded-3xl bg-gradient-to-br from-[#B8E3E9]/0 via-transparent to-[#93B1B5]/0 group-hover:from-[#B8E3E9]/10 group-hover:to-[#93B1B5]/5 -z-10 transition-all duration-400" />
        
        {/* Top corner accent */}
        <div className="absolute top-0 right-0 w-20 h-20 border-t-2 border-r-2 border-[#2D7A8C]/30 opacity-0 group-hover:opacity-100 rounded-tr-3xl transition-opacity duration-400" />
        
        {/* Bottom corner accent */}
        <div className="absolute bottom-0 left-0 w-20 h-20 border-b-2 border-l-2 border-[#2D7A8C]/30 opacity-0 group-hover:opacity-100 rounded-bl-3xl transition-opacity duration-400" />
        
        <div className="flex flex-col h-full space-y-8">
          {/* Icon header */}
          <div className="flex flex-col items-center space-y-4">
            {/* Icon */}
            <div className="relative">
              <div className="relative w-16 h-16 rounded-2xl bg-gradient-to-br from-[#2D7A8C] to-[#4F7C82] flex items-center justify-center border-2 border-[#93B1B5]/40 group-hover:border-[#2D7A8C] transition-all duration-400">
                <Icon className="w-8 h-8 text-white transition-colors duration-400" strokeWidth={2} />
              </div>
              {/* Icon glow */}
              <div className="absolute inset-0 rounded-2xl bg-[#2D7A8C] opacity-0 group-hover:opacity-30 blur-2xl transition-opacity duration-400" />
            </div>
            
            {/* Category title */}
            <h3 className="relative text-center">
              <span className="text-[#0B2E33] group-hover:text-[#2D7A8C] transition-all duration-400" style={{ fontSize: '24px', fontWeight: 'bold', lineHeight: '1.3' }}>
                {category.title}
              </span>
            </h3>
          </div>

          {/* Skills pills */}
          <div className="flex flex-wrap gap-3 justify-center">
            {category.skills.map((skill, skillIndex) => (
              <motion.span
                key={skillIndex}
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ 
                  duration: 0.3, 
                  delay: index * 0.15 + skillIndex * 0.05 
                }}
                whileHover={{ 
                  scale: 1.05,
                  backgroundColor: "rgba(45, 122, 140, 0.15)"
                }}
                className="inline-flex items-center px-4 py-2 rounded-full bg-[#F0F4F8] border border-[#B8E3E9] text-[#4F7C82] transition-all duration-200 hover:border-[#2D7A8C] hover:text-[#2D7A8C] cursor-default"
                style={{ fontSize: '14px', fontWeight: '500' }}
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

export function SkillsGallery() {
  const categories: SkillCategory[] = [
    {
      icon: Code,
      title: "Backend Development",
      skills: [".NET Core", "C#", "ASP.NET", "Entity Framework", "SignalR", "Web API"]
    },
    {
      icon: Database,
      title: "Databases & Storage",
      skills: ["SQL Server", "PostgreSQL", "MongoDB", "Redis", "Azure Storage"]
    },
    {
      icon: Cloud,
      title: "Cloud & DevOps",
      skills: ["Azure", "Docker", "Kubernetes", "CI/CD", "GitHub Actions", "Azure DevOps"]
    },
    {
      icon: Blocks,
      title: "Architecture & Design",
      skills: ["Microservices", "Clean Architecture", "DDD", "CQRS", "Event-Driven", "Design Patterns"]
    }
  ];

  return (
    <section id="skills" className="relative w-full py-32 px-4 bg-gradient-to-br from-white via-[#F0F4F8] to-white overflow-hidden">
      {/* Enhanced background elements */}
      <div className="absolute inset-0 overflow-hidden opacity-20">
        <div className="absolute top-1/4 right-1/5 w-[700px] h-[700px] bg-[#B8E3E9] rounded-full mix-blend-multiply filter blur-[180px]" />
        <div className="absolute bottom-1/4 left-1/5 w-[600px] h-[600px] bg-[#93B1B5] rounded-full mix-blend-multiply filter blur-[160px]" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-[#2D7A8C] rounded-full mix-blend-multiply filter blur-[200px] opacity-10" />
      </div>

      <div className="relative z-10 max-w-[1440px] mx-auto">
        {/* Section Heading */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="text-center mb-20"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="inline-block mb-4"
          >
            <span 
              className="px-4 py-2 rounded-full bg-[#2D7A8C]/10 border border-[#B8E3E9] text-[#2D7A8C]"
              style={{ fontSize: '13px', fontWeight: '600', letterSpacing: '0.1em', textTransform: 'uppercase' }}
            >
              Technical Expertise
            </span>
          </motion.div>
          
          <h2 
            className="text-[#0B2E33] mb-6"
            style={{ fontSize: '56px', fontWeight: 'bold', lineHeight: '1.2', letterSpacing: '-0.02em' }}
          >
            Skills & Technologies
          </h2>
          
          <p 
            className="text-[#4F7C82] max-w-[700px] mx-auto"
            style={{ fontSize: '18px', lineHeight: '1.8', fontWeight: '400' }}
          >
            A comprehensive toolkit for building modern, scalable applications
          </p>
        </motion.div>

        {/* Skills Grid - 4 columns */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {categories.map((category, index) => (
            <SkillCard key={index} category={category} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
}