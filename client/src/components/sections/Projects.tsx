import { motion } from "framer-motion";
import { fadeUpVariants } from "@/lib/animations";
import { slideInLeft3DVariants, slideInRight3DVariants } from "@/lib/animations";
import { useState } from "react";
import project1 from "../../lib/project1.png"
import project2 from "../../lib/project2.png"
import project3 from "../../lib/project3.png"

const projects = [
  {
    title: "Serenity Residence",
    location: "Bangalore, India",
    area: "8,500 sq ft",
    category: "Residential",
    image: project1,
  },
  {
    title: "Casa Paradise",
    location: "Mumbai, India",
    area: "15,000 sq ft",
    category: "Commercial",
    image: project2,
  },
  {
    title: "Heritage Boutique Hotel",
    location: "Jaipur, India",
    area: "25,000 sq ft",
    category: "Hospitality",
    image: project3,
  },
];

export default function Projects() {
  const [hoveredProject, setHoveredProject] = useState<number | null>(null);

  return (
    <section id="projects" className="py-20 md:py-32 bg-background">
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
          <h2 className="text-heading text-4xl md:text-5xl text-foreground">
            Featured Projects
          </h2>
        </motion.div>

        {/* Projects Grid */}
        <div className="space-y-12">
          {projects.map((project, index) => (
            <motion.div
              key={project.title}
              initial="hidden"
              whileInView="visible"
              variants={index % 2 === 0 ? slideInLeft3DVariants : slideInRight3DVariants}
              custom={index}
              viewport={{ once: true }}
              onMouseEnter={() => setHoveredProject(index)}
              onMouseLeave={() => setHoveredProject(null)}
              className="group cursor-pointer"
            >
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
                {/* Image - Alternating Layout */}
                <motion.div
                  className={`relative overflow-hidden rounded-xl luxury-shadow ${
                    index % 2 === 1 ? "md:order-2" : ""
                  }`}
                  whileHover={{ scale: 1.02 }}
                  transition={{ duration: 0.4 }}
                >
                  <div className="relative h-96 overflow-hidden">
                    <motion.img
                      src={project.image}
                      alt={project.title}
                      className="w-full h-full object-cover"
                      whileHover={{ scale: 1.05 }}
                      transition={{ duration: 0.6 }}
                    />
                    {/* Overlay */}
                    <motion.div
                      className="absolute inset-0 bg-black/40"
                      initial={{ opacity: 0 }}
                      whileHover={{ opacity: 1 }}
                      transition={{ duration: 0.3 }}
                    />
                  </div>
                </motion.div>

                {/* Content */}
                <motion.div
                  className={`space-y-6 ${index % 2 === 1 ? "md:order-1" : ""}`}
                  initial={{ opacity: 0, x: index % 2 === 0 ? 20 : -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.6, delay: 0.2 }}
                  viewport={{ once: true }}
                >
                  {/* Category Badge */}
                  <motion.div
                    className="inline-block px-4 py-2 bg-accent/10 rounded-full"
                    whileHover={{ backgroundColor: "rgba(168, 139, 91, 0.2)" }}
                  >
                    <span className="text-sm font-medium text-accent">
                      {project.category}
                    </span>
                  </motion.div>

                  {/* Title */}
                  <h3 style={{ fontFamily: "var(--font-display)" }} className="text-3xl md:text-4xl text-foreground font-semibold">
                    {project.title}
                  </h3>

                  {/* Project Details */}
                  <motion.div
                    className="space-y-3 text-secondary"
                    initial={{ opacity: 0 }}
                    whileHover={{ opacity: 1 }}
                    transition={{ duration: 0.3 }}
                  >
                    <div className="flex items-center gap-3">
                      <span className="text-sm font-medium">Location:</span>
                      <span className="text-sm">{project.location}</span>
                    </div>
                    <div className="flex items-center gap-3">
                      <span className="text-sm font-medium">Area:</span>
                      <span className="text-sm">{project.area}</span>
                    </div>
                  </motion.div>

                  {/* CTA */}
                  <motion.button
                    className="mt-6 px-6 py-3 bg-accent text-white font-medium rounded-lg hover:shadow-lg transition-all"
                    whileHover={{ scale: 1.05, backgroundColor: "#B89B6B" }}
                    whileTap={{ scale: 0.95 }}
                  >
                    View Case Study
                  </motion.button>
                </motion.div>
              </div>

              {/* Divider */}
              {index < projects.length - 1 && (
                <motion.div
                  className="h-px bg-border mt-12"
                  initial={{ scaleX: 0 }}
                  whileInView={{ scaleX: 1 }}
                  transition={{ duration: 0.6, delay: 0.3 }}
                  viewport={{ once: true }}
                />
              )}
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
