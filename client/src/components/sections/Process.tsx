import { motion } from "framer-motion";
import { fadeUpVariants, containerVariants } from "@/lib/animations";

const processSteps = [
  {
    number: "01",
    title: "Discovery",
    description: "Understanding your vision, needs, and aspirations.",
  },
  {
    number: "02",
    title: "Concept",
    description: "Developing initial design concepts and ideas.",
  },
  {
    number: "03",
    title: "Planning",
    description: "Detailed planning and technical documentation.",
  },
  {
    number: "04",
    title: "3D Visualization",
    description: "Immersive renderings and virtual walkthroughs.",
  },
  {
    number: "05",
    title: "Execution",
    description: "Construction and implementation with precision.",
  },
  {
    number: "06",
    title: "Completion",
    description: "Final touches and project handover.",
  },
];

export default function Process() {
  return (
    <section id="process" className="py-20 md:py-32 bg-background">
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
            Our Process
          </h2>
        </motion.div>

        {/* Timeline */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          variants={containerVariants}
          viewport={{ once: true }}
          className="relative"
        >
          {/* Animated Line */}
          <motion.div
            className="hidden md:block absolute top-12 left-0 right-0 h-px bg-gradient-to-r from-accent via-accent to-transparent"
            initial={{ scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            transition={{ duration: 1.5, delay: 0.2 }}
            viewport={{ once: true }}
            style={{ transformOrigin: "left" }}
          />

          {/* Steps Grid */}
          <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-6 gap-6">
            {processSteps.map((step, index) => (
              <motion.div
                key={step.number}
                variants={fadeUpVariants}
                custom={index}
                className="relative"
              >
                {/* Node Circle */}
                <motion.div
                  className="hidden md:flex absolute -top-8 left-1/2 transform -translate-x-1/2 w-12 h-12 bg-background border-2 border-accent rounded-full items-center justify-center z-10"
                  whileHover={{ scale: 1.2 }}
                  transition={{ duration: 0.3 }}
                >
                  <div className="w-6 h-6 bg-accent rounded-full" />
                </motion.div>

                {/* Card */}
                <motion.div
                  className="pt-12 md:pt-16 p-6 bg-white rounded-xl border border-border luxury-shadow text-center"
                  whileHover={{ y: -4, boxShadow: "0 40px 120px rgba(0, 0, 0, 0.12)" }}
                  transition={{ duration: 0.3 }}
                >
                  {/* Number */}
                  <div style={{ fontFamily: "var(--font-display)" }} className="text-accent text-3xl font-semibold mb-3">
                    {step.number}
                  </div>

                  {/* Title */}
                  <h3 style={{ fontFamily: "var(--font-display)" }} className="text-lg text-foreground mb-2 font-semibold">
                    {step.title}
                  </h3>

                  {/* Description */}
                  <p className="text-sm text-secondary leading-relaxed">
                    {step.description}
                  </p>
                </motion.div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
