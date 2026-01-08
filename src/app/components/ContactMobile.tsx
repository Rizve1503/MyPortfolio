import { motion } from "motion/react";
import { Mail, Linkedin, Github, MapPin } from "lucide-react";
import { LucideIcon } from "lucide-react";

interface ContactMethod {
  icon: LucideIcon;
  label: string;
  value: string;
  link: string;
}

interface ContactCardProps {
  contact: ContactMethod;
  index: number;
}

function ContactCard({ contact, index }: ContactCardProps) {
  const Icon = contact.icon;
  
  return (
    <motion.a
      href={contact.link}
      target="_blank"
      rel="noopener noreferrer"
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.6, delay: 0.3 + index * 0.08 }}
      className="relative group block"
    >
      <div className="relative rounded-xl bg-white/10 backdrop-blur-xl border border-white/20 p-4 transition-all duration-300 h-full">
        {/* Decorative gradient overlay */}
        <div className="absolute -inset-[1px] rounded-xl bg-gradient-to-br from-[#6366f1]/0 via-transparent to-[#4338ca]/0 group-hover:from-[#6366f1]/30 group-hover:to-[#4338ca]/30 -z-10 transition-all duration-300" />
        
        <div className="flex flex-col items-center text-center space-y-2">
          {/* Icon */}
          <div className="relative">
            <div className="relative w-10 h-10 rounded-lg bg-[#6366f1]/20 flex items-center justify-center border border-[#6366f1]/30 group-hover:border-[#6366f1]/50 transition-all duration-300">
              <Icon className="w-5 h-5 text-[#818cf8] group-hover:text-[#6366f1] transition-colors duration-300" strokeWidth={2} />
            </div>
            {/* Icon glow */}
            <div className="absolute inset-0 rounded-lg bg-[#6366f1] opacity-0 group-hover:opacity-30 blur-lg transition-opacity duration-300" />
          </div>

          {/* Label */}
          <div className="space-y-0.5">
            <p className="text-white/70" style={{ fontSize: '11px', fontWeight: '600', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
              {contact.label}
            </p>
            <p className="text-white group-hover:text-[#818cf8] transition-colors duration-300" style={{ fontSize: '12px', fontWeight: '500', lineHeight: '1.4' }}>
              {contact.value}
            </p>
          </div>
        </div>
      </div>
    </motion.a>
  );
}

/**
 * Mobile-optimized Contact section (375px viewport)
 * This component demonstrates the mobile layout for the contact/footer section
 */
export function ContactMobile() {
  const contactMethods: ContactMethod[] = [
    {
      icon: Mail,
      label: "Email",
      value: "rizverizu1999@gmail.com",
      link: "mailto:rizverizu1999@gmail.com"
    },
    {
      icon: Linkedin,
      label: "LinkedIn",
      value: "linkedin.com/in/1503-rizve",
      link: "https://linkedin.com/in/1503-rizve"
    },
    {
      icon: Github,
      label: "GitHub",
      value: "github.com/Rizve1503",
      link: "https://github.com/Rizve1503"
    },
    {
      icon: MapPin,
      label: "Location",
      value: "North Badda, Dhaka, Bangladesh",
      link: "https://maps.google.com/?q=North+Badda+Dhaka+Bangladesh"
    }
  ];

  return (
    <section className="relative w-[375px] h-auto py-16 px-6 bg-gradient-to-br from-[#07081a] via-[#1a0f2e] to-[#0a0820]">
      {/* Background decorative elements - more purple tones */}
      <div className="absolute inset-0 opacity-25 pointer-events-none">
        <div className="absolute top-20 left-10 w-56 h-56 bg-[#4338ca] rounded-full mix-blend-multiply filter blur-[100px]" />
        <div className="absolute bottom-40 right-10 w-56 h-56 bg-[#6366f1] rounded-full mix-blend-multiply filter blur-[100px]" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-48 h-48 bg-[#7c3aed] rounded-full mix-blend-multiply filter blur-[120px]" />
      </div>

      <div className="relative z-10">
        {/* Header */}
        <div className="text-center mb-10 space-y-3">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-white"
            style={{ fontSize: '28px', fontWeight: 'bold', lineHeight: '1.2' }}
          >
            Let's Build Something Great Together
          </motion.h2>
          
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-white/70"
            style={{ fontSize: '15px', lineHeight: '1.6' }}
          >
            Open to new opportunities and collaborations
          </motion.p>
        </div>

        {/* Contact cards grid - 2x2 */}
        <div className="grid grid-cols-2 gap-3 mb-8">
          {contactMethods.map((contact, index) => (
            <ContactCard key={index} contact={contact} index={index} />
          ))}
        </div>

        {/* CTA Button */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.6 }}
          className="flex justify-center mb-8"
        >
          <a
            href="mailto:rizverizu1999@gmail.com"
            className="inline-flex items-center justify-center px-8 py-3 rounded-xl bg-[#6366f1] hover:bg-[#4f46e5] text-white transition-all duration-300 shadow-lg shadow-[#6366f1]/40 w-full"
            style={{ fontSize: '14px', fontWeight: '600' }}
          >
            Get In Touch
          </a>
        </motion.div>

        {/* Footer */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.8 }}
          className="text-center pt-6 border-t border-white/10"
        >
          <p className="text-white/50" style={{ fontSize: '12px', lineHeight: '1.5' }}>
            © 2026 Rizve Ahmad<br />
            .NET Software Engineer
          </p>
        </motion.div>
      </div>
    </section>
  );
}
