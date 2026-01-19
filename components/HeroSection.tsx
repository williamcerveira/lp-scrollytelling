"use client";

import { motion } from "framer-motion";

export function HeroSection() {
  const handleCatalogClick = () => {
    window.open("https://doce-encanto-cardapio-online.vercel.app/", "_blank");
  };

  return (
    <section className="relative flex min-h-screen items-center justify-center overflow-hidden bg-brand-cream">
      {/* Animated background elements */}
      <div className="absolute inset-0 overflow-hidden">
        {/* Floating shapes - Marsala tones */}
        <motion.div
          animate={{
            y: [0, -30, 0],
            opacity: [0.15, 0.25, 0.15],
          }}
          transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
          className="absolute right-[10%] top-[15%] h-64 w-64 rounded-full bg-primary/15 blur-3xl"
        />
        <motion.div
          animate={{
            y: [0, 30, 0],
            opacity: [0.1, 0.2, 0.1],
          }}
          transition={{ duration: 10, repeat: Infinity, ease: "easeInOut", delay: 1 }}
          className="absolute bottom-[20%] left-[5%] h-96 w-96 rounded-full bg-brand-gold/10 blur-3xl"
        />
        <motion.div
          animate={{
            x: [0, 20, 0],
            opacity: [0.1, 0.18, 0.1],
          }}
          transition={{ duration: 12, repeat: Infinity, ease: "easeInOut", delay: 2 }}
          className="absolute left-[30%] top-[60%] h-48 w-48 rounded-full bg-secondary/10 blur-2xl"
        />
      </div>

      {/* Content */}
      <div className="relative z-10 mx-auto max-w-5xl px-6 pt-24 text-center">
        {/* Decorative flourish */}
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, ease: "easeOut" }}
          className="mx-auto mb-8 flex items-center justify-center gap-4"
        >
          <div className="h-px w-12 bg-brand-gold md:w-20" />
          <svg
            className="h-8 w-8 text-primary"
            viewBox="0 0 32 32"
            fill="currentColor"
            aria-hidden="true"
          >
            <path d="M16 4c-2 0-4 2-4 4s2 4 4 4 4-2 4-4-2-4-4-4zm-6 8c-1.5 0-3 1.5-3 3s1.5 3 3 3 3-1.5 3-3-1.5-3-3-3zm12 0c-1.5 0-3 1.5-3 3s1.5 3 3 3 3-1.5 3-3-1.5-3-3-3zM8 20c-2 0-4 2-4 4s2 4 4 4 4-2 4-4-2-4-4-4zm16 0c-2 0-4 2-4 4s2 4 4 4 4-2 4-4-2-4-4-4z" />
          </svg>
          <div className="h-px w-12 bg-brand-gold md:w-20" />
        </motion.div>

        {/* Main headline */}
        <motion.h1
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.2, ease: "easeOut" }}
          className="font-serif text-5xl font-normal leading-tight tracking-wide text-brand-dark md:text-7xl lg:text-8xl"
        >
          <span className="block">Sabores que</span>
          <span className="relative inline-block">
            <span className="relative z-10">encantam</span>
            <motion.span
              initial={{ scaleX: 0 }}
              animate={{ scaleX: 1 }}
              transition={{ duration: 0.8, delay: 1, ease: "easeOut" }}
              className="absolute -bottom-2 left-0 right-0 z-0 h-3 origin-left bg-primary/20 md:h-4"
            />
          </span>
        </motion.h1>

        {/* Subtitle */}
        <motion.p
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.5, ease: "easeOut" }}
          className="mx-auto mt-6 max-w-2xl font-sans text-lg text-brand-dark/70 md:mt-8 md:text-xl lg:text-2xl"
        >
          Doces artesanais feitos com amor, ingredientes nobres e a dedicação
          que transforma momentos especiais em memórias inesquecíveis.
        </motion.p>

        {/* CTA button */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.8, ease: "easeOut" }}
          className="mt-10 flex flex-col items-center justify-center md:mt-12"
        >
          <motion.button
            onClick={handleCatalogClick}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.98 }}
            className="group inline-flex items-center gap-3 rounded-none bg-primary px-8 py-4 font-sans text-base font-semibold text-primary-foreground shadow-lg shadow-primary/25 transition-all duration-300 hover:bg-secondary hover:shadow-xl hover:shadow-primary/30 md:text-lg"
          >
            <span>Ver Cardápio Completo</span>
            <svg
              className="h-5 w-5 transition-transform duration-300 group-hover:translate-x-1"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              aria-hidden="true"
            >
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
            </svg>
          </motion.button>
        </motion.div>

        {/* Trust badges */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 1.2, ease: "easeOut" }}
          className="mt-16 flex flex-wrap items-center justify-center gap-6 border-t border-brand-dark/10 pt-8 md:mt-20 md:gap-12"
        >
          {[
            { value: "500+", label: "Eventos Realizados" },
            { value: "100%", label: "Ingredientes Nobres" },
            { value: "5", label: "Avaliação dos Clientes" },
          ].map((item) => (
            <div key={item.label} className="text-center">
              <span className="font-serif text-2xl font-normal text-primary md:text-3xl">
                {item.value}
              </span>
              <p className="mt-1 font-sans text-xs text-brand-dark/60 md:text-sm">
                {item.label}
              </p>
            </div>
          ))}
        </motion.div>
      </div>


    </section>
  );
}
