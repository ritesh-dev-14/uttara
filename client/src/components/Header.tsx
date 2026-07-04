import { motion } from "framer-motion";
import { Menu, X } from "lucide-react";
import { useState } from "react";
import { useLocation } from "wouter";
import logo from "../lib/logo.jpg"
export default function Header() {
  const [isOpen, setIsOpen] = useState(false);
  const [, navigate] = useLocation();

  const navItems = [
    { label: "About", href: "#about" },
    { label: "Services", href: "#services" },
    { label: "Projects", href: "#projects" },
    { label: "Process", href: "#process" },
    { label: "Contact", href: "#contact" },
  ];

  const scrollToSection = (href: string) => {
    setIsOpen(false);
    const id = href.replace("#", "");
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <motion.header
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
      className="fixed top-0 left-0 right-0 z-50 bg-background/80 backdrop-blur-md border-b border-border"
    >
      <div className="container flex items-center justify-between h-20">
        {/* Logo */}
        <motion.button
          onClick={() => navigate("/")}
          className="flex items-center gap-2 group"
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
        >
          <img
            src={logo}
            alt="Uttara Architects"
            className="w-8 h-8"
          />
          <span style={{ fontFamily: "var(--font-display)" }} className="text-lg font-semibold text-foreground group-hover:text-accent transition-colors">
            UTTARA
          </span>
        </motion.button>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex items-center gap-8">
          {navItems.map((item) => (
            <motion.button
              key={item.label}
              onClick={() => scrollToSection(item.href)}
              className="text-sm font-medium text-white hover:text-accent transition-colors relative group"
              whileHover={{ y: -2 }}
            >
              {item.label}
              <motion.div
                className="absolute bottom-0 left-0 h-px bg-accent"
                initial={{ width: 0 }}
                whileHover={{ width: "100%" }}
                transition={{ duration: 0.3 }}
              />
            </motion.button>
          ))}
        </nav>

        {/* CTA Button */}
        <motion.button
          onClick={() => scrollToSection("#contact")}
          className="hidden md:inline-flex px-6 py-2 bg-accent text-white text-sm font-medium rounded-lg hover:shadow-lg transition-all"
          whileHover={{ scale: 1.05, backgroundColor: "#B89B6B" }}
          whileTap={{ scale: 0.95 }}
        >
          Book Consultation
        </motion.button>

        {/* Mobile Menu Button */}
        <motion.button
          onClick={() => setIsOpen(!isOpen)}
          className="md:hidden p-2 hover:bg-muted rounded-lg transition-colors"
          whileTap={{ scale: 0.95 }}
        >
          {isOpen ? (
            <X className="w-6 h-6 text-foreground" />
          ) : (
            <Menu className="w-6 h-6 text-foreground" />
          )}
        </motion.button>
      </div>

      {/* Mobile Menu */}
      <motion.div
        initial={false}
        animate={isOpen ? { height: "auto", opacity: 1 } : { height: 0, opacity: 0 }}
        transition={{ duration: 0.3 }}
        className="md:hidden overflow-hidden border-t border-border bg-background"
      >
        <div className="container py-4 flex flex-col gap-4">
          {navItems.map((item) => (
            <motion.button
              key={item.label}
              onClick={() => scrollToSection(item.href)}
              className="text-left text-sm font-medium text-secondary hover:text-accent transition-colors py-2"
              whileHover={{ x: 4 }}
            >
              {item.label}
            </motion.button>
          ))}
          <motion.button
            onClick={() => scrollToSection("#contact")}
            className="w-full px-4 py-2 bg-accent text-white text-sm font-medium rounded-lg hover:shadow-lg transition-all mt-2"
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.95 }}
          >
            Book Consultation
          </motion.button>
        </div>
      </motion.div>
    </motion.header>
  );
}
