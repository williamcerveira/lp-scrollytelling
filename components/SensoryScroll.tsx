"use client";

import { motion, useScroll, useTransform, AnimatePresence } from "framer-motion";
import { useRef, useState, useEffect } from "react";
import type { BrandStory } from "@/data/experiences";
import Image from "next/image";

interface SensoryScrollProps {
  data: BrandStory;
}

export function SensoryScroll({ data }: SensoryScrollProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"],
  });

  const [currentSection, setCurrentSection] = useState(0);

  // Map scroll progress to section index (0-3)
  useEffect(() => {
    const unsubscribe = scrollYProgress.on("change", (latest) => {
      const section = Math.min(3, Math.floor(latest * 4));
      setCurrentSection(section);
    });
    return () => unsubscribe();
  }, [scrollYProgress]);

  // Image opacity transforms - smoother crossfade
  const opacity1 = useTransform(scrollYProgress, [0, 0.2, 0.25], [1, 1, 0]);
  const opacity2 = useTransform(scrollYProgress, [0.2, 0.25, 0.45, 0.5], [0, 1, 1, 0]);
  const opacity3 = useTransform(scrollYProgress, [0.45, 0.5, 0.7, 0.75], [0, 1, 1, 0]);
  const opacity4 = useTransform(scrollYProgress, [0.7, 0.75, 1], [0, 1, 1]);

  const opacities = [opacity1, opacity2, opacity3, opacity4];

  // Background scale for subtle zoom effect
  const bgScale = useTransform(scrollYProgress, [0, 1], [1, 1.1]);

  return (
    <section
      ref={containerRef}
      className="relative h-[400vh]"
      style={{ backgroundColor: data.themeColor }}
    >
      {/* Sticky container */}
      <div className="sticky top-0 flex h-screen w-full items-center justify-center overflow-hidden">
        {/* Background images with crossfade */}
        <div className="absolute inset-0">
          {data.storyImages.map((src, index) => (
            <motion.div
              key={src}
              style={{ opacity: opacities[index], scale: bgScale }}
              className="absolute inset-0"
            >
              <Image
                src={src || "/placeholder.svg"}
                alt={`${data.title} - ${data.sections[index].title}`}
                fill
                className="object-cover"
                priority={index === 0}
                sizes="100vw"
              />
              {/* Overlay gradient - darker for marsala theme */}
              <div className="absolute inset-0 bg-gradient-to-t from-brand-dark/70 via-brand-dark/30 to-brand-dark/10" />
            </motion.div>
          ))}
        </div>

        {/* Content overlay */}
        <div className="relative z-10 flex h-full w-full flex-col items-center justify-center px-6 text-center">
          <AnimatePresence mode="wait">
            <motion.div
              key={currentSection}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -30 }}
              transition={{ duration: 0.8, ease: "easeOut" }}
              className="max-w-3xl"
            >
              {/* Section title */}
              <motion.h2
                className="font-serif text-4xl font-normal leading-tight tracking-wide text-white drop-shadow-lg md:text-6xl lg:text-7xl"
                style={{ textShadow: "2px 4px 20px rgba(0,0,0,0.4)" }}
              >
                {data.sections[currentSection].title}
              </motion.h2>
              
              {/* Section subtitle */}
              <motion.p
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.3, duration: 0.6 }}
                className="mt-4 font-sans text-lg text-white/90 drop-shadow-md md:mt-6 md:text-xl lg:text-2xl"
              >
                {data.sections[currentSection].subtitle}
              </motion.p>

              {/* Decorative line - gold */}
              <motion.div
                initial={{ scaleX: 0 }}
                animate={{ scaleX: 1 }}
                transition={{ delay: 0.5, duration: 0.8, ease: "easeOut" }}
                className="mx-auto mt-8 h-0.5 w-24 origin-center bg-brand-gold md:w-32"
              />
            </motion.div>
          </AnimatePresence>

          {/* Scroll indicator - only on first section */}
          {currentSection === 0 && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 1.5, duration: 0.8 }}
              className="absolute bottom-24 left-1/2 -translate-x-1/2 md:bottom-32"
            >
              <motion.div
                animate={{ y: [0, 10, 0] }}
                transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
                className="flex flex-col items-center gap-2"
              >
                <span className="font-sans text-xs tracking-widest text-white/70 uppercase">
                  Role para explorar
                </span>
                <svg
                  className="h-6 w-6 text-white/70"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  aria-hidden="true"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
                </svg>
              </motion.div>
            </motion.div>
          )}

          {/* Progress indicator - gold theme */}
          <div className="absolute right-6 top-1/2 z-20 hidden -translate-y-1/2 flex-col gap-3 md:flex">
            {[0, 1, 2, 3].map((index) => (
              <motion.div
                key={index}
                className="relative h-8 w-1 overflow-hidden rounded-full bg-white/30"
              >
                <motion.div
                  className="absolute bottom-0 left-0 right-0 rounded-full bg-brand-gold"
                  initial={{ height: 0 }}
                  animate={{
                    height: currentSection >= index ? "100%" : "0%",
                  }}
                  transition={{ duration: 0.5, ease: "easeOut" }}
                />
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
