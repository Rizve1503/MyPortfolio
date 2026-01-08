import { motion } from "motion/react";
import { Mail, Linkedin, Github, MapPin, Send } from "lucide-react";

interface ContactCard {
  icon: typeof Mail;
  label: string;
  value: string;
  link?: string;
}

export function Contact() {
  const contactCards: ContactCard[] = [
    {
      icon: Mail,
      label: "Email",
      value: "rizve@example.com",
      link: "mailto:rizve@example.com"
    },
    {
      icon: Linkedin,
      label: "LinkedIn",
      value: "linkedin.com/in/rizveahmad",
      link: "https://linkedin.com/in/rizveahmad"
    },
    {
      icon: Github,
      label: "GitHub",
      value: "github.com/rizveahmad",
      link: "https://github.com/rizveahmad"
    },
    {
      icon: MapPin,
      label: "Location",
      value: "Dhaka, Bangladesh",
      link: undefined
    }
  ];

  return (
    <section id="contact" className="relative w-full py-32 px-4 bg-gradient-to-br from-white via-[#F0F4F8] to-white overflow-hidden">
      {/* Background elements */}
      <div className="absolute inset-0 opacity-20">
        <div className="absolute top-1/4 left-1/3 w-[500px] h-[500px] bg-[#B8E3E9] rounded-full mix-blend-multiply filter blur-[160px]" />
        <div className="absolute bottom-1/4 right-1/3 w-[500px] h-[500px] bg-[#93B1B5] rounded-full mix-blend-multiply filter blur-[160px]" />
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
            Let's Build Something Great Together
          </h2>
        </motion.div>

        {/* 4-Column Contact Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
          {contactCards.map((card, index) => {
            const Icon = card.icon;
            const CardContent = (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                whileHover={{ 
                  y: -4
                }}
                className="relative rounded-2xl bg-white backdrop-blur-xl border p-6 transition-all duration-300 hover:shadow-xl cursor-pointer shadow-lg"
                style={{ 
                  minHeight: '200px',
                  borderColor: 'rgba(184, 227, 233, 1)'
                }}
              >
                <div className="flex flex-col items-center text-center h-full justify-center space-y-4">
                  {/* Icon */}
                  <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-[#2D7A8C] to-[#4F7C82] border border-[#93B1B5]/40 flex items-center justify-center">
                    <Icon className="w-7 h-7 text-white" strokeWidth={2} />
                  </div>

                  {/* Label */}
                  <div 
                    className="text-[#2D7A8C]"
                    style={{ fontSize: '14px', fontWeight: '600', textTransform: 'uppercase', letterSpacing: '0.05em' }}
                  >
                    {card.label}
                  </div>

                  {/* Value */}
                  <div 
                    className="text-[#0B2E33] break-words"
                    style={{ fontSize: '15px', fontWeight: '500', lineHeight: '1.5' }}
                  >
                    {card.value}
                  </div>
                </div>

                {/* Animated border on hover */}
                <style>{`
                  .contact-card:hover > div {
                    border-color: rgba(147, 177, 181, 1) !important;
                  }
                `}</style>
              </motion.div>
            );

            return card.link ? (
              <a key={index} href={card.link} target="_blank" rel="noopener noreferrer" className="block contact-card">
                {CardContent}
              </a>
            ) : (
              <div key={index} className="contact-card">{CardContent}</div>
            );
          })}
        </div>

        {/* CTA Button */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.5 }}
          className="flex justify-center mb-16"
        >
          <motion.a
            href="mailto:rizve@example.com"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.98 }}
            className="inline-flex items-center justify-center gap-3 bg-gradient-to-r from-[#2D7A8C] to-[#4F7C82] text-white rounded-xl transition-all duration-300 hover:shadow-lg hover:shadow-[#2D7A8C]/40"
            style={{ 
              width: '200px', 
              height: '64px',
              fontSize: '16px', 
              fontWeight: '700'
            }}
          >
            <Send className="w-5 h-5" />
            Send Message
          </motion.a>
        </motion.div>

        {/* Footer */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.6 }}
          className="text-center space-y-6"
        >
          {/* Thin line */}
          <div className="h-[1px] w-full max-w-[800px] mx-auto bg-gradient-to-r from-transparent via-[#93B1B5]/50 to-transparent" />

          {/* Copyright */}
          <p 
            className="text-[#4F7C82]"
            style={{ fontSize: '14px' }}
          >
            © 2026 Rizve Ahmad. All rights reserved.
          </p>
        </motion.div>
      </div>
    </section>
  );
}