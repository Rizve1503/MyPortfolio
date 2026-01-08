import { motion, AnimatePresence } from "motion/react";
import { useState, useEffect } from "react";
import { Menu, X } from "lucide-react";

export function Navigation() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("home");

  useEffect(() => {
    const handleScroll = () => {
      const sections = ["home", "about", "skills", "experience", "projects", "education", "contact"];
      const scrollPosition = window.scrollY + 200;

      for (const section of sections) {
        const element = document.getElementById(section);
        if (element) {
          const { offsetTop, offsetHeight } = element;
          if (scrollPosition >= offsetTop && scrollPosition < offsetTop + offsetHeight) {
            setActiveSection(section);
            break;
          }
        }
      }
    };

    window.addEventListener("scroll", handleScroll);
    handleScroll(); // Initial check
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navItems = [
    { label: "Home", id: "home" },
    { label: "About", id: "about" },
    { label: "Skills", id: "skills" },
    { label: "Experience", id: "experience" },
    { label: "Projects", id: "projects" },
    { label: "Education", id: "education" },
    { label: "Contact", id: "contact" }
  ];

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      const offset = 80;
      const elementPosition = element.getBoundingClientRect().top + window.pageYOffset;
      window.scrollTo({ top: elementPosition - offset, behavior: "smooth" });
    }
    setIsMobileMenuOpen(false);
    setActiveSection(id);
  };

  return (
    <>
      {/* Desktop & Mobile Navigation Bar */}
      <motion.nav
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.5 }}
        className="fixed top-0 left-0 right-0 z-50 bg-white/95 backdrop-blur-md border-b border-[#B8E3E9]"
        style={{ height: '80px' }}
      >
        <div className="max-w-[1440px] mx-auto px-6 h-full">
          <div className="flex items-center justify-between h-full">
            {/* LEFT: Logo */}
            <motion.button
              onClick={() => scrollToSection("home")}
              className="flex items-center gap-3 group flex-shrink-0"
              whileHover={{ scale: 1.05 }}
              transition={{ duration: 0.2 }}
            >
              {/* Circle with "RA" monogram */}
              <div className="w-12 h-12 rounded-full border-2 border-[#2D7A8C] flex items-center justify-center bg-white">
                <span 
                  className="text-[#2D7A8C]"
                  style={{ fontSize: '16px', fontWeight: 'bold', letterSpacing: '0.02em' }}
                >
                  RA
                </span>
              </div>
              
              {/* Name text */}
              <span 
                className="text-[#0B2E33] hidden md:block"
                style={{ fontSize: '18px', fontWeight: '600', letterSpacing: '0.02em' }}
              >
                Rizve Ahmad
              </span>
            </motion.button>

            {/* RIGHT: Desktop Menu Items */}
            <nav className="hidden md:flex items-center" style={{ gap: '40px' }}>
              {navItems.map((item) => {
                const isActive = activeSection === item.id;
                return (
                  <button
                    key={item.id}
                    onClick={() => scrollToSection(item.id)}
                    className="relative flex-shrink-0"
                    style={{ padding: '0', margin: '0' }}
                  >
                    <span 
                      className={`transition-colors duration-200 ${
                        isActive 
                          ? "text-[#2D7A8C]" 
                          : "text-[#4F7C82] hover:text-[#2D7A8C]"
                      }`}
                      style={{ 
                        fontSize: '13px', 
                        fontWeight: '600',
                        textTransform: 'uppercase',
                        letterSpacing: '0.02em',
                        whiteSpace: 'nowrap',
                        display: 'inline-block'
                      }}
                    >
                      {item.label}
                    </span>
                    
                    {/* Active underline - 2px */}
                    {isActive && (
                      <motion.div
                        layoutId="activeUnderline"
                        className="absolute left-0 right-0 bg-[#2D7A8C]"
                        style={{ height: '2px', bottom: '-6px' }}
                        transition={{ duration: 0.2, ease: "easeInOut" }}
                      />
                    )}
                  </button>
                );
              })}
            </nav>

            {/* Mobile Hamburger Button */}
            <motion.button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="md:hidden p-2 rounded-lg"
              whileTap={{ scale: 0.95 }}
              aria-label="Toggle menu"
            >
              {isMobileMenuOpen ? (
                <X className="w-7 h-7 text-[#2D7A8C]" strokeWidth={2.5} />
              ) : (
                <Menu className="w-7 h-7 text-[#2D7A8C]" strokeWidth={2.5} />
              )}
            </motion.button>
          </div>
        </div>
      </motion.nav>

      {/* Mobile Menu - Full Screen Slide-in from Right */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ duration: 0.3, ease: "easeInOut" }}
            className="fixed top-0 right-0 bottom-0 z-[60] w-full bg-white md:hidden"
          >
            {/* Close Button - Top Right */}
            <div className="absolute top-6 right-6">
              <motion.button
                onClick={() => setIsMobileMenuOpen(false)}
                className="p-2 rounded-lg"
                whileTap={{ scale: 0.95 }}
                aria-label="Close menu"
              >
                <X className="w-8 h-8 text-[#2D7A8C]" strokeWidth={2.5} />
              </motion.button>
            </div>

            {/* Menu Items - Centered Vertically */}
            <div className="flex flex-col items-center justify-center h-full px-8" style={{ gap: '24px' }}>
              {navItems.map((item, index) => {
                const isActive = activeSection === item.id;
                return (
                  <motion.button
                    key={item.id}
                    onClick={() => scrollToSection(item.id)}
                    initial={{ opacity: 0, x: 50 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.3, delay: 0.1 + index * 0.05 }}
                    className="relative w-full max-w-[300px]"
                  >
                    <span 
                      className={`block text-center transition-colors duration-300 ${
                        isActive 
                          ? "text-[#2D7A8C]" 
                          : "text-[#4F7C82]"
                      }`}
                      style={{ 
                        fontSize: '20px', 
                        fontWeight: '600',
                        textTransform: 'uppercase',
                        letterSpacing: '0.08em'
                      }}
                    >
                      {item.label}
                    </span>
                    
                    {/* Active indicator */}
                    {isActive && (
                      <motion.div
                        className="absolute -bottom-2 left-1/2 -translate-x-1/2 w-12 bg-[#2D7A8C]"
                        style={{ height: '2px' }}
                        initial={{ scaleX: 0 }}
                        animate={{ scaleX: 1 }}
                        transition={{ duration: 0.3 }}
                      />
                    )}
                  </motion.button>
                );
              })}
            </div>

            {/* Decorative Elements */}
            <div className="absolute inset-0 pointer-events-none overflow-hidden">
              <div className="absolute top-1/4 left-1/4 w-64 h-64 bg-[#B8E3E9] rounded-full mix-blend-multiply filter blur-[120px] opacity-30" />
              <div className="absolute bottom-1/4 right-1/4 w-64 h-64 bg-[#93B1B5] rounded-full mix-blend-multiply filter blur-[120px] opacity-30" />
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}