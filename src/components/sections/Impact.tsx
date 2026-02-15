"use client";

import { motion, useReducedMotion } from "framer-motion";

const impactStats = [
  { value: "100k+", label: "Google Scholar citations", note: "Research influence across ML subfields" },
  { value: "2014", label: "GAN paper milestone", note: "Catalyzed modern generative modeling" },
  { value: "3", label: "Top AI labs", note: "Google, OpenAI, and Apple leadership" },
  { value: "1", label: "Seminal textbook", note: "Lead author of Deep Learning (MIT Press)" },
];

export function Impact() {
  const shouldReduceMotion = useReducedMotion();

  return (
    <section id="impact">
      <div className="container mx-auto px-4 lg:px-6">
        <motion.div
          initial={{ opacity: 0, y: shouldReduceMotion ? 0 : 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.35 }}
          transition={{ duration: 0.5 }}
          className="mb-12 text-center"
        >
          <h2 className="font-[family-name:var(--font-serif)] text-4xl md:text-5xl font-semibold section-title inline-block mb-4">
            Global Impact
          </h2>
          <p className="text-lg text-[var(--text-1)] max-w-3xl mx-auto">
            Contributions that continue to shape research agendas, real-world AI systems, and responsible model development.
          </p>
        </motion.div>

        <div className="grid xl:grid-cols-[1.1fr_0.9fr] gap-6 xl:gap-8 items-stretch">
          <div className="grid sm:grid-cols-2 gap-4">
            {impactStats.map((stat, i) => (
              <motion.article
                key={stat.label}
                initial={{ opacity: 0, y: shouldReduceMotion ? 0 : 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.35 }}
                transition={{ duration: 0.45, delay: i * 0.07 }}
                whileHover={shouldReduceMotion ? undefined : { y: -3 }}
                className="editorial-panel p-5 md:p-6"
              >
                <p className="font-[family-name:var(--font-serif)] text-4xl text-[var(--accent-2)] mb-2">{stat.value}</p>
                <p className="text-sm tracking-[0.11em] uppercase text-[var(--text-2)] mb-2">{stat.label}</p>
                <p className="text-sm text-[var(--text-1)] leading-relaxed">{stat.note}</p>
              </motion.article>
            ))}
          </div>

          <motion.aside
            initial={{ opacity: 0, x: shouldReduceMotion ? 0 : 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ duration: 0.55, delay: 0.15 }}
            className="editorial-panel soft-glow p-6 md:p-8 flex flex-col justify-between"
          >
            <p className="text-xs tracking-[0.22em] uppercase text-[var(--text-2)]">Editorial Note</p>
            <blockquote className="font-[family-name:var(--font-serif)] text-2xl md:text-3xl leading-tight text-[var(--text-0)] my-6">
              “Generative modeling and robustness are not separate concerns. Together, they define whether machine
              intelligence can be both creative and dependable.”
            </blockquote>
            <p className="text-sm text-[var(--text-1)]">
              This profile highlights work that made that dual objective practical, from foundational papers to applied
              systems research.
            </p>
          </motion.aside>
        </div>
      </div>
    </section>
  );
}
