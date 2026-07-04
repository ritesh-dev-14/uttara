import { motion, useScroll, useTransform } from "framer-motion";

export default function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  const scaleX = useTransform(scrollYProgress, [0, 1], [0, 1]);

  return (
    <motion.div
      className="fixed top-20 left-0 right-0 h-1 bg-accent origin-left z-40"
      style={{ scaleX }}
    />
  );
}
