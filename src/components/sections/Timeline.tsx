"use client";

import { motion } from "framer-motion";

const timelineEvents = [
  { year: "2022 - Present", role: "Research Scientist", company: "Google DeepMind", description: "Returned to Google to continue fundamental research in artificial intelligence." },
  { year: "2019 - 2022", role: "Director of Machine Learning", company: "Apple", description: "Led the Special Projects Group, focusing on machine learning strategies." },
  { year: "2017 - 2019", role: "Senior Research Scientist", company: "Google Brain", description: "Conducted research on adversarial techniques and generative models." },
  { year: "2016 - 2017", role: "Research Scientist", company: "OpenAI", description: "One of the early researchers at OpenAI, contributing to safety and generative models." },
  { year: "2014", role: "Invention of GANs", company: "Université de Montréal", description: "Published the seminal paper on Generative Adversarial Networks during PhD studies." },
];

export function Timeline() {
  return (
    <section id="timeline" className="py-24 md:py-32">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-16"
        >
          <h2 className="font-[family-name:var(--font-serif)] text-3xl md:text-5xl font-semibold tracking-tight section-title inline-block mb-4">
            Career Journey
          </h2>
          <p className="text-muted-foreground text-lg">
            From academia to leading AI at the world&apos;s largest tech companies.
          </p>
        </motion.div>

        <div className="max-w-3xl mx-auto relative">
          <div className="absolute left-0 md:left-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-transparent via-[var(--accent)]/30 to-transparent" />

          <div className="space-y-14">
            {timelineEvents.map((event, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.08 }}
                whileHover={{ x: index % 2 === 0 ? 4 : -4 }}
                className={`relative md:flex ${index % 2 === 0 ? "md:flex-row-reverse" : ""} items-center justify-between gap-8 group`}
              >
                <div className="absolute left-[-5px] md:left-1/2 top-0 md:top-1/2 md:-translate-y-1/2 md:-translate-x-1/2 w-3 h-3 rounded-full bg-[var(--accent)] shadow-[0_0_12px_var(--accent-muted)] group-hover:scale-125 transition-transform duration-300 z-10" />
                <div className={`md:w-[45%] ml-8 md:ml-0 ${index % 2 === 0 ? "text-left" : "md:text-right text-left"}`}>
                  <div className="text-sm font-mono text-[var(--accent)] mb-1">{event.year}</div>
                  <h3 className="font-[family-name:var(--font-serif)] text-xl font-semibold text-foreground mb-1 group-hover:text-[var(--accent-soft)] transition-colors">
                    {event.role}
                  </h3>
                  <div className="text-foreground/80 font-medium mb-2">{event.company}</div>
                  <p className="text-muted-foreground text-sm leading-relaxed">{event.description}</p>
                </div>
                <div className="hidden md:block md:w-[45%]" />
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
