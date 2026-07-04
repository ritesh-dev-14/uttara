import { motion } from "framer-motion";
import { fadeUpVariants, slideInLeftVariants, slideInRightVariants } from "@/lib/animations";
import { useState } from "react";
import { Mail, Phone, MapPin } from "lucide-react";

export default function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    message: "",
  });

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Handle form submission
    console.log("Form submitted:", formData);
    setFormData({ name: "", email: "", phone: "", message: "" });
  };

  return (
    <section id="contact" className="py-20 md:py-32 bg-background relative overflow-hidden">
      {/* Background Texture */}
      <div className="absolute inset-0 grain-overlay opacity-50" />

      <div className="container relative z-10">
        {/* Section Header */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          variants={fadeUpVariants}
          viewport={{ once: true }}
          className="mb-16"
        >
          <div className="bronze-divider mb-6" />
          <h2 style={{ fontFamily: "var(--font-display)" }} className="text-4xl md:text-5xl text-foreground font-semibold">
            Let's Create Something Beautiful
          </h2>
        </motion.div>

        {/* Content Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 md:gap-20">
          {/* Left: Contact Info */}
          <motion.div
            initial="hidden"
            whileInView="visible"
            variants={slideInLeftVariants}
            viewport={{ once: true }}
            className="space-y-8"
          >
            <p className="text-lg text-secondary leading-relaxed">
              Have a project in mind? We'd love to hear about it. Get in touch with us to discuss your vision and how we can bring it to life.
            </p>

            {/* Contact Details */}
            <div className="space-y-6">
              <motion.a
                href="tel:+919876543210"
                className="flex items-start gap-4 group"
                whileHover={{ x: 8 }}
              >
                <div className="p-3 bg-accent/10 rounded-lg group-hover:bg-accent/20 transition-colors">
                  <Phone className="w-6 h-6 text-accent" />
                </div>
                <div>
                  <p className="font-medium text-foreground">Phone</p>
                  <p className="text-secondary">+91 98765 43210</p>
                </div>
              </motion.a>

              <motion.a
                href="mailto:hello@uttararchitects.com"
                className="flex items-start gap-4 group"
                whileHover={{ x: 8 }}
              >
                <div className="p-3 bg-accent/10 rounded-lg group-hover:bg-accent/20 transition-colors">
                  <Mail className="w-6 h-6 text-accent" />
                </div>
                <div>
                  <p className="font-medium text-foreground">Email</p>
                  <p className="text-secondary">hello@uttararchitects.com</p>
                </div>
              </motion.a>

              <motion.div
                className="flex items-start gap-4"
                whileHover={{ x: 8 }}
              >
                <div className="p-3 bg-accent/10 rounded-lg">
                  <MapPin className="w-6 h-6 text-accent" />
                </div>
                <div>
                  <p className="font-medium text-foreground">Location</p>
                  <p className="text-secondary">Bangalore, India</p>
                </div>
              </motion.div>
            </div>
          </motion.div>

          {/* Right: Contact Form */}
          <motion.form
            initial="hidden"
            whileInView="visible"
            variants={slideInRightVariants}
            viewport={{ once: true }}
            onSubmit={handleSubmit}
            className="space-y-6"
          >
            {/* Name */}
            <motion.div
              whileHover={{ y: -2 }}
              transition={{ duration: 0.2 }}
            >
              <label className="block text-sm font-medium text-foreground mb-2">
                Name
              </label>
              <input
                type="text"
                name="name"
                value={formData.name}
                onChange={handleChange}
                className="w-full px-4 py-3 bg-white border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-accent/50 transition-all"
                placeholder="Your name"
                required
              />
            </motion.div>

            {/* Email */}
            <motion.div
              whileHover={{ y: -2 }}
              transition={{ duration: 0.2 }}
            >
              <label className="block text-sm font-medium text-foreground mb-2">
                Email
              </label>
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                className="w-full px-4 py-3 bg-white border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-accent/50 transition-all"
                placeholder="your@email.com"
                required
              />
            </motion.div>

            {/* Phone */}
            <motion.div
              whileHover={{ y: -2 }}
              transition={{ duration: 0.2 }}
            >
              <label className="block text-sm font-medium text-foreground mb-2">
                Phone
              </label>
              <input
                type="tel"
                name="phone"
                value={formData.phone}
                onChange={handleChange}
                className="w-full px-4 py-3 bg-white border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-accent/50 transition-all"
                placeholder="+91 98765 43210"
              />
            </motion.div>

            {/* Message */}
            <motion.div
              whileHover={{ y: -2 }}
              transition={{ duration: 0.2 }}
            >
              <label className="block text-sm font-medium text-foreground mb-2">
                Message
              </label>
              <textarea
                name="message"
                value={formData.message}
                onChange={handleChange}
                className="w-full px-4 py-3 bg-white border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-accent/50 transition-all resize-none"
                placeholder="Tell us about your project..."
                rows={5}
                required
              />
            </motion.div>

            {/* Submit Button */}
            <motion.button
              type="submit"
              className="w-full px-6 py-3 bg-accent text-white font-medium rounded-lg hover:shadow-lg transition-all"
              whileHover={{ scale: 1.02, backgroundColor: "#B89B6B" }}
              whileTap={{ scale: 0.95 }}
            >
              Send Message
            </motion.button>
          </motion.form>
        </div>
      </div>
    </section>
  );
}
