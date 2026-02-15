"use client";

import { motion } from "framer-motion";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Brain, Shield, Lock, Eye } from "lucide-react";

const researchAreas = [
  {
    title: "Generative Adversarial Networks",
    description: "Proposed the framework where two neural networks contest with each other in a game enabling the generation of realistic data.",
    icon: <Brain className="w-9 h-9 text-[var(--accent)]" />,
    stats: "2014 Invention",
  },
  {
    title: "Adversarial Examples",
    description: "Identified vulnerabilities in neural networks where small perturbations cause misclassification, launching the field of AI security.",
    icon: <Shield className="w-9 h-9 text-[var(--accent)]" />,
    stats: "Security Pioneer",
  },
  {
    title: "Differential Privacy",
    description: "Developed techniques for deep learning with differential privacy, ensuring models don't memorize sensitive training data.",
    icon: <Lock className="w-9 h-9 text-[var(--accent)]" />,
    stats: "Privacy Preserving",
  },
  {
    title: "Computer Vision",
    description: "Advanced the state of the art in object recognition and transcription of real-world data like Street View imagery.",
    icon: <Eye className="w-9 h-9 text-[var(--accent)]" />,
    stats: "Google Maps",
  },
];

export function Research() {
  return (
    <section id="research" className="py-24 md:py-32 bg-[var(--section-alt)]">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-16"
        >
          <h2 className="font-[family-name:var(--font-serif)] text-3xl md:text-5xl font-semibold tracking-tight section-title inline-block mb-4">
            Research Areas
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto text-lg mt-4">
            Key contributions that have shaped the landscape of modern Artificial Intelligence.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-6 lg:gap-8 max-w-5xl mx-auto">
          {researchAreas.map((area, index) => (
            <motion.div
              key={area.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.08 }}
              whileHover={{ y: -4, transition: { duration: 0.2 } }}
              className="h-full"
            >
              <Card className="h-full bg-[var(--card)] border-[var(--card-border)] hover:border-[var(--accent)]/30 transition-all duration-300 group overflow-hidden">
                <CardHeader>
                  <div className="mb-4 p-3 w-fit rounded-xl bg-[var(--accent-muted)] border border-[var(--accent)]/20 group-hover:border-[var(--accent)]/40 transition-colors">
                    {area.icon}
                  </div>
                  <CardTitle className="font-[family-name:var(--font-serif)] text-xl text-foreground group-hover:text-[var(--accent-soft)] transition-colors">
                    {area.title}
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <CardDescription className="text-base text-muted-foreground leading-relaxed">
                    {area.description}
                  </CardDescription>
                  <div className="mt-6 inline-block px-4 py-1.5 rounded-full text-xs font-medium bg-[var(--accent-muted)] text-[var(--accent-soft)] border border-[var(--accent)]/25">
                    {area.stats}
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
