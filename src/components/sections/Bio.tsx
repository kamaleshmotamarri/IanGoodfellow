"use client";

import Image from "next/image";
import { motion } from "framer-motion";

export function Bio() {
  return (
    <section id="about" className="py-24 md:py-32 relative">
      <div className="container mx-auto px-4">
        <div className="grid md:grid-cols-2 gap-14 lg:gap-20 items-center">
          <motion.div
            initial={{ opacity: 0, x: -24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="space-y-6 order-2 md:order-1"
          >
            <h2 className="font-[family-name:var(--font-serif)] text-3xl md:text-4xl font-semibold tracking-tight section-title">
              About Ian
            </h2>
            <div className="text-muted-foreground leading-relaxed space-y-5">
              <p>
                Ian Goodfellow is a computer scientist renowned for his contributions to deep learning.
                He obtained his B.S. and M.S. in computer science from Stanford University and his Ph.D.
                in machine learning from the Université de Montréal, under the supervision of Yoshua Bengio
                and Aaron Courville.
              </p>
              <p>
                He is best known for inventing Generative Adversarial Networks (GANs), a framework
                that has revolutionized the way machines generate data. His work also includes significant
                contributions to the study of adversarial examples, which has improved the security and
                robustness of neural networks.
              </p>
              <p>
                Ian has held research positions at Google Brain, OpenAI, and Apple, where he directed
                Machine Learning in the Special Projects Group. He is currently a research scientist
                at Google DeepMind. He is also the lead author of the influential textbook &ldquo;Deep Learning&rdquo; (MIT Press).
              </p>
            </div>

            <div className="grid grid-cols-2 gap-4 mt-10">
              {[
                { value: "100k+", label: "Citations" },
                { value: "2014", label: "GANs Invented" },
              ].map((stat, i) => (
                <motion.div
                  key={stat.label}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: 0.2 + i * 0.1 }}
                  whileHover={{ scale: 1.03, y: -2 }}
                  className="p-5 rounded-xl bg-[var(--card)] border border-[var(--card-border)] cursor-default"
                >
                  <div className="font-[family-name:var(--font-serif)] text-3xl font-semibold text-[var(--accent)] mb-1">{stat.value}</div>
                  <div className="text-sm text-muted-foreground">{stat.label}</div>
                </motion.div>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="relative order-1 md:order-2 flex justify-center md:justify-end"
          >
            <div className="relative w-full max-w-md aspect-[3/4] rounded-2xl overflow-hidden shadow-2xl ring-1 ring-white/10">
              <Image
                src="/ian3.jpg"
                alt="Ian Goodfellow portrait"
                fill
                sizes="(max-width: 768px) 90vw, 420px"
                className="object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-background/30 to-transparent pointer-events-none" />
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
