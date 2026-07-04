import { motion } from "framer-motion";
import { Instagram, Mail, Phone } from "lucide-react";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-foreground text-background pt-20 pb-8 grain-overlay">
      <div className="container">
        {/* Main Footer Content */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-16">
          {/* Brand */}
          <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
      viewport={{ once: true }}
    >
      <h2 style={{ fontFamily: "var(--font-display)" }} className="text-5xl md:text-6xl font-semibold mb-4">
        UTTARA
      </h2>
      <p style={{ fontFamily: "var(--font-display)" }} className="text-lg">Architects</p>
      <p className="text-background/70 text-sm mt-4 leading-relaxed">
        Functional Structure. Harmonious Energy.
      </p>
          </motion.div>

          {/* Quick Links */}
          <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, delay: 0.1 }}
      viewport={{ once: true }}
    >
      <h3 style={{ fontFamily: "var(--font-display)" }} className="text-lg font-semibold mb-6">Services</h3>
      <ul className="space-y-3 text-sm text-background/70">
        <li>
          <a href="#services" className="hover:text-accent transition-colors">
                  Architecture
                </a>
              </li>
              <li>
                <a href="#services" className="hover:text-accent transition-colors">
                  Interior Design
                </a>
              </li>
              <li>
                <a href="#services" className="hover:text-accent transition-colors">
                  Vastu Consultation
                </a>
              </li>
              <li>
                <a href="#services" className="hover:text-accent transition-colors">
                  Turnkey Projects
                </a>
              </li>
            </ul>
          </motion.div>

          {/* Contact */}
          <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, delay: 0.2 }}
      viewport={{ once: true }}
    >
      <h3 style={{ fontFamily: "var(--font-display)" }} className="text-lg font-semibold mb-6">Get In Touch</h3>
      <div className="space-y-3 text-sm text-background/70">
        <a
          href="tel:+919876543210"
                className="flex items-center gap-2 hover:text-accent transition-colors"
              >
                <Phone className="w-4 h-4" />
                +91 98765 43210
              </a>
              <a
                href="mailto:hello@uttararchitects.com"
                className="flex items-center gap-2 hover:text-accent transition-colors"
              >
                <Mail className="w-4 h-4" />
                hello@uttararchitects.com
              </a>
              <a
                href="https://instagram.com/uttara_architects"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 hover:text-accent transition-colors"
              >
                <Instagram className="w-4 h-4" />
                @uttara_architects
              </a>
            </div>
          </motion.div>
        </div>

        {/* Divider */}
        <div className="h-px bg-background/20 mb-8" />

        {/* Bottom Footer */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          viewport={{ once: true }}
          className="flex flex-col md:flex-row items-center justify-between text-xs text-background/60"
        >
          <p>© {currentYear} Uttara Architects. All rights reserved.</p>
          <div className="flex gap-6 mt-4 md:mt-0">
            <a href="#" className="hover:text-accent transition-colors">
              Privacy Policy
            </a>
            <a href="#" className="hover:text-accent transition-colors">
              Terms of Service
            </a>
          </div>
        </motion.div>
      </div>
    </footer>
  );
}
