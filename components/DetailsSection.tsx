"use client";

import { motion } from "framer-motion";
import type { BrandStory } from "@/data/experiences";

interface DetailsSectionProps {
  data: BrandStory;
}

export function DetailsSection({ data }: DetailsSectionProps) {
  const handleCatalogClick = () => {
    window.open("https://doce-encanto-cardapio-online.vercel.app/", "_blank");
  };

  return (
    <section
      className="relative overflow-hidden bg-brand-cream py-20 md:py-32"
    >
      {/* Decorative background elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute -right-20 -top-20 h-64 w-64 rounded-full bg-primary/5 blur-3xl" />
        <div className="absolute -bottom-20 -left-20 h-64 w-64 rounded-full bg-brand-gold/5 blur-3xl" />
      </div>

      <div className="relative mx-auto max-w-6xl px-6">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8 }}
          className="text-center"
        >
          <span className="inline-block rounded-full bg-primary/10 px-4 py-1.5 font-sans text-xs font-semibold uppercase tracking-widest text-primary">
            {data.title}
          </span>
          <h3 className="mt-4 font-serif text-3xl font-normal tracking-wide text-brand-dark md:text-5xl">
            {data.details.highlight}
          </h3>
          <p className="mx-auto mt-4 max-w-xl font-sans text-lg text-brand-dark/70">
            {data.subtitle}
          </p>
        </motion.div>

        {/* Details cards */}
        <div className="mt-12 grid gap-6 md:mt-16 md:grid-cols-2 lg:gap-8">
          {/* Ingredients card */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="group relative overflow-hidden rounded-2xl border border-brand-dark/10 bg-white/80 p-8 backdrop-blur-sm transition-shadow duration-300 hover:shadow-xl hover:shadow-primary/5"
          >
            {/* Icon */}
            <div className="mb-6 inline-flex h-14 w-14 items-center justify-center rounded-xl bg-primary/10">
              <svg
                className="h-7 w-7 text-primary"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                aria-hidden="true"
              >
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9.813 15.904L9 18.75l-.813-2.846a4.5 4.5 0 00-3.09-3.09L2.25 12l2.846-.813a4.5 4.5 0 003.09-3.09L9 5.25l.813 2.846a4.5 4.5 0 003.09 3.09L15.75 12l-2.846.813a4.5 4.5 0 00-3.09 3.09zM18.259 8.715L18 9.75l-.259-1.035a3.375 3.375 0 00-2.455-2.456L14.25 6l1.036-.259a3.375 3.375 0 002.455-2.456L18 2.25l.259 1.035a3.375 3.375 0 002.456 2.456L21.75 6l-1.035.259a3.375 3.375 0 00-2.456 2.456zM16.894 20.567L16.5 21.75l-.394-1.183a2.25 2.25 0 00-1.423-1.423L13.5 18.75l1.183-.394a2.25 2.25 0 001.423-1.423l.394-1.183.394 1.183a2.25 2.25 0 001.423 1.423l1.183.394-1.183.394a2.25 2.25 0 00-1.423 1.423z" />
              </svg>
            </div>

            <h4 className="font-serif text-xl font-normal text-brand-dark">
              Ingredientes Selecionados
            </h4>
            <p className="mt-3 font-sans text-brand-dark/70 leading-relaxed">
              {data.details.ingredients}
            </p>

            {/* Decorative corner */}
            <div className="absolute -bottom-8 -right-8 h-24 w-24 rounded-full bg-primary/5 transition-transform duration-500 group-hover:scale-150" />
          </motion.div>

          {/* Preservation card */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="group relative overflow-hidden rounded-2xl border border-brand-dark/10 bg-white/80 p-8 backdrop-blur-sm transition-shadow duration-300 hover:shadow-xl hover:shadow-primary/5"
          >
            {/* Icon */}
            <div className="mb-6 inline-flex h-14 w-14 items-center justify-center rounded-xl bg-brand-gold/10">
              <svg
                className="h-7 w-7 text-brand-gold"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                aria-hidden="true"
              >
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 6v6h4.5m4.5 0a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            </div>

            <h4 className="font-serif text-xl font-normal text-brand-dark">
              Validade e Conservação
            </h4>
            <p className="mt-3 font-sans text-brand-dark/70 leading-relaxed">
              {data.details.preservation}
            </p>

            {/* Decorative corner */}
            <div className="absolute -bottom-8 -right-8 h-24 w-24 rounded-full bg-brand-gold/5 transition-transform duration-500 group-hover:scale-150" />
          </motion.div>
        </div>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="mt-12 text-center md:mt-16"
        >
          <button
            onClick={handleCatalogClick}
            className="group inline-flex items-center gap-3 rounded-none bg-primary px-8 py-4 font-sans text-base font-semibold text-primary-foreground shadow-lg shadow-primary/25 transition-all duration-300 hover:bg-secondary hover:shadow-xl hover:shadow-primary/30"
          >
            <span>Ver Preços no Cardápio</span>
            <svg
              className="h-5 w-5 transition-transform duration-300 group-hover:translate-x-1"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              aria-hidden="true"
            >
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
            </svg>
          </button>
          <p className="mt-4 font-sans text-sm text-brand-dark/50">
            Atendemos encomendas para toda a região
          </p>
        </motion.div>
      </div>
    </section>
  );
}
