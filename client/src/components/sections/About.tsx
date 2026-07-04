import { motion } from "framer-motion";
import { fadeUpVariants, slideInLeftVariants, slideInRightVariants } from "@/lib/animations";
import aboutImg from "../../lib/about.png"
export default function About() {
  return (
    <section id="about" className="py-20 md:py-32 bg-background">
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
            About Uttara Architects
          </h2>
        </motion.div>

        {/* Editorial Split Layout */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 md:gap-20 items-center">
          {/* Left: Image */}
          <motion.div
            initial="hidden"
            whileInView="visible"
            variants={slideInLeft3DVariants}
            viewport={{ once: true }}
            className="relative"
          >
            <div className="relative overflow-hidden rounded-xl luxury-shadow">
              <img
                src={aboutImg}
                alt="Uttara Architects Studio"
                className="w-full h-96 object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent" />
            </div>
          </motion.div>

          {/* Right: Content */}
          <motion.div
            initial="hidden"
            whileInView="visible"
            variants={slideInRight3DVariants}
            viewport={{ once: true }}
            className="space-y-6"
          >
            <p className="text-lg text-secondary leading-relaxed">
              Founded by Shagun Modi and Ashu Yadav, Uttara Architects is a boutique studio dedicated to creating spaces that transcend the ordinary. We believe that architecture is not merely about structures—it's about crafting environments where life unfolds beautifully.
            </p>

            <p className="text-lg text-secondary leading-relaxed">
              Our philosophy merges contemporary design principles with the ancient wisdom of Vastu Shastra, ensuring that every project achieves both aesthetic excellence and energetic harmony.
            </p>

            {/* Pull Quote */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              viewport={{ once: true }}
              className="border-l-4 border-accent pl-6 py-4 my-8"
            >
              <p style={{ fontFamily: "var(--font-display)" }} className="text-2xl text-foreground italic font-semibold">
                "We don't just design spaces. We design experiences people live every day."
              </p>
            </motion.div>

            <p className="text-lg text-secondary leading-relaxed">
              With a portfolio spanning residential, commercial, and hospitality projects, we've earned recognition for our meticulous attention to detail and innovative approach to design.
            </p>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
import { slideInLeft3DVariants, slideInRight3DVariants } from "@/lib/animations";
