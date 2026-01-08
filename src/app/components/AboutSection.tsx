import { motion } from "motion/react";
import { User, Code, Terminal, Layers, Database } from "lucide-react";

export function AboutSection() {
  const stats = [
    { value: "5+", label: "Years Experience" },
    { value: "50+", label: "Projects Completed" },
    { value: "30+", label: "Happy Clients" },
    { value: "15+", label: "Technologies" }
  ];

  return (
    <section id="about" className="relative w-full py-32 px-4 bg-gradient-to-br from-[#F0F4F8] via-white to-[#F0F4F8] overflow-hidden">
      {/* Background elements */}
      <div className="absolute inset-0 opacity-20">
        <div className="absolute top-1/3 left-1/4 w-[500px] h-[500px] bg-[#B8E3E9] rounded-full mix-blend-multiply filter blur-[160px]" />
        <div className="absolute bottom-1/3 right-1/4 w-[500px] h-[500px] bg-[#93B1B5] rounded-full mix-blend-multiply filter blur-[160px]" />
      </div>

      <div className="relative z-10 max-w-[1440px] mx-auto">
        {/* Section Heading */}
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
            About Me
          </h2>
          <p 
            className="text-[#4F7C82] mt-4 max-w-[700px] mx-auto"
            style={{ fontSize: '18px', lineHeight: '1.7' }}
          >
            Passionate about building scalable solutions that make a difference
          </p>
        </motion.div>

        {/* Main Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-16">
          {/* LEFT: Bio Card */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="bg-white rounded-2xl border border-[#B8E3E9] p-8 shadow-lg hover:shadow-xl transition-shadow duration-300"
          >
            <div className="space-y-6">
              <div className="flex items-center gap-4">
                <div className="w-16 h-16 rounded-xl bg-gradient-to-br from-[#2D7A8C] to-[#4F7C82] flex items-center justify-center">
                  <User className="w-8 h-8 text-white" strokeWidth={2} />
                </div>
                <div>
                  <h3 
                    className="text-[#0B2E33]"
                    style={{ fontSize: '24px', fontWeight: 'bold' }}
                  >
                    Who I Am
                  </h3>
                  <p 
                    className="text-[#4F7C82]"
                    style={{ fontSize: '14px' }}
                  >
                    Software Engineer
                  </p>
                </div>
              </div>

              <p 
                className="text-[#4F7C82]"
                style={{ fontSize: '16px', lineHeight: '1.7' }}
              >
                I'm a passionate .NET Software Engineer with over 5 years of experience in designing and developing enterprise-level applications. My expertise lies in creating scalable, maintainable, and high-performance solutions using modern technologies.
              </p>

              <p 
                className="text-[#4F7C82]"
                style={{ fontSize: '16px', lineHeight: '1.7' }}
              >
                I specialize in full-stack development with .NET Core, Azure cloud services, and modern frontend frameworks. I'm committed to writing clean code, following best practices, and continuously learning new technologies to stay ahead in this ever-evolving field.
              </p>

              <div className="flex flex-wrap gap-3 pt-4">
                {["Problem Solver", "Team Player", "Quick Learner", "Detail-Oriented"].map((trait, index) => (
                  <span
                    key={index}
                    className="px-4 py-2 rounded-full bg-[#B8E3E9]/20 border border-[#B8E3E9] text-[#2D7A8C]"
                    style={{ fontSize: '13px', fontWeight: '600' }}
                  >
                    {trait}
                  </span>
                ))}
              </div>
            </div>
          </motion.div>

          {/* RIGHT: What I Do Card */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="bg-white rounded-2xl border border-[#B8E3E9] p-8 shadow-lg hover:shadow-xl transition-shadow duration-300"
          >
            <div className="space-y-6">
              <div className="flex items-center gap-4">
                <div className="w-16 h-16 rounded-xl bg-gradient-to-br from-[#2D7A8C] to-[#4F7C82] flex items-center justify-center">
                  <Code className="w-8 h-8 text-white" strokeWidth={2} />
                </div>
                <div>
                  <h3 
                    className="text-[#0B2E33]"
                    style={{ fontSize: '24px', fontWeight: 'bold' }}
                  >
                    What I Do
                  </h3>
                  <p 
                    className="text-[#4F7C82]"
                    style={{ fontSize: '14px' }}
                  >
                    My Expertise
                  </p>
                </div>
              </div>

              <div className="space-y-4">
                {[
                  { icon: Terminal, title: "Backend Development", desc: "Building robust APIs and services with .NET Core, Entity Framework, and SQL Server" },
                  { icon: Layers, title: "Cloud Architecture", desc: "Designing scalable solutions on Azure with microservices and serverless patterns" },
                  { icon: Database, title: "Database Design", desc: "Creating optimized database schemas and writing efficient queries for performance" }
                ].map((item, index) => {
                  const Icon = item.icon;
                  return (
                    <div key={index} className="flex gap-4">
                      <div className="w-12 h-12 rounded-lg bg-[#B8E3E9]/20 border border-[#B8E3E9] flex items-center justify-center flex-shrink-0">
                        <Icon className="w-6 h-6 text-[#2D7A8C]" strokeWidth={2} />
                      </div>
                      <div>
                        <h4 
                          className="text-[#0B2E33]"
                          style={{ fontSize: '16px', fontWeight: '700' }}
                        >
                          {item.title}
                        </h4>
                        <p 
                          className="text-[#4F7C82]"
                          style={{ fontSize: '14px', lineHeight: '1.6' }}
                        >
                          {item.desc}
                        </p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </motion.div>
        </div>

        {/* Stats Grid */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="grid grid-cols-2 md:grid-cols-4 gap-6"
        >
          {stats.map((stat, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: 0.1 * index }}
              whileHover={{ y: -4 }}
              className="bg-white rounded-2xl border border-[#B8E3E9] p-8 text-center shadow-lg hover:shadow-xl transition-all duration-300"
            >
              <div 
                className="text-[#2D7A8C]"
                style={{ fontSize: '48px', fontWeight: 'bold', lineHeight: '1' }}
              >
                {stat.value}
              </div>
              <div 
                className="text-[#4F7C82] mt-2"
                style={{ fontSize: '14px', fontWeight: '600', letterSpacing: '0.05em', textTransform: 'uppercase' }}
              >
                {stat.label}
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}