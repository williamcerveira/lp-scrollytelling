"use client";

import { motion } from "framer-motion";

export function Navbar() {
  const handleCatalogClick = () => {
    window.open("https://doce-encanto-cardapio-online.vercel.app/", "_blank");
  };

  return (
    <motion.header
      initial={{ y: -100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.8, ease: "easeOut" }}
      className="fixed top-0 left-0 right-0 z-50 px-6 py-4 md:px-12 md:py-6"
    >
      <nav className="mx-auto flex max-w-7xl items-center justify-between">
        <div className="flex flex-col">
          <span className="font-serif text-xl font-normal tracking-wide text-brand-dark md:text-2xl">
            Doce Encanto
          </span>
          <span className="hidden text-xs tracking-[0.2em] text-brand-dark/60 md:block">
            CONFEITARIA ARTESANAL
          </span>
        </div>

        <motion.button
          onClick={handleCatalogClick}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.98 }}
          className="group relative overflow-hidden rounded-none border-2 border-brand-dark/20 bg-white/80 px-4 py-2 font-sans text-sm font-medium text-brand-dark backdrop-blur-sm transition-all duration-300 hover:border-primary hover:text-primary md:px-6 md:py-2.5 md:text-base"
        >
          <span className="relative z-10 flex items-center gap-2">
            <span>Cardápio Completo</span>
            <svg
              className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              aria-hidden="true"
            >
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
            </svg>
          </span>
          <motion.div
            className="absolute inset-0 -z-0 bg-primary/5"
            initial={{ x: "-100%" }}
            whileHover={{ x: 0 }}
            transition={{ duration: 0.3 }}
          />
        </motion.button>
      </nav>
    </motion.header>
  );
}
