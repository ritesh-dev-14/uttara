import { motion } from "framer-motion";
import { fadeUpVariants, blurRevealVariants } from "@/lib/animations";
import { useEffect, useState } from "react";
import heroImg from "../../lib/heroImg2.png";

export default function Hero() {
  const [rotateX, setRotateX] = useState(0);
  const [rotateY, setRotateY] = useState(0);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      const centerX = window.innerWidth / 2;
      const centerY = window.innerHeight / 2;
      const rotX = (centerY - e.clientY) / 75; 
      const rotY = (e.clientX - centerX) / 75;
      setRotateX(rotX);
      setRotateY(rotY);
    };

    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, []);

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden pt-28 pb-16 bg-background">
      {/* Premium Ambient Lighting Layer */}
      <div className="absolute inset-0 z-0 pointer-events-none">
        <div className="absolute top-[12%] right-[8%] w-[600px] h-[600px] bg-accent/5 rounded-full blur-[150px]" />
        <div className="absolute bottom-[5%] left-[10%] w-[400px] h-[400px] bg-accent/5 rounded-full blur-[130px]" />
      </div>

      <div className="container relative z-10 max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-12 gap-16 items-center">
        
        {/* Left Layout - Scaled core zoom entry (Small to Normal size) */}
        <motion.div
          initial="hidden"
          animate="visible"
          variants={{
            hidden: { 
              opacity: 0,
              scale: 0,
            },
            visible: {
              opacity: 1,
              scale: 1,
              transition: { 
                type: "spring",
                damping: 22,
                stiffness: 70,
                staggerChildren: 0.08, 
                delayChildren: 0.45 
              },
            },
          }}
          className="lg:col-span-6 space-y-10 origin-center"
        >
          <motion.div variants={fadeUpVariants} className="w-20 h-[1px] bg-accent" />

          <div className="space-y-6">
            <motion.h1
              variants={blurRevealVariants}
              style={{ fontFamily: "var(--font-display)" }}
              className="text-5xl md:text-7xl lg:text-8xl font-extralight tracking-tight text-foreground leading-[1.05]"
            >
              Uttara
              <br />
              <span className="font-semibold text-accent">Architects</span>
            </motion.h1>

            <motion.p
              variants={blurRevealVariants}
              style={{ fontFamily: "var(--font-display)" }}
              className="text-xl md:text-2xl text-muted-foreground/80 font-light tracking-wide leading-relaxed max-w-xl"
            >
              Functional Structure.
              <br />
              Harmonious Energy.
            </motion.p>
          </div>

          <motion.p
            variants={fadeUpVariants}
            className="text-xs md:text-sm text-accent tracking-[0.4em] uppercase font-semibold"
          >
            Architecture &bull; Interiors &bull; Vastu
          </motion.p>

          <motion.div variants={fadeUpVariants} className="flex flex-wrap gap-4 pt-2">
            <motion.button
              whileHover={{ y: -3 }}
              whileTap={{ scale: 0.98 }}
              className="px-8 py-4 bg-accent text-accent-foreground text-xs font-bold tracking-[0.2em] uppercase transition-all duration-300 hover:shadow-[0_15px_35px_rgba(212,175,55,0.25)]"
            >
              View Portfolio
            </motion.button>
            <motion.button
              whileHover={{ y: -3, borderColor: "rgb(212,175,55)", color: "rgb(212,175,55)" }}
              whileTap={{ scale: 0.98 }}
              className="px-8 py-4 border border-border text-muted-foreground text-xs font-bold tracking-[0.2em] uppercase transition-all duration-300 backdrop-blur-sm"
            >
              Book Consultation
            </motion.button>
          </motion.div>
        </motion.div>

        {/* Right Layout - Big Borderless Image with strict Left Side Sweep */}
        <div 
          className="lg:col-span-6 w-full flex flex-col items-center lg:items-end justify-center"
          style={{ perspective: "1500px" }}
        >
          <motion.div
            style={{
              rotateX,
              rotateY,
              transformStyle: "preserve-3d",
            }}
            transition={{ type: "spring", damping: 35, stiffness: 90 }}
            className="w-full flex flex-col gap-6"
          >
            {/* 
              PURE HORIZONTAL LEFT ENTRY
              Sweeps dynamically strictly from the left edge x position.
            */}
            <motion.div
              initial={{ x: "-100vw", y: 0, opacity: 0, scale: 0.9 }}
              animate={{ x: 0, y: 0, opacity: 1, scale: 1 }}
              transition={{ 
                type: "spring", 
                damping: 28, 
                stiffness: 55, 
                delay: 0.1
              }}
              className="relative w-full h-auto select-none pointer-events-none group"
            >
              {/* Giant graphic asset configuration */}
              <img
                src={heroImg}
                alt="Shagun Modi & Ashu Yadav - Founders"
                className="w-full h-auto max-h-[72vh] object-contain transition-transform duration-700 ease-out group-hover:scale-[1.015]"
              />

              {/* Seamless ground fade mask */}
              <div className="absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-background via-background/40 to-transparent z-10" />
            </motion.div>

            {/* Premium Typography Caption block */}
            <motion.div
              className="w-full px-2 flex justify-between items-baseline"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1.1, duration: 0.8 }}
            >
              <div>
                <p className="text-xs font-medium tracking-wide text-foreground">
                  Shagun Modi & Ashu Yadav
                </p>
                <p style={{ fontFamily: "var(--font-display)" }} className="text-[10px] text-accent tracking-[0.2em] uppercase mt-0.5">
                  Founders &bull; Uttara Studio
                </p>
              </div>
              <div className="w-16 h-[1px] bg-neutral-800" />
            </motion.div>
          </motion.div>
        </div>

      </div>

      {/* Luxury Minimalist Scroll Metric */}
      <div className="absolute bottom-6 left-1/2 -translate-x-1/2 z-20 flex flex-col items-center gap-2">
        <span className="text-[9px] text-muted-foreground/50 tracking-[0.4em] uppercase">Explore</span>
        <motion.div 
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
          className="w-[1px] h-8 bg-accent/40" 
        />
      </div>
    </section>
  );
}