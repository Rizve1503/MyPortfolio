import { motion } from "motion/react";
import { GraduationCap, Award } from "lucide-react";

interface Certification {
  name: string;
  issuer: string;
  date: string;
}

interface CertificationCardProps {
  cert: Certification;
  index: number;
}

function CertificationCard({ cert, index }: CertificationCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.6, delay: 0.2 + index * 0.1 }}
      className="relative group"
    >
      <div className="relative rounded-xl bg-white/10 backdrop-blur-xl border border-white/20 p-4 transition-all duration-300">
        {/* Decorative gradient overlay */}
        <div className="absolute -inset-[1px] rounded-xl bg-gradient-to-br from-[#6366f1]/0 via-transparent to-[#4338ca]/0 group-hover:from-[#6366f1]/25 group-hover:to-[#4338ca]/25 -z-10 transition-all duration-300" />
        
        <div className="flex items-start gap-3">
          {/* Icon */}
          <div className="relative flex-shrink-0">
            <div className="relative w-10 h-10 rounded-lg bg-[#6366f1]/20 flex items-center justify-center border border-[#6366f1]/30 group-hover:border-[#6366f1]/50 transition-all duration-300">
              <Award className="w-5 h-5 text-[#818cf8] group-hover:text-[#6366f1] transition-colors duration-300" strokeWidth={2} />
            </div>
          </div>

          {/* Content */}
          <div className="flex-1 space-y-1">
            <h4 className="text-white" style={{ fontSize: '14px', fontWeight: '600', lineHeight: '1.4' }}>
              {cert.name}
            </h4>
            <p className="text-[#818cf8]" style={{ fontSize: '12px', fontWeight: '500', lineHeight: '1.5' }}>
              {cert.issuer}
            </p>
            <p className="text-white/70" style={{ fontSize: '11px', lineHeight: '1.5' }}>
              {cert.date}
            </p>
          </div>
        </div>
      </div>
    </motion.div>
  );
}

/**
 * Mobile-optimized Education section (375px viewport)
 * This component demonstrates the stacked layout for mobile devices
 */
export function EducationMobile() {
  const certifications: Certification[] = [
    {
      name: "Commercial Software Development — C#",
      issuer: "Itransition",
      date: "September 2025"
    },
    {
      name: "Internship Certificate",
      issuer: "Trust Bank Ltd.",
      date: "February–April 2023"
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
            Credentials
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
            Education & Certifications
          </motion.h2>
        </div>

        {/* Content - stacked layout */}
        <div className="space-y-6">
          {/* Education card */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <div className="relative rounded-xl bg-white/10 backdrop-blur-xl border border-white/20 p-6 shadow-2xl shadow-[#6366f1]/10">
              {/* Decorative gradient overlay */}
              <div className="absolute -inset-[1px] rounded-xl bg-gradient-to-br from-[#6366f1]/15 via-transparent to-[#4338ca]/15 -z-10" />
              
              <div className="space-y-4">
                {/* Icon */}
                <div className="relative inline-block">
                  <div className="relative w-12 h-12 rounded-xl bg-[#6366f1]/20 flex items-center justify-center border border-[#6366f1]/40">
                    <GraduationCap className="w-6 h-6 text-[#818cf8]" strokeWidth={2} />
                  </div>
                  {/* Icon glow */}
                  <div className="absolute inset-0 rounded-xl bg-[#6366f1] opacity-30 blur-xl -z-10" />
                </div>

                {/* Education details */}
                <div className="space-y-2">
                  <h3 className="text-white" style={{ fontSize: '18px', fontWeight: 'bold', lineHeight: '1.3' }}>
                    B.Sc. in Computer Science & Engineering
                  </h3>
                  
                  <p className="text-[#818cf8]" style={{ fontSize: '14px', fontWeight: '600', lineHeight: '1.5' }}>
                    Northern University Bangladesh
                  </p>
                  
                  <div className="flex flex-wrap items-center gap-2 pt-1">
                    <div className="inline-flex items-center px-3 py-1.5 rounded-full bg-[#6366f1]/20 border border-[#6366f1]/30">
                      <span className="text-white/90" style={{ fontSize: '12px', fontWeight: '600' }}>
                        Class of 2024
                      </span>
                    </div>
                    
                    <div className="inline-flex items-center px-3 py-1.5 rounded-full bg-[#4338ca]/20 border border-[#4338ca]/30">
                      <span className="text-white/90" style={{ fontSize: '12px', fontWeight: '600' }}>
                        CGPA: 3.53 / 4.00
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Certifications */}
          <div className="space-y-4">
            {certifications.map((cert, index) => (
              <CertificationCard key={index} cert={cert} index={index} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
