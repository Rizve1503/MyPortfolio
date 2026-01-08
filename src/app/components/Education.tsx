import { motion } from "motion/react";
import { GraduationCap, Award, Calendar } from "lucide-react";

export function Education() {
  const education = [
    {
      degree: "Bachelor of Science in Computer Science & Engineering",
      institution: "Bangladesh University of Business & Technology (BUBT)",
      period: "2020 - 2024",
      gpa: "3.42/4.00",
      highlights: [
        "Specialized in Software Engineering and Database Systems",
        "Dean's List for Academic Excellence (3 semesters)",
        "Led final year project on Inventory Management System"
      ]
    }
  ];

  return (
    <section id="education" className="relative w-full py-32 px-4 bg-gradient-to-br from-[#F0F4F8] via-white to-[#F0F4F8] overflow-hidden">
      {/* Background elements */}
      <div className="absolute inset-0 opacity-20">
        <div className="absolute top-1/3 right-1/4 w-[500px] h-[500px] bg-[#B8E3E9] rounded-full mix-blend-multiply filter blur-[160px]" />
        <div className="absolute bottom-1/3 left-1/4 w-[500px] h-[500px] bg-[#93B1B5] rounded-full mix-blend-multiply filter blur-[160px]" />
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
            Education
          </h2>
          <p 
            className="text-[#4F7C82] mt-4 max-w-[700px] mx-auto"
            style={{ fontSize: '18px', lineHeight: '1.7' }}
          >
            Academic foundation in computer science and software engineering
          </p>
        </motion.div>

        {/* Education Card */}
        <div className="max-w-[900px] mx-auto">
          {education.map((edu, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              whileHover={{ y: -4 }}
              className="bg-white rounded-2xl border border-[#B8E3E9] p-8 md:p-10 shadow-lg hover:shadow-xl transition-all duration-300"
            >
              <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-6 mb-6">
                <div className="flex-1">
                  {/* Degree */}
                  <h3 
                    className="text-[#0B2E33] mb-3"
                    style={{ fontSize: '28px', fontWeight: 'bold', lineHeight: '1.3' }}
                  >
                    {edu.degree}
                  </h3>
                  
                  {/* Institution */}
                  <div className="flex items-center gap-2 mb-2">
                    <GraduationCap className="w-5 h-5 text-[#2D7A8C]" strokeWidth={2} />
                    <p 
                      className="text-[#4F7C82]"
                      style={{ fontSize: '18px', fontWeight: '600' }}
                    >
                      {edu.institution}
                    </p>
                  </div>

                  {/* Period */}
                  <div className="flex items-center gap-2">
                    <Calendar className="w-5 h-5 text-[#2D7A8C]" strokeWidth={2} />
                    <p 
                      className="text-[#4F7C82]"
                      style={{ fontSize: '16px', fontWeight: '500' }}
                    >
                      {edu.period}
                    </p>
                  </div>
                </div>

                {/* GPA Badge */}
                <div className="md:text-right">
                  <div className="inline-block px-6 py-3 rounded-xl bg-gradient-to-br from-[#2D7A8C] to-[#4F7C82] border-2 border-[#93B1B5]">
                    <p 
                      className="text-white/80"
                      style={{ fontSize: '13px', fontWeight: '600', letterSpacing: '0.05em', textTransform: 'uppercase' }}
                    >
                      GPA
                    </p>
                    <p 
                      className="text-white"
                      style={{ fontSize: '28px', fontWeight: 'bold', lineHeight: '1' }}
                    >
                      {edu.gpa}
                    </p>
                  </div>
                </div>
              </div>

              {/* Highlights */}
              <div className="space-y-3 pt-4 border-t border-[#B8E3E9]">
                <h4 
                  className="text-[#0B2E33]"
                  style={{ fontSize: '18px', fontWeight: '700', marginBottom: '12px' }}
                >
                  Highlights
                </h4>
                {edu.highlights.map((highlight, i) => (
                  <div key={i} className="flex items-start gap-3">
                    <Award className="w-5 h-5 text-[#2D7A8C] flex-shrink-0 mt-0.5" strokeWidth={2} />
                    <p 
                      className="text-[#4F7C82]"
                      style={{ fontSize: '15px', lineHeight: '1.7' }}
                    >
                      {highlight}
                    </p>
                  </div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}