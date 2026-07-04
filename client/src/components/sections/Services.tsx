import { motion } from "framer-motion";
import { fadeUpVariants, containerVariants } from "@/lib/animations";
import { Building2, Palette, Compass, Hammer } from "lucide-react";

const services = [
  {
    icon: Building2,
    title: "Architecture",
    description: "From concept to completion, we design buildings that inspire and endure.",
    items: ["Residential", "Commercial", "Institutional"],
  },
  {
    icon: Palette,
    title: "Interior Design",
    description: "Thoughtful interiors that reflect your vision and enhance daily living.",
    items: ["Space Planning", "Material Selection", "Lighting Design"],
  },
  {
    icon: Compass,
    title: "Vastu Consultation",
    description: "Harmonize your spaces with ancient Vastu principles and modern design.",
    items: ["Energy Alignment", "Directional Planning", "Element Balance"],
  },
  {
    icon: Hammer,
    title: "Turnkey Projects",
    description: "Complete project management from design through execution.",
    items: ["Project Management", "Quality Assurance", "Timeline Delivery"],
  },
];

export default function Services() {
  return (
    <section id="services" className="py-20 md:py-32 bg-background">
      <div className="container">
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
            Our Services
          </h2>
        </motion.div>

        {/* Services Grid */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          variants={containerVariants}
          viewport={{ once: true }}
          className="grid grid-cols-1 md:grid-cols-2 gap-8"
        >
          {services.map((service, index) => {
            const Icon = service.icon;
            return (
              <motion.div
                key={service.title}
                variants={index % 2 === 0 ? slideInLeft3DVariants : slideInRight3DVariants}
                custom={index}
                className="group"
              >
                <motion.div
                  className="p-8 bg-white rounded-xl border border-border luxury-shadow cursor-pointer transition-all"
                  whileHover={{
                    y: -8,
                    boxShadow: "0 40px 120px rgba(0, 0, 0, 0.12)",
                  }}
                  transition={{ duration: 0.3 }}
                >
                  {/* Icon */}
                  <motion.div
                    className="mb-6 inline-block p-3 bg-accent/10 rounded-lg"
                    whileHover={{ scale: 1.1, rotate: 5 }}
                    transition={{ duration: 0.3 }}
                  >
                    <Icon className="w-6 h-6 text-accent" />
                  </motion.div>

                  {/* Title */}
                  <h3 style={{ fontFamily: "var(--font-display)" }} className="text-2xl text-foreground mb-3 font-semibold">
                    {service.title}
                  </h3>

                  {/* Description */}
                  <p className="text-secondary text-base leading-relaxed mb-6">
                    {service.description}
                  </p>

                  {/* Items List */}
                  <motion.ul
                    initial={{ opacity: 0, height: 0 }}
                    whileHover={{ opacity: 1, height: "auto" }}
                    transition={{ duration: 0.3 }}
                    className="space-y-2 overflow-hidden"
                  >
                    {service.items.map((item) => (
                      <li
                        key={item}
                        className="text-sm text-accent flex items-center gap-2"
                      >
                        <span className="w-1.5 h-1.5 bg-accent rounded-full" />
                        {item}
                      </li>
                    ))}
                  </motion.ul>
                </motion.div>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
import { slideInLeft3DVariants, slideInRight3DVariants } from "@/lib/animations";
