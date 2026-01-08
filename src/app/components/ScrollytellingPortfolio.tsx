import { Scene3D } from './Scene3D';

export function ScrollytellingPortfolio() {
  return (
    <div className="relative min-h-screen">
      {/* Fixed 3D Canvas */}
      <Scene3D />

      {/* Scrollable Content */}
      <div className="scroll-container relative z-20">
        {/* Hero Section */}
        <section className="min-h-screen flex items-center justify-start px-12 md:px-24 bg-gradient-to-br from-[#0B2E33] via-[#0B2E33] to-[#0B2E33]">
          <div className="max-w-2xl">
            <h1 className="text-6xl md:text-8xl font-bold mb-6 bg-gradient-to-r from-[#93B1B5] to-[#B8E3E9] bg-clip-text text-transparent">
              Rizve Ahmad
            </h1>
            <p className="text-2xl md:text-3xl text-[#93B1B5] mb-4">
              .NET Software Engineer
            </p>
            <p className="text-lg text-white/70">
              Crafting elegant solutions with cutting-edge technology
            </p>
          </div>
        </section>

        {/* About Section */}
        <section className="min-h-screen flex items-center justify-start px-12 md:px-24 bg-gradient-to-br from-[#0B2E33] via-[#0B2E33]/50 to-[#0B2E33]">
          <div className="max-w-xl">
            <h2 className="text-4xl md:text-5xl font-bold mb-6 text-white">
              About Me
            </h2>
            <p className="text-lg text-white/80 leading-relaxed mb-4">
              Passionate .NET Software Engineer with expertise in building scalable enterprise solutions.
              Specialized in ERP systems, backend architecture, and modern web technologies.
            </p>
            <p className="text-lg text-white/80 leading-relaxed">
              Currently architecting cutting-edge solutions at NanoSoft, focusing on HR/Payroll modules
              and donor management systems.
            </p>
          </div>
        </section>

        {/* Skills Section */}
        <section className="min-h-screen flex items-center justify-center px-12 md:px-24 bg-gradient-to-br from-[#0B2E33] via-[#4F7C82]/10 to-[#0B2E33]">
          <div className="max-w-4xl text-center">
            <h2 className="text-4xl md:text-5xl font-bold mb-12 text-white">
              Technical Skills
            </h2>
            <div className="grid grid-cols-2 md:grid-cols-3 gap-6">
              {['.NET 8', 'Entity Framework', 'SQL Server', 'Azure', 'ASP.NET Core', 'Blazor', 'Web API', 'RDLC', 'WPF'].map((skill) => (
                <div
                  key={skill}
                  className="p-6 rounded-xl bg-[rgba(79,124,130,0.08)] backdrop-blur-xl border border-[#93B1B5]/30 hover:border-[#93B1B5] transition-all duration-300"
                >
                  <p className="text-lg font-semibold text-[#93B1B5]">{skill}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Experience Section */}
        <section className="min-h-screen flex items-center justify-end px-12 md:px-24 bg-gradient-to-br from-[#0B2E33] via-[#0B2E33]/50 to-[#0B2E33]">
          <div className="max-w-xl">
            <h2 className="text-4xl md:text-5xl font-bold mb-8 text-white">
              Work Experience
            </h2>
            <div className="space-y-6">
              <div className="p-6 rounded-xl bg-[rgba(79,124,130,0.08)] backdrop-blur-xl border border-[#93B1B5]/20">
                <p className="text-sm text-[#B8E3E9] mb-2">May 2024 – Present</p>
                <h3 className="text-2xl font-bold text-white mb-2">Software Engineer</h3>
                <p className="text-lg text-[#93B1B5] mb-3">NanoSoft</p>
                <p className="text-white/80">
                  Leading development of SDF ERP System—architected Gratuity Module in .NET 8,
                  enhanced HR/Payroll modules, developed Leave & Attendance dashboards.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Projects Section */}
        <section className="min-h-screen flex items-center justify-center px-12 md:px-24 bg-gradient-to-br from-[#0B2E33] via-[#93B1B5]/5 to-[#0B2E33]">
          <div className="max-w-3xl">
            <h2 className="text-4xl md:text-5xl font-bold mb-12 text-center text-white">
              Featured Projects
            </h2>
            <div className="space-y-8">
              <div className="p-8 rounded-2xl bg-[rgba(79,124,130,0.08)] backdrop-blur-xl border-2 border-[#93B1B5]/40">
                <h3 className="text-2xl font-bold text-[#B8E3E9] mb-3">SDF ERP System</h3>
                <p className="text-white/80 mb-4">
                  Comprehensive enterprise resource planning solution with advanced HR, Payroll,
                  and Leave Management modules built with .NET 8 and Entity Framework.
                </p>
                <div className="flex flex-wrap gap-2">
                  {['.NET 8', 'Entity Framework', 'SQL Server', 'RDLC'].map((tech) => (
                    <span
                      key={tech}
                      className="px-3 py-1 rounded-full bg-[#0B2E33]/30 border border-[#4F7C82]/30 text-[#93B1B5] text-sm"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              <div className="p-8 rounded-2xl bg-[rgba(79,124,130,0.08)] backdrop-blur-xl border-2 border-[#93B1B5]/40">
                <h3 className="text-2xl font-bold text-[#B8E3E9] mb-3">DSK MIS Backend</h3>
                <p className="text-white/80 mb-4">
                  Backend system for donor tracking and impact analysis with robust API architecture
                  and advanced reporting capabilities.
                </p>
                <div className="flex flex-wrap gap-2">
                  {['Web API', 'Azure', 'SQL Server'].map((tech) => (
                    <span
                      key={tech}
                      className="px-3 py-1 rounded-full bg-[#0B2E33]/30 border border-[#4F7C82]/30 text-[#93B1B5] text-sm"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Education Section */}
        <section className="min-h-screen flex items-center justify-start px-12 md:px-24 bg-gradient-to-br from-[#0B2E33] via-[#0B2E33]/50 to-[#4F7C82]/10">
          <div className="max-w-2xl">
            <h2 className="text-4xl md:text-5xl font-bold mb-8 text-white">
              Education & Certifications
            </h2>
            <div className="space-y-6">
              <div className="p-8 rounded-2xl bg-[rgba(79,124,130,0.08)] backdrop-blur-xl border-2 border-[#93B1B5]">
                <h3 className="text-2xl font-bold text-white mb-2">
                  B.Sc. Computer Science & Engineering
                </h3>
                <p className="text-xl text-[#93B1B5] mb-4">Northern University Bangladesh</p>
                <div className="flex gap-3">
                  <span className="px-4 py-2 rounded-full bg-[#0B2E33] border border-[#93B1B5]/40 text-[#B8E3E9]">
                    Class of 2024
                  </span>
                  <span className="px-4 py-2 rounded-full bg-[#0B2E33] border border-[#93B1B5]/40 text-[#B8E3E9]">
                    CGPA: 3.53/4.00
                  </span>
                </div>
              </div>

              <div className="p-6 rounded-xl bg-[rgba(79,124,130,0.08)] backdrop-blur-xl border border-[#4F7C82]/50">
                <h4 className="text-lg font-bold text-white mb-1">
                  Commercial Software Development—C#
                </h4>
                <p className="text-[#93B1B5]">Itransition • September 2025</p>
              </div>
            </div>
          </div>
        </section>

        {/* Contact Section */}
        <section className="min-h-screen flex items-center justify-center px-12 md:px-24 bg-gradient-to-br from-[#0B2E33] via-[#0B2E33] to-[#4F7C82]/20">
          <div className="max-w-4xl text-center">
            <h2 className="text-4xl md:text-5xl font-bold mb-12 text-white">
              Let's Build Something Great Together
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-12">
              {[
                { label: 'Email', value: 'rizve@example.com' },
                { label: 'LinkedIn', value: 'linkedin.com/in/rizveahmad' },
                { label: 'GitHub', value: 'github.com/rizveahmad' },
                { label: 'Location', value: 'Dhaka, Bangladesh' },
              ].map((item) => (
                <div
                  key={item.label}
                  className="p-6 rounded-xl bg-[rgba(79,124,130,0.08)] backdrop-blur-xl border border-[#4F7C82]/70 hover:border-[#93B1B5] transition-all duration-300"
                >
                  <p className="text-sm text-[#93B1B5] mb-2 uppercase tracking-wider">{item.label}</p>
                  <p className="text-white font-medium">{item.value}</p>
                </div>
              ))}
            </div>
            <button className="px-8 py-4 bg-gradient-to-r from-[#93B1B5] to-[#B8E3E9] text-[#0B2E33] font-bold rounded-xl hover:scale-105 transition-transform duration-300">
              Send Message
            </button>
            <div className="mt-16 pt-8 border-t border-[#93B1B5]/30">
              <p className="text-white/50 text-sm">© 2026 Rizve Ahmad. All rights reserved.</p>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
