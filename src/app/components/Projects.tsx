import { motion, AnimatePresence } from "motion/react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { useState, useEffect } from "react";

interface Project {
  title: string;
  description: string;
  techStack: string[];
  category: string;
}

export function Projects() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [progress, setProgress] = useState(0);

  const projects: Project[] = [
    {
      title: "Inventory Management System",
      description: "Comprehensive inventory tracking solution with real-time stock monitoring, automated reordering, and detailed reporting capabilities for enterprise-level operations.",
      techStack: [".NET Core", "SQL Server", "Entity Framework", "Blazor"],
      category: "Enterprise System"
    },
    {
      title: "UserNova",
      description: "Modern user management platform featuring role-based access control, activity logging, and seamless integration with existing authentication systems.",
      techStack: [".NET 8", "ASP.NET Core", "Identity", "PostgreSQL"],
      category: "Authentication System"
    },
    {
      title: "Mini Account Management",
      description: "Lightweight accounting solution for small businesses with invoice generation, expense tracking, and financial reporting modules.",
      techStack: ["ASP.NET", "SQL Server", "RDLC Reports", "jQuery"],
      category: "Financial System"
    },
    {
      title: "SDF ERP System",
      description: "Full-featured ERP platform with integrated HR, Payroll, Leave Management, and Gratuity modules built on Clean Architecture principles.",
      techStack: [".NET 8", "Entity Framework", "SQL Server", "RDLC"],
      category: "ERP Solution"
    },
    {
      title: "DSK MIS",
      description: "Management Information System for donor tracking, fund allocation analysis, and comprehensive impact reporting with advanced analytics.",
      techStack: ["Web API", "Azure", "SQL Server", "Power BI"],
      category: "MIS Platform"
    },
    {
      title: "Intern Management System",
      description: "Complete internship lifecycle management with application tracking, performance evaluation, and automated documentation generation.",
      techStack: [".NET Core", "Blazor", "SQL Server", "SignalR"],
      category: "HR System"
    }
  ];

  const totalProjects = projects.length;

  // Auto-scroll effect
  useEffect(() => {
    if (isPaused) {
      setProgress(0);
      return;
    }

    const interval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          setCurrentIndex((current) => (current + 1) % totalProjects);
          return 0;
        }
        return prev + 2; // Progress every 100ms (2% of 5000ms)
      });
    }, 100);

    return () => clearInterval(interval);
  }, [isPaused, totalProjects]);

  const goToNext = () => {
    setCurrentIndex((current) => (current + 1) % totalProjects);
    setProgress(0);
  };

  const goToPrevious = () => {
    setCurrentIndex((current) => (current - 1 + totalProjects) % totalProjects);
    setProgress(0);
  };

  // Calculate visible cards based on screen size
  const getVisibleCards = () => {
    if (typeof window === 'undefined') return 3;
    const width = window.innerWidth;
    if (width < 768) return 1; // Mobile
    if (width < 1024) return 2; // Tablet
    return 3; // Desktop
  };

  const [visibleCards, setVisibleCards] = useState(3);

  useEffect(() => {
    const handleResize = () => setVisibleCards(getVisibleCards());
    handleResize();
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const getVisibleProjects = () => {
    const visible = [];
    for (let i = 0; i < visibleCards; i++) {
      visible.push(projects[(currentIndex + i) % totalProjects]);
    }
    return visible;
  };

  return (
    <section id="projects" className="relative w-full py-32 px-4 bg-gradient-to-br from-white via-[#F0F4F8] to-white overflow-hidden">
      {/* Background decorative blobs */}
      <div className="absolute inset-0 opacity-20">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-[#B8E3E9] rounded-full mix-blend-multiply filter blur-[160px]" />
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-[#93B1B5] rounded-full mix-blend-multiply filter blur-[160px]" />
      </div>

      <div className="relative z-10 max-w-[1440px] mx-auto">
        {/* Section header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 
            className="text-[#0B2E33]"
            style={{ fontSize: '48px', fontWeight: 'bold', lineHeight: '1.3' }}
          >
            Featured Projects
          </h2>
          <p 
            className="text-[#4F7C82] mt-4 max-w-[700px] mx-auto"
            style={{ fontSize: '18px', lineHeight: '1.7' }}
          >
            Showcasing innovative solutions and technical excellence
          </p>
        </motion.div>

        {/* Carousel Container */}
        <div className="relative">
          {/* Cards Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-8">
            <AnimatePresence mode="popLayout">
              {getVisibleProjects().map((project, index) => (
                <motion.div
                  key={`${project.title}-${currentIndex}-${index}`}
                  initial={{ opacity: 0, x: 100 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -100 }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  className="relative group"
                  style={{ width: '100%', maxWidth: '400px', margin: '0 auto' }}
                >
                  {/* Card */}
                  <div 
                    className="relative rounded-2xl bg-white backdrop-blur-xl border-2 border-[#B8E3E9] overflow-hidden transition-all duration-300 hover:border-[#2D7A8C] hover:shadow-2xl shadow-lg"
                    style={{ height: '500px' }}
                  >
                    {/* Decorative gradient overlay */}
                    <div className="absolute -inset-[1px] rounded-2xl bg-gradient-to-br from-[#B8E3E9]/0 via-transparent to-[#93B1B5]/0 group-hover:from-[#B8E3E9]/10 group-hover:to-[#93B1B5]/5 -z-10 transition-all duration-300" />
                    
                    {/* Corner accents */}
                    <div className="absolute top-0 right-0 w-16 h-16 border-t-2 border-r-2 border-[#2D7A8C]/30 opacity-0 group-hover:opacity-100 rounded-tr-2xl transition-opacity duration-300" />

                    {/* Content */}
                    <div className="p-8 h-full flex flex-col justify-between">
                      <div className="space-y-6">
                        {/* Category badge */}
                        <div className="inline-flex items-center px-4 py-1.5 rounded-full bg-[#2D7A8C]/10 border border-[#B8E3E9]">
                          <span className="text-[#2D7A8C]" style={{ fontSize: '12px', fontWeight: '600', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
                            {project.category}
                          </span>
                        </div>

                        {/* Title */}
                        <h3 className="text-[#0B2E33]" style={{ fontSize: '28px', fontWeight: 'bold', lineHeight: '1.3' }}>
                          {project.title}
                        </h3>

                        {/* Description */}
                        <p className="text-[#4F7C82]" style={{ fontSize: '15px', lineHeight: '1.7' }}>
                          {project.description}
                        </p>
                      </div>

                      {/* Tech stack */}
                      <div className="flex flex-wrap gap-2 pt-4">
                        {project.techStack.map((tech, techIndex) => (
                          <span
                            key={techIndex}
                            className="inline-flex items-center px-3 py-1.5 rounded-full bg-[#F0F4F8] border border-[#B8E3E9] text-[#4F7C82] transition-all duration-200 hover:border-[#2D7A8C] hover:text-[#2D7A8C] hover:bg-[#2D7A8C]/5"
                            style={{ fontSize: '13px', fontWeight: '500' }}
                          >
                            {tech}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </div>

          {/* Navigation Arrows */}
          <div className="flex items-center justify-center gap-6 mb-6">
            <motion.button
              onClick={goToPrevious}
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.95 }}
              className="w-16 h-16 rounded-full bg-gradient-to-br from-[#2D7A8C] to-[#4F7C82] flex items-center justify-center shadow-lg hover:shadow-xl transition-all duration-300"
              aria-label="Previous project"
            >
              <ChevronLeft className="w-8 h-8 text-white" strokeWidth={3} />
            </motion.button>

            <motion.button
              onClick={goToNext}
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.95 }}
              className="w-16 h-16 rounded-full bg-gradient-to-br from-[#2D7A8C] to-[#4F7C82] flex items-center justify-center shadow-lg hover:shadow-xl transition-all duration-300"
              aria-label="Next project"
            >
              <ChevronRight className="w-8 h-8 text-white" strokeWidth={3} />
            </motion.button>
          </div>

          {/* Auto-scroll Progress Bar */}
          <div className="max-w-md mx-auto">
            <div className="h-1 bg-[#B8E3E9]/30 rounded-full overflow-hidden">
              <motion.div
                className="h-full bg-[#2D7A8C]"
                initial={{ width: '0%' }}
                animate={{ width: `${progress}%` }}
                transition={{ duration: 0.1 }}
              />
            </div>
            <div className="flex justify-center gap-2 mt-4">
              {projects.map((_, index) => (
                <button
                  key={index}
                  onClick={() => {
                    setCurrentIndex(index);
                    setProgress(0);
                  }}
                  className={`w-2 h-2 rounded-full transition-all duration-300 ${
                    index === currentIndex 
                      ? 'bg-[#2D7A8C] w-8' 
                      : 'bg-[#93B1B5]/40 hover:bg-[#93B1B5]'
                  }`}
                  aria-label={`Go to project ${index + 1}`}
                />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}