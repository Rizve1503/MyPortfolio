import { motion } from "motion/react";
import { ExternalLink, Github } from "lucide-react";
import { ImageWithFallback } from "./figma/ImageWithFallback";

interface Project {
  title: string;
  type: string;
  description: string;
  techStack: string[];
  links: {
    github?: string;
    demo?: string;
  };
  thumbnail: string;
}

interface ProjectCardProps {
  project: Project;
  index: number;
}

function ProjectCard({ project, index }: ProjectCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.6, delay: index * 0.1 }}
      className="relative group"
    >
      <div className="relative h-full rounded-xl bg-white/10 backdrop-blur-xl border border-white/20 overflow-hidden transition-all duration-300">
        {/* Decorative gradient overlay */}
        <div className="absolute -inset-[1px] rounded-xl bg-gradient-to-br from-[#6366f1]/0 via-transparent to-[#4338ca]/0 group-hover:from-[#6366f1]/30 group-hover:to-[#4338ca]/30 -z-10 transition-all duration-300" />
        
        {/* Thumbnail */}
        <div className="relative aspect-video overflow-hidden rounded-t-xl bg-gradient-to-br from-[#6366f1]/20 to-[#4338ca]/20">
          <ImageWithFallback
            src={project.thumbnail}
            alt={project.title}
            className="w-full h-full object-cover"
          />
          
          {/* Gradient overlay on thumbnail */}
          <div className="absolute inset-0 bg-gradient-to-t from-[#0a0b1e]/60 via-transparent to-transparent opacity-60" />
          
          {/* Type badge */}
          <div className="absolute top-3 right-3 px-2.5 py-1 rounded-full bg-[#6366f1]/80 backdrop-blur-sm border border-[#818cf8]/50">
            <span className="text-white" style={{ fontSize: '10px', fontWeight: '600' }}>
              {project.type}
            </span>
          </div>
        </div>

        {/* Content */}
        <div className="p-5 space-y-3">
          {/* Title */}
          <h3 className="text-white" style={{ fontSize: '19px', fontWeight: 'bold', lineHeight: '1.3' }}>
            {project.title}
          </h3>

          {/* Description */}
          <p 
            className="text-white/80 line-clamp-3" 
            style={{ fontSize: '13px', lineHeight: '1.6' }}
          >
            {project.description}
          </p>

          {/* Tech stack pills */}
          <div className="flex flex-wrap gap-1.5">
            {project.techStack.map((tech, techIndex) => (
              <motion.span
                key={techIndex}
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ 
                  duration: 0.3, 
                  delay: index * 0.1 + techIndex * 0.05 
                }}
                className="inline-flex items-center px-2.5 py-0.5 rounded-full bg-[#818cf8]/20 border border-[#818cf8]/30 text-white/80"
                style={{ fontSize: '10px', fontWeight: '500' }}
              >
                {tech}
              </motion.span>
            ))}
          </div>

          {/* Action buttons */}
          <div className="flex items-center gap-2 pt-1">
            {project.links.demo && (
              <a
                href={project.links.demo}
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-lg bg-[#6366f1] hover:bg-[#4f46e5] text-white transition-all duration-200 shadow-lg shadow-[#6366f1]/30"
                style={{ fontSize: '12px', fontWeight: '600' }}
              >
                <span>Live Demo</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            )}
            
            {project.links.github && (
              <a
                href={project.links.github}
                target="_blank"
                rel="noopener noreferrer"
                className={`${project.links.demo ? '' : 'flex-1'} inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-lg bg-white/10 hover:bg-white/20 border border-white/20 hover:border-white/30 text-white transition-all duration-200`}
                style={{ fontSize: '12px', fontWeight: '600' }}
              >
                <Github className="w-3.5 h-3.5" />
                {!project.links.demo && <span>View Code</span>}
              </a>
            )}
          </div>
        </div>
      </div>
    </motion.div>
  );
}

/**
 * Mobile-optimized Projects section (375px viewport)
 * This component demonstrates the stacked card layout for mobile devices
 */
export function ProjectsMobile() {
  const projects: Project[] = [
    {
      title: "Inventory Management System",
      type: "Enterprise Web Application",
      description: "Production-grade inventory system built with Clean Architecture (Domain/Application/Web layers). Features custom fields engine, ID generator, and role-based access.",
      techStack: [".NET 8", "ASP.NET Core MVC", "Entity Framework Core", "SQL Server"],
      links: {
        github: "#"
      },
      thumbnail: "https://images.unsplash.com/photo-1759752394755-1241472b589d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxkYXNoYm9hcmQlMjBhbmFseXRpY3MlMjBpbnRlcmZhY2V8ZW58MXx8fHwxNzY3NDMyMzE0fDA&ixlib=rb-4.1.0&q=80&w=1080"
    },
    {
      title: "UserNova",
      type: "User Management System",
      description: "Full-stack user management with secure authentication, admin panel, and CRUD operations. Deployed with live demo.",
      techStack: ["ASP.NET Core", "SQL Server", "Bootstrap"],
      links: {
        demo: "#",
        github: "#"
      },
      thumbnail: "https://images.unsplash.com/photo-1631006732121-a6da2f4864d3?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhZG1pbiUyMHBhbmVsJTIwaW50ZXJmYWNlfGVufDF8fHx8MTc2NzUwODQ4MHww&ixlib=rb-4.1.0&q=80&w=1080"
    },
    {
      title: "Mini Account Management",
      type: "Financial System",
      description: "Stored-procedure-driven architecture for robust financial data handling with database-level business logic.",
      techStack: ["ASP.NET Core Razor Pages", "SQL Server"],
      links: {
        github: "#"
      },
      thumbnail: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmaW5hbmNpYWwlMjBkYXNoYm9hcmQlMjBjaGFydHN8ZW58MXx8fHwxNzY3NTA4NDgwfDA&ixlib=rb-4.1.0&q=80&w=1080"
    }
  ];

  return (
    <section className="relative w-[375px] h-auto py-12 px-6 bg-gradient-to-br from-[#0a0b1e] via-[#1a1b3e] to-[#0f1035]">
      {/* Background decorative elements */}
      <div className="absolute inset-0 opacity-20 pointer-events-none">
        <div className="absolute top-20 left-10 w-48 h-48 bg-[#6366f1] rounded-full mix-blend-multiply filter blur-[80px]" />
        <div className="absolute bottom-40 right-10 w-48 h-48 bg-[#4338ca] rounded-full mix-blend-multiply filter blur-[80px]" />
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
            Portfolio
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
            Featured Projects
          </motion.h2>
        </div>

        {/* Projects grid - stacked vertically */}
        <div className="grid grid-cols-1 gap-6">
          {projects.map((project, index) => (
            <ProjectCard key={index} project={project} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
}
